import type { SessionProbe } from "./types";

type NetInfo = {
  type?: string;
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  saveData?: boolean;
};

type NavExtra = Navigator & {
  connection?: NetInfo;
  mozConnection?: NetInfo;
  webkitConnection?: NetInfo;
  deviceMemory?: number;
};

function connectionOf(): NetInfo | null {
  const nav = navigator as NavExtra;
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection ?? null;
}

function gatherCandidates(): Promise<{ address: string; kind: string }[]> {
  return new Promise((resolve) => {
    const found = new Map<string, string>();
    let finished = false;
    let pc: RTCPeerConnection | null = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      try {
        pc?.close();
      } catch {
        /* already closed */
      }
      resolve([...found.entries()].map(([address, kind]) => ({ address, kind })));
    };
    const timer = window.setTimeout(finish, 1800);
    try {
      pc = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      });
    } catch {
      finish();
      return;
    }
    pc.onicecandidate = (event) => {
      if (!event.candidate) {
        finish();
        return;
      }
      const parts = event.candidate.candidate.split(" ");
      const address = parts[4];
      const typIndex = parts.indexOf("typ");
      const kind = typIndex >= 0 ? (parts[typIndex + 1] ?? "host") : "host";
      if (address && address !== "0.0.0.0") found.set(address, kind);
    };
    try {
      pc.createDataChannel("lanscan");
      void pc
        .createOffer()
        .then((offer) => pc?.setLocalDescription(offer))
        .catch(() => finish());
    } catch {
      finish();
    }
  });
}

export async function probeSession(): Promise<SessionProbe> {
  const nav = navigator as NavExtra;
  const link = connectionOf();
  const candidates = await gatherCandidates();
  const external = candidates.find((candidate) => candidate.kind === "srflx");
  return {
    ua: navigator.userAgent,
    platform: navigator.platform || "неизвестно",
    language: navigator.language || "—",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "—",
    cores: typeof nav.hardwareConcurrency === "number" ? nav.hardwareConcurrency : null,
    memoryGb: typeof nav.deviceMemory === "number" ? nav.deviceMemory : null,
    netType: link?.type ?? null,
    effectiveType: link?.effectiveType ?? null,
    downlink: typeof link?.downlink === "number" ? link.downlink : null,
    rtt: typeof link?.rtt === "number" ? link.rtt : null,
    saveData: typeof link?.saveData === "boolean" ? link.saveData : null,
    publicIp: external?.address ?? null,
    isp: null,
    city: null,
    country: null,
    asn: null,
    candidates,
    lookedUp: true,
  };
}
