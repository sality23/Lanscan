import type { NetDevice, Segment } from "./types";
import { kindLabel, riskLabel, rssiLabel, statusLabel } from "./labels";

export function buildLog(segment: Segment, devices: NetDevice[]): string[] {
  const online = devices.filter((d) => d.status !== "offline").length;
  const risky = devices.filter((d) => d.risk !== "low").length;
  const lines = [
    `# ${segment.title} · ${segment.cidr}`,
    `шлюз ${segment.gateway}, VLAN ${segment.vlanName}`,
    "старт обхода адресов",
  ];
  for (const device of devices) {
    const mark = device.status === "offline" ? "нет ответа" : `${device.latencyMs} мс`;
    lines.push(`${device.ip}  ${device.mac}  ${device.hostname}  ${mark}`);
    if (device.ports.length > 0) {
      const ports = device.ports.map((p) => `${p.port}/${p.proto} ${p.service}`).join(", ");
      lines.push(`  открыто: ${ports}`);
    } else {
      lines.push("  входящих портов нет");
    }
  }
  lines.push(`итог: ${devices.length} узлов, ${online} в сети, ${risky} с замечаниями`);
  return lines;
}

export function buildReport(segment: Segment, devices: NetDevice[]): string {
  const blocks = devices.map((device) => {
    const ports =
      device.ports.length === 0
        ? "нет"
        : device.ports
            .map((p) => `${p.port}/${p.proto} ${p.service}${p.product ? ` (${p.product})` : ""}`)
            .join("; ");
    const link =
      device.link === "wifi"
        ? `Wi-Fi ${device.ssid ?? ""} ${device.band ?? ""} ch ${device.channel ?? "—"} RSSI ${device.rssi ?? "—"} (${rssiLabel(device.rssi)})`
        : "Ethernet";
    return [
      `${device.name} — ${kindLabel(device.kind)}`,
      `статус: ${statusLabel(device.status)}, риск: ${riskLabel(device.risk)}`,
      `IP: ${device.ip}`,
      `MAC: ${device.mac} (${device.vendor})`,
      `hostname: ${device.hostname}`,
      `модель: ${device.model}`,
      `ОС / прошивка: ${device.os} / ${device.firmware}`,
      `серийный: ${device.serial}`,
      `подсеть: ${device.subnet}, шлюз: ${device.gateway}, VLAN: ${device.vlan}`,
      `DNS: ${device.dns.join(", ") || "—"}`,
      `DHCP: ${device.dhcpServer}, аренда: ${device.lease}`,
      `канал: ${link}`,
      `задержка: ${device.status === "offline" ? "—" : `${device.latencyMs} мс`}`,
      `аптайм: ${device.uptime}`,
      `трафик tx/rx: ${device.tx} / ${device.rx}`,
      `первый раз: ${device.firstSeen}`,
      `порты: ${ports}`,
      device.risks.length ? `замечания: ${device.risks.join(" ")}` : "замечания: нет",
      device.notes ? `заметка: ${device.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  });
  return [
    `ЛанСкан · ${segment.title}`,
    segment.place,
    `${segment.cidr}, шлюз ${segment.gateway}`,
    "",
    blocks.join("\n\n"),
    "",
  ].join("\n");
}

export function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
