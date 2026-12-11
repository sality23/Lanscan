import { kindLabel } from "@/lib/net/labels";
import type { NetDevice } from "@/lib/net/types";

export function Topology({
  devices,
  selectedId,
  onSelect,
}: {
  devices: NetDevice[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  if (devices.length === 0) {
    return (
      <p className="p-6 text-sm text-muted">На карте пусто. Добавьте узлы в своём обходе или откройте образец сегмента.</p>
    );
  }

  const gateway = devices.find((device) => device.isGateway) ?? devices[0];
  const rest = devices.filter((device) => device.id !== gateway.id);
  const cx = 180;
  const cy = 168;
  const radius = rest.length > 8 ? 132 : 118;

  const points = rest.map((device, index) => {
    const angle = (index / Math.max(rest.length, 1)) * Math.PI * 2 - Math.PI / 2;
    return {
      device,
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });

  return (
    <div className="p-4">
      <svg viewBox="0 0 360 340" className="mx-auto w-full max-w-lg text-ink" role="img" aria-label="Схема сегмента">
        {points.map(({ device, x, y }) => (
          <line
            key={`l-${device.id}`}
            x1={cx}
            y1={cy}
            x2={x}
            y2={y}
            stroke="var(--color-line)"
            strokeWidth={2}
          />
        ))}
        {points.map(({ device, x, y }) => {
          const selected = device.id === selectedId;
          const offline = device.status === "offline";
          return (
            <g key={device.id} onClick={() => onSelect(device.id)} className="cursor-pointer">
              <circle cx={x} cy={y} r={22} fill="transparent" />
              <circle
                cx={x}
                cy={y}
                r={16}
                fill={selected ? "var(--color-primary)" : "var(--color-surface)"}
                stroke={device.risk === "high" ? "var(--color-danger)" : "var(--color-primary)"}
                strokeWidth={2}
                opacity={offline ? 0.45 : 1}
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize={11}
                fill={selected ? "var(--color-primary-ink)" : "var(--color-ink)"}
                fontFamily="var(--font-mono)"
              >
                .{device.ip.split(".").pop()}
              </text>
            </g>
          );
        })}
        <g onClick={() => onSelect(gateway.id)} className="cursor-pointer">
          <circle cx={cx} cy={cy} r={26} fill="transparent" />
          <circle
            cx={cx}
            cy={cy}
            r={22}
            fill={gateway.id === selectedId ? "var(--color-primary)" : "var(--color-ok-bg)"}
            stroke="var(--color-primary)"
            strokeWidth={2}
          />
          <text
            x={cx}
            y={cy + 4}
            textAnchor="middle"
            fontSize={12}
            fill={gateway.id === selectedId ? "var(--color-primary-ink)" : "var(--color-primary)"}
            fontFamily="var(--font-mono)"
          >
            .{gateway.ip.split(".").pop()}
          </text>
        </g>
      </svg>
      <p className="text-center text-sm text-muted">
        {gateway.name} · {kindLabel(gateway.kind)} · {gateway.ip}
      </p>
      <ul className="mt-4 flex flex-col gap-2">
        {devices.map((device) => (
          <li key={device.id}>
            <button
              type="button"
              onClick={() => onSelect(device.id)}
              className="flex h-11 w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3 text-left text-sm"
            >
              <span className="truncate">{device.name}</span>
              <span className="shrink-0 font-mono tabular-nums text-muted">{device.ip}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
