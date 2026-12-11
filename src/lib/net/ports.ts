import type { PortInfo, Risk } from "./types";

const SERVICES: Record<number, { service: string; proto: "tcp" | "udp" }> = {
  21: { service: "FTP", proto: "tcp" },
  22: { service: "SSH", proto: "tcp" },
  23: { service: "Telnet", proto: "tcp" },
  53: { service: "DNS", proto: "udp" },
  67: { service: "DHCP", proto: "udp" },
  80: { service: "HTTP", proto: "tcp" },
  123: { service: "NTP", proto: "udp" },
  139: { service: "NetBIOS", proto: "tcp" },
  161: { service: "SNMP", proto: "udp" },
  443: { service: "HTTPS", proto: "tcp" },
  445: { service: "SMB", proto: "tcp" },
  515: { service: "LPD", proto: "tcp" },
  554: { service: "RTSP", proto: "tcp" },
  631: { service: "IPP", proto: "tcp" },
  1883: { service: "MQTT", proto: "tcp" },
  1900: { service: "SSDP", proto: "udp" },
  3306: { service: "MySQL", proto: "tcp" },
  3389: { service: "RDP", proto: "tcp" },
  5000: { service: "HTTP-alt", proto: "tcp" },
  5001: { service: "HTTPS-alt", proto: "tcp" },
  5353: { service: "mDNS", proto: "udp" },
  5357: { service: "WSD", proto: "tcp" },
  5900: { service: "VNC", proto: "tcp" },
  8000: { service: "SDK / HTTP", proto: "tcp" },
  8080: { service: "HTTP-alt", proto: "tcp" },
  8291: { service: "Winbox", proto: "tcp" },
  8443: { service: "HTTPS-alt", proto: "tcp" },
  9100: { service: "JetDirect", proto: "tcp" },
  37777: { service: "Dahua", proto: "tcp" },
  34567: { service: "XMeye", proto: "tcp" },
  54321: { service: "miIO", proto: "udp" },
};

export function tcp(port: number, service: string, product?: string): PortInfo {
  return { port, proto: "tcp", service, product, state: "open" };
}

export function udp(port: number, service: string, product?: string): PortInfo {
  return { port, proto: "udp", service, product, state: "open" };
}

export function parsePortList(text: string): PortInfo[] {
  const seen = new Set<string>();
  const ports: PortInfo[] = [];
  for (const chunk of text.split(/[^0-9]+/)) {
    if (!chunk) continue;
    const port = Number.parseInt(chunk, 10);
    if (!Number.isFinite(port) || port < 1 || port > 65535) continue;
    const known = SERVICES[port];
    const proto = known?.proto ?? "tcp";
    const key = `${port}/${proto}`;
    if (seen.has(key)) continue;
    seen.add(key);
    ports.push({
      port,
      proto,
      service: known?.service ?? "неизвестно",
      state: "open",
    });
  }
  return ports.sort((a, b) => a.port - b.port);
}

export function riskFromPorts(ports: PortInfo[]): { risk: Risk; risks: string[] } {
  const nums = new Set(ports.map((p) => p.port));
  const risks: string[] = [];
  if (nums.has(23)) risks.push("Telnet (23) — логин и пароль идут открытым текстом.");
  if (nums.has(21)) risks.push("FTP (21) — устаревший доступ к файлам без шифрования.");
  if (nums.has(5900)) risks.push("VNC (5900) открыт в сегменте.");
  if (nums.has(3389)) risks.push("RDP (3389) слушает сеть. Лучше доступ через VPN, не напрямую.");
  if (nums.has(554)) risks.push("RTSP (554) — поток камеры часто без пароля.");
  if (nums.has(445)) risks.push("SMB (445) — общий доступ к дискам внутри LAN.");
  if (nums.has(1883)) risks.push("MQTT (1883) без TLS.");
  if (nums.has(8291)) risks.push("Winbox (8291) открыт. Ограничьте доступ списком адресов.");
  if (nums.has(161)) risks.push("SNMP (161). Проверьте, что community не public.");
  let risk: Risk = "low";
  if (risks.length > 0) risk = "medium";
  if (nums.has(23) || nums.has(21) || nums.has(5900)) risk = "high";
  return { risk, risks };
}
