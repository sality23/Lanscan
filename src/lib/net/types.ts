export type DeviceKind =
  | "router"
  | "ap"
  | "phone"
  | "laptop"
  | "desktop"
  | "printer"
  | "camera"
  | "nas"
  | "tv"
  | "iot"
  | "voip"
  | "unknown";

export type Risk = "low" | "medium" | "high";

export type PortInfo = {
  port: number;
  proto: "tcp" | "udp";
  service: string;
  product?: string;
  state: "open" | "filtered";
};

export type NetDevice = {
  id: string;
  ip: string;
  mac: string;
  hostname: string;
  name: string;
  vendor: string;
  model: string;
  kind: DeviceKind;
  os: string;
  status: "online" | "idle" | "offline";
  latencyMs: number;
  uptime: string;
  ports: PortInfo[];
  dhcpServer: string;
  lease: string;
  gateway: string;
  dns: string[];
  vlan: number;
  subnet: string;
  link: "ethernet" | "wifi";
  ssid?: string;
  band?: string;
  channel?: number;
  rssi?: number;
  tx: string;
  rx: string;
  serial: string;
  firmware: string;
  firstSeen: string;
  notes: string;
  risks: string[];
  risk: Risk;
  isGateway?: boolean;
  origin: "sample" | "manual";
};

export type Segment = {
  id: string;
  title: string;
  place: string;
  cidr: string;
  gateway: string;
  vlanName: string;
  devices: NetDevice[];
};

export type SessionProbe = {
  ua: string;
  platform: string;
  language: string;
  timezone: string;
  cores: number | null;
  memoryGb: number | null;
  netType: string | null;
  effectiveType: string | null;
  downlink: number | null;
  rtt: number | null;
  saveData: boolean | null;
  publicIp: string | null;
  isp: string | null;
  city: string | null;
  country: string | null;
  asn: string | null;
  candidates: { address: string; kind: string }[];
  lookedUp: boolean;
};

export type MacReport = {
  canonical: string;
  oui: string;
  nic: string;
  vendor: string | null;
  local: boolean;
  multicast: boolean;
};
