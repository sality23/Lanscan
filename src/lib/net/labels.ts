import type { DeviceKind, NetDevice, Risk } from "./types";

export function kindLabel(kind: DeviceKind): string {
  const labels: Record<DeviceKind, string> = {
    router: "Роутер",
    ap: "Точка доступа",
    phone: "Телефон",
    laptop: "Ноутбук",
    desktop: "Компьютер",
    printer: "Принтер",
    camera: "Камера",
    nas: "NAS",
    tv: "Телевизор",
    iot: "IoT",
    voip: "IP-телефон",
    unknown: "Неизвестно",
  };
  return labels[kind];
}

export function statusLabel(status: NetDevice["status"]): string {
  if (status === "online") return "в сети";
  if (status === "idle") return "тихо";
  return "нет ответа";
}

export function riskLabel(risk: Risk): string {
  if (risk === "high") return "риск";
  if (risk === "medium") return "внимание";
  return "спокойно";
}

export function rssiLabel(rssi: number | undefined): string {
  if (rssi === undefined) return "—";
  if (rssi >= -50) return "отлично";
  if (rssi >= -65) return "норма";
  if (rssi >= -75) return "слабо";
  return "плохо";
}

export function portsLabel(count: number): string {
  const n = Math.abs(count) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return `${count} портов`;
  if (n1 === 1) return `${count} порт`;
  if (n1 >= 2 && n1 <= 4) return `${count} порта`;
  return `${count} портов`;
}

export function latencyOf(device: NetDevice, pass: number): number | null {
  if (device.status === "offline") return null;
  const last = device.ip.split(".").pop() ?? "0";
  const delta = (Number(last) + pass * 3) % 5 - 2;
  return Math.max(1, device.latencyMs + delta);
}

export function formatWhen(iso: string): string {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function dash(value: string | number | null | undefined): string {
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
}

const CANDIDATE_KIND: Record<string, string> = {
  host: "локальный",
  srflx: "внешний (STUN)",
  prflx: "peer",
  relay: "relay",
};

export function candidateKind(kind: string): string {
  return CANDIDATE_KIND[kind] ?? kind;
}

export function netTypeLabel(type: string | null, effective: string | null): string {
  const names: Record<string, string> = {
    wifi: "Wi-Fi",
    ethernet: "Ethernet",
    cellular: "сотовая",
    bluetooth: "Bluetooth",
    wimax: "WiMAX",
    other: "другой",
    none: "нет сети",
  };
  const base = type ? (names[type] ?? type) : null;
  if (base && effective) return `${base}, профиль ${effective}`;
  if (base) return base;
  if (effective) return `профиль ${effective}`;
  return "тип скрыт браузером";
}
