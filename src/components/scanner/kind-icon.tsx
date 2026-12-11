import {
  CircleHelp,
  Cctv,
  Cpu,
  HardDrive,
  Laptop,
  Monitor,
  Phone,
  Printer,
  Radio,
  Router,
  Smartphone,
  Tv,
  type LucideIcon,
} from "lucide-react";
import type { DeviceKind } from "@/lib/net/types";

const ICONS: Record<DeviceKind, LucideIcon> = {
  router: Router,
  ap: Radio,
  phone: Smartphone,
  laptop: Laptop,
  desktop: Monitor,
  printer: Printer,
  camera: Cctv,
  nas: HardDrive,
  tv: Tv,
  iot: Cpu,
  voip: Phone,
  unknown: CircleHelp,
};

export function KindIcon({ kind, className }: { kind: DeviceKind; className?: string }) {
  const Icon = ICONS[kind];
  return <Icon className={className ?? "size-5"} strokeWidth={1.75} aria-hidden="true" />;
}
