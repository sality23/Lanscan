import { kindLabel } from "./labels";
import { lookupVendor, normalizeMac } from "./oui";
import { parsePortList, riskFromPorts } from "./ports";
import type { DeviceKind, NetDevice } from "./types";

export const KIND_OPTIONS: DeviceKind[] = [
  "router",
  "ap",
  "phone",
  "laptop",
  "desktop",
  "printer",
  "camera",
  "nas",
  "tv",
  "iot",
  "voip",
  "unknown",
];

export function kindOptionLabel(kind: DeviceKind): string {
  return kindLabel(kind);
}

export function isIpv4(ip: string): boolean {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return false;
  return parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}

export function makeManual(fields: {
  name: string;
  ip: string;
  mac: string;
  kind: DeviceKind;
  portsText: string;
  link: "ethernet" | "wifi";
  notes: string;
}): NetDevice {
  const mac = normalizeMac(fields.mac) ?? fields.mac.trim().toUpperCase();
  const ports = parsePortList(fields.portsText);
  const assessed = riskFromPorts(ports);
  const ip = fields.ip.trim();
  const octets = ip.split(".");
  const subnet = octets.length === 4 ? `${octets[0]}.${octets[1]}.${octets[2]}.0/24` : "—";
  const name = fields.name.trim();
  return {
    id: `m-${Date.now().toString(36)}`,
    ip,
    mac,
    hostname: name.toLowerCase().replace(/\s+/g, "-").slice(0, 40) || "host",
    name,
    vendor: lookupVendor(mac) ?? "не в локальной базе OUI",
    model: "внесено вручную",
    kind: fields.kind,
    os: "неизвестно",
    status: "online",
    latencyMs: 0,
    uptime: "—",
    ports,
    dhcpServer: "—",
    lease: "—",
    gateway: "—",
    dns: [],
    vlan: 0,
    subnet,
    link: fields.link,
    tx: "—",
    rx: "—",
    serial: "—",
    firmware: "—",
    firstSeen: new Date().toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    notes: fields.notes.trim() || "Добавлено с экрана роутера или наклейки.",
    risks: assessed.risks,
    risk: assessed.risk,
    isGateway: fields.kind === "router",
    origin: "manual",
  };
}
