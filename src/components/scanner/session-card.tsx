import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { candidateKind, dash, netTypeLabel } from "@/lib/net/labels";
import { analyzeMac } from "@/lib/net/oui";
import type { SessionProbe } from "@/lib/net/types";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="text-sm break-words text-ink">{value}</dd>
    </div>
  );
}

export function SessionCard({ probe }: { probe: SessionProbe | null }) {
  const [open, setOpen] = useState(false);
  const [macInput, setMacInput] = useState("");
  const report = macInput.trim() ? analyzeMac(macInput) : null;
  const summary = !probe
    ? "Смотрю публичный адрес и канал…"
    : [
        probe.publicIp ?? "адрес уточняется",
        netTypeLabel(probe.netType, probe.effectiveType),
        probe.cores ? `${probe.cores} ядер` : null,
      ]
        .filter(Boolean)
        .join(" · ");

  return (
    <section className="border-b border-line bg-surface">
      <button
        type="button"
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium text-ink">Это устройство</span>
          <span className="block truncate text-sm text-muted">{summary}</span>
        </span>
        <ChevronDown className={cn("size-5 shrink-0 text-muted", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open ? (
        <div className="flex flex-col gap-4 px-4 pb-4">
          <p className="text-sm text-muted">
            Живые данные браузера. Локальную сеть целиком отсюда не видно: ARP и обход портов соседей страница сделать не может.
          </p>
          {probe ? (
            <dl className="grid grid-cols-2 gap-3">
              <Row label="Публичный IP" value={dash(probe.publicIp)} />
              <Row label="Канал" value={netTypeLabel(probe.netType, probe.effectiveType)} />
              <Row label="Оценка канала" value={probe.downlink === null ? "—" : `${probe.downlink} Мбит/с`} />
              <Row label="RTT браузера" value={probe.rtt === null ? "—" : `${probe.rtt} мс`} />
              <Row label="Экономия трафика" value={probe.saveData === null ? "—" : probe.saveData ? "да" : "нет"} />
              <Row label="Платформа" value={dash(probe.platform)} />
              <Row label="Язык" value={dash(probe.language)} />
              <Row label="Часовой пояс" value={dash(probe.timezone)} />
              <Row
                label="Железо"
                value={
                  [probe.cores ? `${probe.cores} ядер` : null, probe.memoryGb ? `${probe.memoryGb} ГБ` : null]
                    .filter(Boolean)
                    .join(", ") || "—"
                }
              />
              {probe.isp ? <Row label="Провайдер" value={probe.isp} /> : null}
              {probe.city || probe.country ? (
                <Row label="Город" value={[probe.city, probe.country].filter(Boolean).join(", ")} />
              ) : null}
            </dl>
          ) : (
            <p className="text-sm text-muted">Ещё собираю.</p>
          )}
          {probe && probe.candidates.length > 0 ? (
            <div>
              <h3 className="mb-2 text-sm font-semibold">ICE-кандидаты</h3>
              <ul className="flex flex-col gap-1">
                {probe.candidates.map((candidate) => (
                  <li key={`${candidate.kind}-${candidate.address}`} className="font-mono text-xs break-all text-ink">
                    {candidate.address} · {candidateKind(candidate.kind)}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-muted">
                Chrome часто отдаёт mDNS-имя вместо локального IP. Это не список соседей по сети.
              </p>
            </div>
          ) : null}
          {probe ? (
            <p className="text-xs break-all text-muted">{probe.ua}</p>
          ) : null}

          <form
            className="flex flex-col gap-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="text-sm font-semibold" htmlFor="mac-lookup">
              Разбор MAC
            </label>
            <input
              id="mac-lookup"
              value={macInput}
              onChange={(event) => setMacInput(event.target.value)}
              placeholder="50:FF:20:4A:19:02"
              autoComplete="off"
              spellCheck={false}
              className="h-11 rounded-lg border border-line bg-bg px-3 font-mono text-base text-ink"
            />
            {!macInput.trim() ? (
              <p className="text-sm text-muted">Вставьте адрес с наклейки, из DHCP или arp. База — частые OUI, не весь реестр IEEE.</p>
            ) : report ? (
              <dl className="grid grid-cols-2 gap-3 rounded-lg bg-bg p-3">
                <Row label="Канонический" value={report.canonical} />
                <Row label="OUI" value={report.oui} />
                <Row label="NIC" value={report.nic} />
                <Row label="Вендор" value={report.vendor ?? "нет в локальной базе"} />
                <Row label="Назначение" value={report.local ? "локальное" : "всемирное"} />
                <Row label="Доставка" value={report.multicast ? "групповой" : "индивидуальный"} />
              </dl>
            ) : (
              <p className="text-sm text-warn">Нужно 12 шестнадцатеричных знаков.</p>
            )}
          </form>
        </div>
      ) : null}
    </section>
  );
}
