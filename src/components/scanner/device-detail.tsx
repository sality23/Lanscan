import { useState } from "react";
import { ChevronLeft, Copy } from "lucide-react";
import { KindIcon } from "@/components/scanner/kind-icon";
import { cn } from "@/lib/cn";
import { dash, kindLabel, latencyOf, riskLabel, rssiLabel, statusLabel } from "@/lib/net/labels";
import { analyzeMac } from "@/lib/net/oui";
import type { NetDevice } from "@/lib/net/types";

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className={cn("text-sm break-words text-ink", mono && "font-mono tabular-nums")}>{value}</dd>
    </div>
  );
}

export function DeviceDetail({
  device,
  pass,
  onBack,
  onDelete,
}: {
  device: NetDevice | null;
  pass: number;
  onBack: () => void;
  onDelete?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [armed, setArmed] = useState(false);

  if (!device) {
    return (
      <div className="flex h-full min-h-64 items-center justify-center p-6 text-center">
        <p className="max-w-xs text-sm text-muted">Выберите устройство, чтобы открыть карточку: адреса, порты, канал и риски.</p>
      </div>
    );
  }

  const latency =
    device.origin === "manual" && device.latencyMs === 0 ? null : latencyOf(device, pass);
  const mac = analyzeMac(device.mac);
  const riskClass =
    device.risk === "high"
      ? "bg-danger-bg text-danger"
      : device.risk === "medium"
        ? "bg-warn-bg text-warn"
        : "bg-ok-bg text-ok";

  async function copyIp() {
    try {
      await navigator.clipboard.writeText(device!.ip);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="flex flex-col gap-5 p-4 pb-10">
      <header className="flex items-start gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-11 shrink-0 items-center gap-1 self-center rounded-lg px-1 text-sm text-primary md:hidden"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Список
        </button>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary">
          <KindIcon kind={device.kind} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold text-ink">{device.name}</h2>
          <p className="text-sm text-muted">
            {kindLabel(device.kind)} · {device.hostname}
          </p>
        </div>
      </header>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-surface-2 px-3 py-1 text-xs text-ink">{statusLabel(device.status)}</span>
        <span className={cn("rounded-full px-3 py-1 text-xs", riskClass)}>{riskLabel(device.risk)}</span>
        <span className="rounded-full bg-surface-2 px-3 py-1 text-xs text-ink">
          {device.link === "wifi" ? "Wi-Fi" : "Ethernet"}
        </span>
      </div>

      <section className="rounded-lg border border-line bg-surface p-4">
        <h3 className="mb-3 text-sm font-semibold">Адреса</h3>
        <dl className="grid grid-cols-2 gap-3">
          <Field label="IP" value={device.ip} mono />
          <Field label="Задержка" value={latency === null ? "—" : `${latency} мс`} mono />
          <Field label="MAC" value={device.mac} mono />
          <Field label="Вендор OUI" value={mac?.vendor ?? device.vendor} />
          <Field label="Подсеть" value={device.subnet} mono />
          <Field label="Шлюз" value={dash(device.gateway)} mono />
          <Field label="DNS" value={device.dns.length ? device.dns.join(", ") : "—"} mono />
          <Field
            label="VLAN"
            value={device.origin === "manual" && device.vlan === 0 ? "—" : String(device.vlan)}
            mono
          />
          <Field label="DHCP" value={dash(device.dhcpServer)} mono />
          <Field label="Аренда" value={dash(device.lease)} />
        </dl>
        <button
          type="button"
          onClick={() => void copyIp()}
          className="mt-3 inline-flex h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm"
        >
          <Copy className="size-4" aria-hidden="true" />
          {copied ? "Скопировано" : "Копировать IP"}
        </button>
        {mac?.local ? (
          <p className="mt-3 text-sm text-muted">
            Бит L в MAC установлен: адрес локальный. Так телефоны прячут заводской OUI.
          </p>
        ) : null}
        {mac?.multicast ? (
          <p className="mt-3 text-sm text-warn">Это групповой адрес, не карточка одного узла.</p>
        ) : null}
      </section>

      <section className="rounded-lg border border-line bg-surface p-4">
        <h3 className="mb-3 text-sm font-semibold">Канал</h3>
        <dl className="grid grid-cols-2 gap-3">
          <Field label="Среда" value={device.link === "wifi" ? "Wi-Fi" : "Кабель"} />
          <Field label="SSID" value={dash(device.ssid)} />
          <Field label="Диапазон" value={dash(device.band)} />
          <Field label="Канал" value={device.channel ? String(device.channel) : "—"} mono />
          <Field
            label="RSSI"
            value={device.rssi === undefined ? "—" : `${device.rssi} дБм, ${rssiLabel(device.rssi)}`}
            mono
          />
          <Field label="Аптайм" value={dash(device.uptime)} />
          <Field label="Отдано" value={dash(device.tx)} />
          <Field label="Принято" value={dash(device.rx)} />
        </dl>
      </section>

      <section className="rounded-lg border border-line bg-surface p-4">
        <h3 className="mb-3 text-sm font-semibold">Устройство</h3>
        <dl className="grid grid-cols-2 gap-3">
          <Field label="Производитель" value={device.vendor} />
          <Field label="Модель" value={dash(device.model)} />
          <Field label="Система" value={dash(device.os)} />
          <Field label="Прошивка" value={dash(device.firmware)} />
          <Field label="Серийный" value={dash(device.serial)} mono />
          <Field label="Впервые" value={dash(device.firstSeen)} />
        </dl>
      </section>

      <section className="rounded-lg border border-line bg-surface p-4">
        <h3 className="mb-1 text-sm font-semibold">Порты и службы</h3>
        {device.ports.length === 0 ? (
          <p className="text-sm text-muted">Входящих портов нет. Для телефона и ноутбука это норма.</p>
        ) : (
          <ul>
            {device.ports.map((port) => (
              <li
                key={`${port.proto}-${port.port}`}
                className="flex items-baseline justify-between gap-3 border-b border-line py-2 last:border-b-0"
              >
                <span className="font-mono text-sm tabular-nums text-ink">
                  {port.port}/{port.proto}
                </span>
                <span className="min-w-0 text-right text-sm text-muted">
                  {port.service}
                  {port.product ? ` · ${port.product}` : ""}
                  {port.state === "filtered" ? " · фильтр" : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-lg border border-line bg-surface p-4">
        <h3 className="mb-2 text-sm font-semibold">Замечания</h3>
        {device.risks.length === 0 ? (
          <p className="text-sm text-muted">По открытым портам явных проблем нет.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {device.risks.map((risk) => (
              <li key={risk} className="text-sm text-ink">
                {risk}
              </li>
            ))}
          </ul>
        )}
        {device.notes ? <p className="mt-3 text-sm text-muted">{device.notes}</p> : null}
        <p className="mt-3 text-xs text-muted">
          {device.origin === "sample"
            ? "Образец сегмента: типичная картина, не снимок вашей сети."
            : "Карточка собрана из того, что вы ввели, и локальной базы OUI."}
        </p>
      </section>

      {onDelete ? (
        <button
          type="button"
          onClick={() => {
            if (!armed) {
              setArmed(true);
              return;
            }
            onDelete();
          }}
          className="h-11 rounded-lg border border-line text-sm text-danger"
        >
          {armed ? "Подтвердить удаление" : "Убрать из обхода"}
        </button>
      ) : null}
    </article>
  );
}
