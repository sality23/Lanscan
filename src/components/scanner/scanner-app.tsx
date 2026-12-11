import { useEffect, useMemo, useState } from "react";
import { Download, Radar, Search } from "lucide-react";
import { DeviceDetail } from "@/components/scanner/device-detail";
import { KindIcon } from "@/components/scanner/kind-icon";
import { SessionCard } from "@/components/scanner/session-card";
import { Topology } from "@/components/scanner/topology";
import { cn } from "@/lib/cn";
import { formatWhen, latencyOf, portsLabel, riskLabel, statusLabel } from "@/lib/net/labels";
import { isIpv4, KIND_OPTIONS, kindOptionLabel, makeManual } from "@/lib/net/manual";
import { normalizeMac } from "@/lib/net/oui";
import { probeSession } from "@/lib/net/probe";
import { buildLog, buildReport, downloadText } from "@/lib/net/report";
import { CUSTOM_META, SEGMENTS } from "@/lib/net/segments";
import type { DeviceKind, NetDevice, Segment, SessionProbe } from "@/lib/net/types";

type View = "devices" | "map" | "log";
type FilterId = "all" | "net" | "camera" | "print" | "iot" | "clients" | "risk";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "net", label: "Сеть" },
  { id: "camera", label: "Камеры" },
  { id: "print", label: "Печать" },
  { id: "iot", label: "IoT" },
  { id: "clients", label: "Клиенты" },
  { id: "risk", label: "Риск" },
];

const SEG_KEY = "lanscan-segment";
const CUSTOM_KEY = "lanscan-custom-v1";

function isStoredDevice(value: unknown): value is NetDevice {
  if (!value || typeof value !== "object") return false;
  const device = value as NetDevice;
  return (
    typeof device.id === "string" &&
    typeof device.ip === "string" &&
    typeof device.name === "string" &&
    Array.isArray(device.ports)
  );
}

function loadCustom(): NetDevice[] {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(isStoredDevice);
  } catch {
    return [];
  }
}

function matchFilter(device: NetDevice, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "net") return device.kind === "router" || device.kind === "ap";
  if (filter === "camera") return device.kind === "camera";
  if (filter === "print") return device.kind === "printer";
  if (filter === "iot") return device.kind === "iot";
  if (filter === "risk") return device.risk !== "low";
  return (
    device.kind === "phone" ||
    device.kind === "laptop" ||
    device.kind === "desktop" ||
    device.kind === "tv" ||
    device.kind === "nas" ||
    device.kind === "voip"
  );
}

function matchQuery(device: NetDevice, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const hay = [
    device.ip,
    device.mac,
    device.hostname,
    device.name,
    device.vendor,
    device.model,
    device.os,
    ...device.ports.map((port) => String(port.port)),
    ...device.ports.map((port) => port.service),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(needle);
}

function segmentById(id: string, custom: NetDevice[]): Segment {
  if (id === "custom") return { ...CUSTOM_META, devices: custom };
  return SEGMENTS.find((segment) => segment.id === id) ?? SEGMENTS[0];
}

export function ScannerApp() {
  const [segmentId, setSegmentId] = useState(SEGMENTS[0].id);
  const [custom, setCustom] = useState<NetDevice[]>([]);
  const [storeReady, setStoreReady] = useState(false);
  const [probe, setProbe] = useState<SessionProbe | null>(null);
  const [view, setView] = useState<View>("devices");
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<"ready" | "scanning">("ready");
  const [visibleCount, setVisibleCount] = useState(SEGMENTS[0].devices.length);
  const [pass, setPass] = useState(0);
  const [scannedAt, setScannedAt] = useState<string | null>(null);
  const [formError, setFormError] = useState("");
  const [draft, setDraft] = useState({
    name: "",
    ip: "",
    mac: "",
    kind: "unknown" as DeviceKind,
    ports: "",
    link: "ethernet" as "ethernet" | "wifi",
    notes: "",
  });

  const segment = segmentById(segmentId, custom);
  const devices = segment.devices;

  useEffect(() => {
    const saved = localStorage.getItem(SEG_KEY);
    const stored = loadCustom();
    setCustom(stored);
    if (saved === "custom" || SEGMENTS.some((item) => item.id === saved)) {
      const id = saved ?? SEGMENTS[0].id;
      setSegmentId(id);
      const next = segmentById(id, stored);
      setVisibleCount(next.devices.length);
      if (window.matchMedia("(min-width: 768px)").matches) {
        setSelectedId(next.devices[0]?.id ?? null);
      }
    } else if (window.matchMedia("(min-width: 768px)").matches) {
      setSelectedId(SEGMENTS[0].devices[0]?.id ?? null);
    }
    setStoreReady(true);
    let live = true;
    void probeSession().then((result) => {
      if (live) setProbe(result);
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (!storeReady) return;
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom));
  }, [custom, storeReady]);

  useEffect(() => {
    if (phase !== "scanning") return;
    if (devices.length === 0) {
      setPhase("ready");
      setScannedAt(new Date().toISOString());
      return;
    }
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleCount(index);
      if (index >= devices.length) {
        window.clearInterval(timer);
        setPhase("ready");
        setPass((value) => value + 1);
        setScannedAt(new Date().toISOString());
      }
    }, 280);
    return () => window.clearInterval(timer);
  }, [phase, segmentId, devices.length]);

  const revealed = devices.slice(0, phase === "scanning" ? visibleCount : devices.length);
  const filtered = revealed.filter((device) => matchFilter(device, filter) && matchQuery(device, query));
  const selected = devices.find((device) => device.id === selectedId) ?? null;
  const log = useMemo(() => buildLog(segment, devices), [segment, devices]);
  const shownLog =
    phase === "scanning"
      ? log.slice(0, Math.max(1, Math.round((visibleCount / Math.max(devices.length, 1)) * log.length)))
      : log;

  const online = revealed.filter((device) => device.status !== "offline").length;
  const risky = revealed.filter((device) => device.risk !== "low").length;

  function chooseSegment(id: string) {
    const next = segmentById(id, custom);
    setSegmentId(id);
    setPhase("ready");
    setSelectedId(null);
    setQuery("");
    setFilter("all");
    setVisibleCount(next.devices.length);
    localStorage.setItem(SEG_KEY, id);
  }

  function startScan() {
    setSelectedId(null);
    setView("devices");
    setVisibleCount(0);
    setPhase("scanning");
  }

  function openDevice(id: string) {
    setSelectedId(id);
    setView("devices");
    if (window.matchMedia("(max-width: 767px)").matches) {
      window.scrollTo({ top: 0 });
    }
  }

  function exportReport() {
    downloadText(`lanscan-${segment.id}.txt`, buildReport(segment, devices));
  }

  function addDevice() {
    const name = draft.name.trim();
    const ip = draft.ip.trim();
    if (name.length < 2) {
      setFormError("Нужно имя устройства.");
      return;
    }
    if (!isIpv4(ip)) {
      setFormError("IP из четырёх чисел, например 192.168.1.40.");
      return;
    }
    if (!normalizeMac(draft.mac)) {
      setFormError("MAC — 12 шестнадцатеричных знаков.");
      return;
    }
    const device = makeManual({
      name,
      ip,
      mac: draft.mac,
      kind: draft.kind,
      portsText: draft.ports,
      link: draft.link,
      notes: draft.notes,
    });
    const next = [device, ...custom.filter((item) => item.ip !== device.ip)];
    setCustom(next);
    setSegmentId("custom");
    setVisibleCount(next.length);
    setSelectedId(device.id);
    setFormError("");
    setDraft({ name: "", ip: "", mac: "", kind: "unknown", ports: "", link: "ethernet", notes: "" });
    localStorage.setItem(SEG_KEY, "custom");
  }

  function removeDevice(id: string) {
    const next = custom.filter((device) => device.id !== id);
    setCustom(next);
    setSelectedId(null);
    setVisibleCount(next.length);
  }

  const progress = devices.length === 0 ? 0 : Math.round((visibleCount / devices.length) * 100);

  return (
    <div className="flex h-dvh min-w-0 flex-col overflow-hidden bg-bg text-ink">
      <header className="flex shrink-0 items-center gap-3 border-b border-line bg-surface px-4 py-3">
        <span className={cn("text-primary", phase === "scanning" && "radar-spin")}>
          <Radar className="size-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-semibold leading-tight">ЛанСкан</h1>
          <p className="truncate text-xs text-muted">Сетевое окружение</p>
        </div>
        <button
          type="button"
          onClick={startScan}
          disabled={phase === "scanning"}
          className="h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-ink disabled:opacity-60"
        >
          {phase === "scanning" ? "Обход…" : "Сканировать"}
        </button>
      </header>

      <SessionCard probe={probe} />

      <div className="flex shrink-0 gap-1 border-b border-line bg-surface px-3 py-2" role="tablist">
        {(
          [
            ["devices", "Устройства"],
            ["map", "Карта"],
            ["log", "Журнал"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={cn(
              "h-11 flex-1 rounded-lg text-sm",
              view === id ? "bg-primary text-primary-ink" : "text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex max-w-full shrink-0 flex-wrap gap-2 border-b border-line bg-bg px-4 py-2">
        {[...SEGMENTS.map((item) => ({ id: item.id, title: item.title })), { id: "custom", title: "Свой обход" }].map(
          (item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => chooseSegment(item.id)}
              className={cn(
                "h-11 shrink-0 rounded-full px-4 text-sm",
                segmentId === item.id ? "bg-ink text-primary-ink" : "bg-surface-2 text-ink",
              )}
            >
              {item.title}
            </button>
          ),
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        {view === "map" ? (
          <div className="h-full overflow-y-auto">
            <Topology devices={revealed} selectedId={selectedId} onSelect={openDevice} />
          </div>
        ) : null}

        {view === "log" ? (
          <div className="h-full overflow-y-auto p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm text-muted">
                {scannedAt
                  ? `Проход ${formatWhen(scannedAt)}`
                  : "Журнал образца. Нажмите «Сканировать», чтобы прогнать его заново."}
              </p>
            </div>
            <button
              type="button"
              onClick={exportReport}
              className="mb-4 inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm"
            >
              <Download className="size-4" aria-hidden="true" />
              Скачать отчёт
            </button>
            <ol className="rounded-lg border border-line bg-surface p-3 font-mono text-xs leading-5">
              {shownLog.map((line, index) => (
                <li key={`${index}-${line}`} className="border-b border-line py-1 break-all last:border-b-0">
                  {line}
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {view === "devices" ? (
          <div className="flex h-full flex-col md:flex-row">
            <div className={cn("min-h-0 flex-1 overflow-y-auto md:w-80 md:flex-none", selected && "max-md:hidden")}>
              <div className="flex flex-col gap-3 p-4">
                <p className="text-xs text-muted">
                  {segment.place}. {segment.cidr}, шлюз {segment.gateway}. Образцы — не ARP вашей LAN.
                </p>
                <p className="text-sm tabular-nums text-ink" aria-live="polite">
                  {online} в сети из {revealed.length}
                  {devices.length !== revealed.length ? ` / ${devices.length}` : ""} · {risky} с замечаниями
                </p>
                {phase === "scanning" ? (
                  <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
                  </div>
                ) : null}
                <label className="relative block">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="IP, MAC, имя, порт"
                    className="h-11 w-full rounded-lg border border-line bg-surface pr-3 pl-10 text-base"
                  />
                </label>
                <div className="flex flex-wrap gap-2">
                  {FILTERS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFilter(item.id)}
                      className={cn(
                        "h-11 shrink-0 rounded-full px-3 text-sm",
                        filter === item.id ? "bg-primary text-primary-ink" : "bg-surface text-ink",
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {segmentId === "custom" ? (
                  <form
                    className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3"
                    onSubmit={(event) => {
                      event.preventDefault();
                      addDevice();
                    }}
                  >
                    <p className="text-sm font-medium">Новый узел</p>
                    <input
                      id="node-name"
                      value={draft.name}
                      onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                      placeholder="Имя"
                      className="h-11 rounded-lg border border-line bg-bg px-3 text-base"
                    />
                    <input
                      id="node-ip"
                      value={draft.ip}
                      onChange={(event) => setDraft({ ...draft, ip: event.target.value })}
                      placeholder="192.168.1.40"
                      inputMode="decimal"
                      autoComplete="off"
                      className="h-11 rounded-lg border border-line bg-bg px-3 font-mono text-base"
                    />
                    <input
                      id="node-mac"
                      value={draft.mac}
                      onChange={(event) => setDraft({ ...draft, mac: event.target.value })}
                      placeholder="MAC"
                      autoComplete="off"
                      spellCheck={false}
                      className="h-11 rounded-lg border border-line bg-bg px-3 font-mono text-base"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={draft.kind}
                        onChange={(event) => setDraft({ ...draft, kind: event.target.value as DeviceKind })}
                        className="h-11 rounded-lg border border-line bg-bg px-2 text-base"
                      >
                        {KIND_OPTIONS.map((kind) => (
                          <option key={kind} value={kind}>
                            {kindOptionLabel(kind)}
                          </option>
                        ))}
                      </select>
                      <select
                        value={draft.link}
                        onChange={(event) =>
                          setDraft({ ...draft, link: event.target.value as "ethernet" | "wifi" })
                        }
                        className="h-11 rounded-lg border border-line bg-bg px-2 text-base"
                      >
                        <option value="ethernet">Кабель</option>
                        <option value="wifi">Wi-Fi</option>
                      </select>
                    </div>
                    <input
                      value={draft.ports}
                      onChange={(event) => setDraft({ ...draft, ports: event.target.value })}
                      placeholder="Порты: 80, 554, 22"
                      className="h-11 rounded-lg border border-line bg-bg px-3 text-base"
                    />
                    <input
                      value={draft.notes}
                      onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
                      placeholder="Заметка"
                      className="h-11 rounded-lg border border-line bg-bg px-3 text-base"
                    />
                    {formError ? <p className="text-sm text-danger">{formError}</p> : null}
                    <button type="submit" className="h-11 rounded-lg bg-primary text-sm font-medium text-primary-ink">
                      Добавить
                    </button>
                  </form>
                ) : null}

                {filtered.length === 0 ? (
                  <p className="py-6 text-sm text-muted">
                    {segmentId === "custom" && devices.length === 0
                      ? "Пока пусто. Возьмите IP и MAC из списка DHCP на роутере."
                      : "Ничего не совпало с фильтром."}
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {filtered.map((device) => {
                      const latency =
                        device.origin === "manual" && device.latencyMs === 0
                          ? null
                          : latencyOf(device, pass);
                      const active = device.id === selectedId;
                      return (
                        <li key={device.id} className={phase === "scanning" ? "rise-in" : undefined}>
                          <button
                            type="button"
                            onClick={() => openDevice(device.id)}
                            className={cn(
                              "flex w-full gap-3 rounded-lg border bg-surface p-3 text-left",
                              active ? "border-primary" : "border-line",
                            )}
                          >
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary">
                              <KindIcon kind={device.kind} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-baseline justify-between gap-2">
                                <span className="truncate text-sm font-medium">{device.name}</span>
                                <span
                                  className={cn(
                                    "shrink-0 text-xs",
                                    device.risk === "high" && "text-danger",
                                    device.risk === "medium" && "text-warn",
                                    device.risk === "low" && "text-ok",
                                  )}
                                >
                                  {riskLabel(device.risk)}
                                </span>
                              </span>
                              <span className="mt-1 block truncate font-mono text-xs tabular-nums text-muted">
                                {device.ip}
                                {device.isGateway ? " · шлюз" : ""} · {device.vendor}
                              </span>
                              <span className="mt-1 block text-xs text-muted">
                                {statusLabel(device.status)}
                                {latency !== null ? ` · ${latency} мс` : ""}
                                {` · ${portsLabel(device.ports.length)}`}
                                {device.link === "wifi" && device.rssi !== undefined ? ` · ${device.rssi} дБм` : ""}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <button
                  type="button"
                  onClick={exportReport}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface text-sm"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Скачать отчёт
                </button>
              </div>
            </div>
            <div className={cn("min-h-0 flex-1 overflow-y-auto border-line md:border-l", !selected && "max-md:hidden")}>
              <DeviceDetail
                device={selected}
                pass={pass}
                onBack={() => setSelectedId(null)}
                onDelete={selected?.origin === "manual" ? () => removeDevice(selected.id) : undefined}
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
