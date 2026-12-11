import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ChevronLeft, a as Router, c as Printer, d as Laptop, f as HardDrive, g as CircleHelp, h as Copy, i as Search, l as Phone, m as Cpu, o as Radio, p as Download, r as Smartphone, s as Radar, t as Tv, u as Monitor, v as ChevronDown, y as Cctv } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-VqqOECXJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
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
	unknown: CircleHelp
};
function KindIcon({ kind, className }) {
	const Icon = ICONS[kind];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
		className: className ?? "size-5",
		strokeWidth: 1.75,
		"aria-hidden": "true"
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function kindLabel(kind) {
	return {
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
		unknown: "Неизвестно"
	}[kind];
}
function statusLabel(status) {
	if (status === "online") return "в сети";
	if (status === "idle") return "тихо";
	return "нет ответа";
}
function riskLabel(risk) {
	if (risk === "high") return "риск";
	if (risk === "medium") return "внимание";
	return "спокойно";
}
function rssiLabel(rssi) {
	if (rssi === void 0) return "—";
	if (rssi >= -50) return "отлично";
	if (rssi >= -65) return "норма";
	if (rssi >= -75) return "слабо";
	return "плохо";
}
function portsLabel(count) {
	const n = Math.abs(count) % 100;
	const n1 = n % 10;
	if (n > 10 && n < 20) return `${count} портов`;
	if (n1 === 1) return `${count} порт`;
	if (n1 >= 2 && n1 <= 4) return `${count} порта`;
	return `${count} портов`;
}
function latencyOf(device, pass) {
	if (device.status === "offline") return null;
	const last = device.ip.split(".").pop() ?? "0";
	const delta = (Number(last) + pass * 3) % 5 - 2;
	return Math.max(1, device.latencyMs + delta);
}
function formatWhen(iso) {
	return new Date(iso).toLocaleString("ru-RU", {
		day: "numeric",
		month: "short",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function dash(value) {
	if (value === null || value === void 0 || value === "") return "—";
	return String(value);
}
var CANDIDATE_KIND = {
	host: "локальный",
	srflx: "внешний (STUN)",
	prflx: "peer",
	relay: "relay"
};
function candidateKind(kind) {
	return CANDIDATE_KIND[kind] ?? kind;
}
function netTypeLabel(type, effective) {
	const base = type ? {
		wifi: "Wi-Fi",
		ethernet: "Ethernet",
		cellular: "сотовая",
		bluetooth: "Bluetooth",
		wimax: "WiMAX",
		other: "другой",
		none: "нет сети"
	}[type] ?? type : null;
	if (base && effective) return `${base}, профиль ${effective}`;
	if (base) return base;
	if (effective) return `профиль ${effective}`;
	return "тип скрыт браузером";
}
/** Popular OUIs a bench sees. Not the full IEEE registry. */
var OUI = {
	"50FF20": "Keenetic Limited",
	FC5ADC: "Keenetic Limited",
	"50C7BF": "TP-Link",
	"14CC20": "TP-Link",
	"98DAC4": "TP-Link",
	A42BB0: "TP-Link",
	"000C42": "MikroTik",
	"488F5A": "MikroTik",
	"6C3B6B": "MikroTik",
	B869F4: "MikroTik",
	"2CC81B": "MikroTik",
	"00156D": "Ubiquiti",
	"245A4C": "Ubiquiti",
	"68D79A": "Ubiquiti",
	"7483C2": "Ubiquiti",
	"788A20": "Ubiquiti",
	FCECDA: "Ubiquiti",
	"04D4C4": "ASUSTek",
	"2C4D54": "ASUSTek",
	"049226": "ASUSTek",
	"4846FB": "Huawei",
	"200BC7": "Huawei",
	"00E0FC": "Huawei",
	"344B50": "ZTE",
	"8C68C8": "ZTE",
	"000E8F": "Sercomm",
	"246F28": "Espressif",
	"30AEA4": "Espressif",
	A4CF12: "Espressif",
	"7CDFA1": "Espressif",
	AC67B2: "Espressif",
	"4419B6": "Hikvision",
	C056E3: "Hikvision",
	"54C415": "Hikvision",
	"2857BE": "Hikvision",
	"3CEF8C": "Dahua",
	"4C11BF": "Dahua",
	A0BD1D: "Dahua",
	"001132": "Synology",
	"3CD92B": "HP",
	"001438": "HP",
	"001E8F": "Canon",
	"0026AB": "Epson",
	"8C71F8": "Samsung Electronics",
	"5C0A5B": "Samsung Electronics",
	A0821F: "Samsung Electronics",
	"640980": "Xiaomi Communications",
	"286C07": "Xiaomi Communications",
	"9C99A0": "Xiaomi Communications",
	"742344": "Xiaomi Communications",
	A483E7: "Apple",
	F0D1A9: "Apple",
	"3C22FB": "Apple",
	"10683F": "LG Electronics",
	"001C62": "LG Electronics",
	"3CF862": "Intel",
	"8C8D28": "Intel",
	"00E04C": "Realtek Semiconductor",
	"805EC0": "Yealink",
	"000B82": "Grandstream",
	B827EB: "Raspberry Pi",
	DCA632: "Raspberry Pi",
	E45F01: "Raspberry Pi",
	"525400": "QEMU / KVM"
};
function normalizeMac(input) {
	const hex = input.replace(/[^0-9a-fA-F]/g, "").toUpperCase();
	if (hex.length !== 12) return null;
	const pairs = hex.match(/.{2}/g);
	if (!pairs) return null;
	return pairs.join(":");
}
function lookupVendor(mac) {
	const hex = mac.replace(/[^0-9a-fA-F]/g, "").toUpperCase();
	if (hex.length < 6) return null;
	return OUI[hex.slice(0, 6)] ?? null;
}
function analyzeMac(input) {
	const canonical = normalizeMac(input);
	if (!canonical) return null;
	const hex = canonical.replace(/:/g, "");
	const first = Number.parseInt(hex.slice(0, 2), 16);
	return {
		canonical,
		oui: canonical.split(":").slice(0, 3).join(":"),
		nic: canonical.split(":").slice(3).join(":"),
		vendor: lookupVendor(canonical),
		local: (first & 2) === 2,
		multicast: (first & 1) === 1
	};
}
function Field({ label, value, mono }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: cn("text-sm break-words text-ink", mono && "font-mono tabular-nums"),
			children: value
		})]
	});
}
function DeviceDetail({ device, pass, onBack, onDelete }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [armed, setArmed] = (0, import_react.useState)(false);
	if (!device) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full min-h-64 items-center justify-center p-6 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-xs text-sm text-muted",
			children: "Выберите устройство, чтобы открыть карточку: адреса, порты, канал и риски."
		})
	});
	const latency = device.origin === "manual" && device.latencyMs === 0 ? null : latencyOf(device, pass);
	const mac = analyzeMac(device.mac);
	const riskClass = device.risk === "high" ? "bg-danger-bg text-danger" : device.risk === "medium" ? "bg-warn-bg text-warn" : "bg-ok-bg text-ok";
	async function copyIp() {
		try {
			await navigator.clipboard.writeText(device.ip);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1200);
		} catch {
			setCopied(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "flex flex-col gap-5 p-4 pb-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onBack,
						className: "inline-flex h-11 shrink-0 items-center gap-1 self-center rounded-lg px-1 text-sm text-primary md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
							className: "size-4",
							"aria-hidden": "true"
						}), "Список"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindIcon, { kind: device.kind })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-semibold text-ink",
							children: device.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								kindLabel(device.kind),
								" · ",
								device.hostname
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-surface-2 px-3 py-1 text-xs text-ink",
						children: statusLabel(device.status)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("rounded-full px-3 py-1 text-xs", riskClass),
						children: riskLabel(device.risk)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-surface-2 px-3 py-1 text-xs text-ink",
						children: device.link === "wifi" ? "Wi-Fi" : "Ethernet"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-3 text-sm font-semibold",
						children: "Адреса"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "IP",
								value: device.ip,
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Задержка",
								value: latency === null ? "—" : `${latency} мс`,
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "MAC",
								value: device.mac,
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Вендор OUI",
								value: mac?.vendor ?? device.vendor
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Подсеть",
								value: device.subnet,
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Шлюз",
								value: dash(device.gateway),
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "DNS",
								value: device.dns.length ? device.dns.join(", ") : "—",
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "VLAN",
								value: device.origin === "manual" && device.vlan === 0 ? "—" : String(device.vlan),
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "DHCP",
								value: dash(device.dhcpServer),
								mono: true
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Аренда",
								value: dash(device.lease)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void copyIp(),
						className: "mt-3 inline-flex h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
							className: "size-4",
							"aria-hidden": "true"
						}), copied ? "Скопировано" : "Копировать IP"]
					}),
					mac?.local ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Бит L в MAC установлен: адрес локальный. Так телефоны прячут заводской OUI."
					}) : null,
					mac?.multicast ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-warn",
						children: "Это групповой адрес, не карточка одного узла."
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-3 text-sm font-semibold",
					children: "Канал"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Среда",
							value: device.link === "wifi" ? "Wi-Fi" : "Кабель"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "SSID",
							value: dash(device.ssid)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Диапазон",
							value: dash(device.band)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Канал",
							value: device.channel ? String(device.channel) : "—",
							mono: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "RSSI",
							value: device.rssi === void 0 ? "—" : `${device.rssi} дБм, ${rssiLabel(device.rssi)}`,
							mono: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Аптайм",
							value: dash(device.uptime)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Отдано",
							value: dash(device.tx)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Принято",
							value: dash(device.rx)
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-3 text-sm font-semibold",
					children: "Устройство"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Производитель",
							value: device.vendor
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Модель",
							value: dash(device.model)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Система",
							value: dash(device.os)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Прошивка",
							value: dash(device.firmware)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Серийный",
							value: dash(device.serial),
							mono: true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Впервые",
							value: dash(device.firstSeen)
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-1 text-sm font-semibold",
					children: "Порты и службы"
				}), device.ports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Входящих портов нет. Для телефона и ноутбука это норма."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: device.ports.map((port) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-baseline justify-between gap-3 border-b border-line py-2 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono text-sm tabular-nums text-ink",
						children: [
							port.port,
							"/",
							port.proto
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 text-right text-sm text-muted",
						children: [
							port.service,
							port.product ? ` · ${port.product}` : "",
							port.state === "filtered" ? " · фильтр" : ""
						]
					})]
				}, `${port.proto}-${port.port}`)) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-lg border border-line bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-2 text-sm font-semibold",
						children: "Замечания"
					}),
					device.risks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "По открытым портам явных проблем нет."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-2",
						children: device.risks.map((risk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "text-sm text-ink",
							children: risk
						}, risk))
					}),
					device.notes ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: device.notes
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-muted",
						children: device.origin === "sample" ? "Образец сегмента: типичная картина, не снимок вашей сети." : "Карточка собрана из того, что вы ввели, и локальной базы OUI."
					})
				]
			}),
			onDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					if (!armed) {
						setArmed(true);
						return;
					}
					onDelete();
				},
				className: "h-11 rounded-lg border border-line text-sm text-danger",
				children: armed ? "Подтвердить удаление" : "Убрать из обхода"
			}) : null
		]
	});
}
function Row({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-sm break-words text-ink",
			children: value
		})]
	});
}
function SessionCard({ probe }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [macInput, setMacInput] = (0, import_react.useState)("");
	const report = macInput.trim() ? analyzeMac(macInput) : null;
	const summary = !probe ? "Смотрю публичный адрес и канал…" : [
		probe.publicIp ?? "адрес уточняется",
		netTypeLabel(probe.netType, probe.effectiveType),
		probe.cores ? `${probe.cores} ядер` : null
	].filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "border-b border-line bg-surface",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			className: "flex w-full items-center gap-3 px-4 py-3 text-left",
			"aria-expanded": open,
			onClick: () => setOpen((value) => !value),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-medium text-ink",
					children: "Это устройство"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate text-sm text-muted",
					children: summary
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
				className: cn("size-5 shrink-0 text-muted", open && "rotate-180"),
				"aria-hidden": "true"
			})]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 px-4 pb-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Живые данные браузера. Локальную сеть целиком отсюда не видно: ARP и обход портов соседей страница сделать не может."
				}),
				probe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Публичный IP",
							value: dash(probe.publicIp)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Канал",
							value: netTypeLabel(probe.netType, probe.effectiveType)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Оценка канала",
							value: probe.downlink === null ? "—" : `${probe.downlink} Мбит/с`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "RTT браузера",
							value: probe.rtt === null ? "—" : `${probe.rtt} мс`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Экономия трафика",
							value: probe.saveData === null ? "—" : probe.saveData ? "да" : "нет"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Платформа",
							value: dash(probe.platform)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Язык",
							value: dash(probe.language)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Часовой пояс",
							value: dash(probe.timezone)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Железо",
							value: [probe.cores ? `${probe.cores} ядер` : null, probe.memoryGb ? `${probe.memoryGb} ГБ` : null].filter(Boolean).join(", ") || "—"
						}),
						probe.isp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Провайдер",
							value: probe.isp
						}) : null,
						probe.city || probe.country ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "Город",
							value: [probe.city, probe.country].filter(Boolean).join(", ")
						}) : null
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Ещё собираю."
				}),
				probe && probe.candidates.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-2 text-sm font-semibold",
						children: "ICE-кандидаты"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-1",
						children: probe.candidates.map((candidate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "font-mono text-xs break-all text-ink",
							children: [
								candidate.address,
								" · ",
								candidateKind(candidate.kind)
							]
						}, `${candidate.kind}-${candidate.address}`))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted",
						children: "Chrome часто отдаёт mDNS-имя вместо локального IP. Это не список соседей по сети."
					})
				] }) : null,
				probe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs break-all text-muted",
					children: probe.ua
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex flex-col gap-2",
					onSubmit: (event) => event.preventDefault(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-sm font-semibold",
							htmlFor: "mac-lookup",
							children: "Разбор MAC"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "mac-lookup",
							value: macInput,
							onChange: (event) => setMacInput(event.target.value),
							placeholder: "50:FF:20:4A:19:02",
							autoComplete: "off",
							spellCheck: false,
							className: "h-11 rounded-lg border border-line bg-bg px-3 font-mono text-base text-ink"
						}),
						!macInput.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Вставьте адрес с наклейки, из DHCP или arp. База — частые OUI, не весь реестр IEEE."
						}) : report ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "grid grid-cols-2 gap-3 rounded-lg bg-bg p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Канонический",
									value: report.canonical
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "OUI",
									value: report.oui
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "NIC",
									value: report.nic
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Вендор",
									value: report.vendor ?? "нет в локальной базе"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Назначение",
									value: report.local ? "локальное" : "всемирное"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Доставка",
									value: report.multicast ? "групповой" : "индивидуальный"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-warn",
							children: "Нужно 12 шестнадцатеричных знаков."
						})
					]
				})
			]
		}) : null]
	});
}
function Topology({ devices, selectedId, onSelect }) {
	if (devices.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "p-6 text-sm text-muted",
		children: "На карте пусто. Добавьте узлы в своём обходе или откройте образец сегмента."
	});
	const gateway = devices.find((device) => device.isGateway) ?? devices[0];
	const rest = devices.filter((device) => device.id !== gateway.id);
	const cx = 180;
	const cy = 168;
	const radius = rest.length > 8 ? 132 : 118;
	const points = rest.map((device, index) => {
		const angle = index / Math.max(rest.length, 1) * Math.PI * 2 - Math.PI / 2;
		return {
			device,
			x: cx + Math.cos(angle) * radius,
			y: cy + Math.sin(angle) * radius
		};
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 360 340",
				className: "mx-auto w-full max-w-lg text-ink",
				role: "img",
				"aria-label": "Схема сегмента",
				children: [
					points.map(({ device, x, y }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
						x1: cx,
						y1: cy,
						x2: x,
						y2: y,
						stroke: "var(--color-line)",
						strokeWidth: 2
					}, `l-${device.id}`)),
					points.map(({ device, x, y }) => {
						const selected = device.id === selectedId;
						const offline = device.status === "offline";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
							onClick: () => onSelect(device.id),
							className: "cursor-pointer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: x,
									cy: y,
									r: 22,
									fill: "transparent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: x,
									cy: y,
									r: 16,
									fill: selected ? "var(--color-primary)" : "var(--color-surface)",
									stroke: device.risk === "high" ? "var(--color-danger)" : "var(--color-primary)",
									strokeWidth: 2,
									opacity: offline ? .45 : 1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
									x,
									y: y + 4,
									textAnchor: "middle",
									fontSize: 11,
									fill: selected ? "var(--color-primary-ink)" : "var(--color-ink)",
									fontFamily: "var(--font-mono)",
									children: [".", device.ip.split(".").pop()]
								})
							]
						}, device.id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
						onClick: () => onSelect(gateway.id),
						className: "cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx,
								cy,
								r: 26,
								fill: "transparent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx,
								cy,
								r: 22,
								fill: gateway.id === selectedId ? "var(--color-primary)" : "var(--color-ok-bg)",
								stroke: "var(--color-primary)",
								strokeWidth: 2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
								x: cx,
								y: 172,
								textAnchor: "middle",
								fontSize: 12,
								fill: gateway.id === selectedId ? "var(--color-primary-ink)" : "var(--color-primary)",
								fontFamily: "var(--font-mono)",
								children: [".", gateway.ip.split(".").pop()]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-center text-sm text-muted",
				children: [
					gateway.name,
					" · ",
					kindLabel(gateway.kind),
					" · ",
					gateway.ip
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 flex flex-col gap-2",
				children: devices.map((device) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onSelect(device.id),
					className: "flex h-11 w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3 text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: device.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "shrink-0 font-mono tabular-nums text-muted",
						children: device.ip
					})]
				}) }, device.id))
			})
		]
	});
}
var SERVICES = {
	21: {
		service: "FTP",
		proto: "tcp"
	},
	22: {
		service: "SSH",
		proto: "tcp"
	},
	23: {
		service: "Telnet",
		proto: "tcp"
	},
	53: {
		service: "DNS",
		proto: "udp"
	},
	67: {
		service: "DHCP",
		proto: "udp"
	},
	80: {
		service: "HTTP",
		proto: "tcp"
	},
	123: {
		service: "NTP",
		proto: "udp"
	},
	139: {
		service: "NetBIOS",
		proto: "tcp"
	},
	161: {
		service: "SNMP",
		proto: "udp"
	},
	443: {
		service: "HTTPS",
		proto: "tcp"
	},
	445: {
		service: "SMB",
		proto: "tcp"
	},
	515: {
		service: "LPD",
		proto: "tcp"
	},
	554: {
		service: "RTSP",
		proto: "tcp"
	},
	631: {
		service: "IPP",
		proto: "tcp"
	},
	1883: {
		service: "MQTT",
		proto: "tcp"
	},
	1900: {
		service: "SSDP",
		proto: "udp"
	},
	3306: {
		service: "MySQL",
		proto: "tcp"
	},
	3389: {
		service: "RDP",
		proto: "tcp"
	},
	5e3: {
		service: "HTTP-alt",
		proto: "tcp"
	},
	5001: {
		service: "HTTPS-alt",
		proto: "tcp"
	},
	5353: {
		service: "mDNS",
		proto: "udp"
	},
	5357: {
		service: "WSD",
		proto: "tcp"
	},
	5900: {
		service: "VNC",
		proto: "tcp"
	},
	8e3: {
		service: "SDK / HTTP",
		proto: "tcp"
	},
	8080: {
		service: "HTTP-alt",
		proto: "tcp"
	},
	8291: {
		service: "Winbox",
		proto: "tcp"
	},
	8443: {
		service: "HTTPS-alt",
		proto: "tcp"
	},
	9100: {
		service: "JetDirect",
		proto: "tcp"
	},
	37777: {
		service: "Dahua",
		proto: "tcp"
	},
	34567: {
		service: "XMeye",
		proto: "tcp"
	},
	54321: {
		service: "miIO",
		proto: "udp"
	}
};
function tcp(port, service, product) {
	return {
		port,
		proto: "tcp",
		service,
		product,
		state: "open"
	};
}
function udp(port, service, product) {
	return {
		port,
		proto: "udp",
		service,
		product,
		state: "open"
	};
}
function parsePortList(text) {
	const seen = /* @__PURE__ */ new Set();
	const ports = [];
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
			state: "open"
		});
	}
	return ports.sort((a, b) => a.port - b.port);
}
function riskFromPorts(ports) {
	const nums = new Set(ports.map((p) => p.port));
	const risks = [];
	if (nums.has(23)) risks.push("Telnet (23) — логин и пароль идут открытым текстом.");
	if (nums.has(21)) risks.push("FTP (21) — устаревший доступ к файлам без шифрования.");
	if (nums.has(5900)) risks.push("VNC (5900) открыт в сегменте.");
	if (nums.has(3389)) risks.push("RDP (3389) слушает сеть. Лучше доступ через VPN, не напрямую.");
	if (nums.has(554)) risks.push("RTSP (554) — поток камеры часто без пароля.");
	if (nums.has(445)) risks.push("SMB (445) — общий доступ к дискам внутри LAN.");
	if (nums.has(1883)) risks.push("MQTT (1883) без TLS.");
	if (nums.has(8291)) risks.push("Winbox (8291) открыт. Ограничьте доступ списком адресов.");
	if (nums.has(161)) risks.push("SNMP (161). Проверьте, что community не public.");
	let risk = "low";
	if (risks.length > 0) risk = "medium";
	if (nums.has(23) || nums.has(21) || nums.has(5900)) risk = "high";
	return {
		risk,
		risks
	};
}
var KIND_OPTIONS = [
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
	"unknown"
];
function kindOptionLabel(kind) {
	return kindLabel(kind);
}
function isIpv4(ip) {
	const parts = ip.trim().split(".");
	if (parts.length !== 4) return false;
	return parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}
function makeManual(fields) {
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
		firstSeen: (/* @__PURE__ */ new Date()).toLocaleDateString("ru-RU", {
			day: "numeric",
			month: "short",
			year: "numeric"
		}),
		notes: fields.notes.trim() || "Добавлено с экрана роутера или наклейки.",
		risks: assessed.risks,
		risk: assessed.risk,
		isGateway: fields.kind === "router",
		origin: "manual"
	};
}
function connectionOf() {
	const nav = navigator;
	return nav.connection ?? nav.mozConnection ?? nav.webkitConnection ?? null;
}
function gatherCandidates() {
	return new Promise((resolve) => {
		const found = /* @__PURE__ */ new Map();
		let finished = false;
		let pc = null;
		const finish = () => {
			if (finished) return;
			finished = true;
			window.clearTimeout(timer);
			try {
				pc?.close();
			} catch {}
			resolve([...found.entries()].map(([address, kind]) => ({
				address,
				kind
			})));
		};
		const timer = window.setTimeout(finish, 1800);
		try {
			pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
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
			const kind = typIndex >= 0 ? parts[typIndex + 1] ?? "host" : "host";
			if (address && address !== "0.0.0.0") found.set(address, kind);
		};
		try {
			pc.createDataChannel("lanscan");
			pc.createOffer().then((offer) => pc?.setLocalDescription(offer)).catch(() => finish());
		} catch {
			finish();
		}
	});
}
async function probeSession() {
	const nav = navigator;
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
		lookedUp: true
	};
}
function buildLog(segment, devices) {
	const online = devices.filter((d) => d.status !== "offline").length;
	const risky = devices.filter((d) => d.risk !== "low").length;
	const lines = [
		`# ${segment.title} · ${segment.cidr}`,
		`шлюз ${segment.gateway}, VLAN ${segment.vlanName}`,
		"старт обхода адресов"
	];
	for (const device of devices) {
		const mark = device.status === "offline" ? "нет ответа" : `${device.latencyMs} мс`;
		lines.push(`${device.ip}  ${device.mac}  ${device.hostname}  ${mark}`);
		if (device.ports.length > 0) {
			const ports = device.ports.map((p) => `${p.port}/${p.proto} ${p.service}`).join(", ");
			lines.push(`  открыто: ${ports}`);
		} else lines.push("  входящих портов нет");
	}
	lines.push(`итог: ${devices.length} узлов, ${online} в сети, ${risky} с замечаниями`);
	return lines;
}
function buildReport(segment, devices) {
	const blocks = devices.map((device) => {
		const ports = device.ports.length === 0 ? "нет" : device.ports.map((p) => `${p.port}/${p.proto} ${p.service}${p.product ? ` (${p.product})` : ""}`).join("; ");
		const link = device.link === "wifi" ? `Wi-Fi ${device.ssid ?? ""} ${device.band ?? ""} ch ${device.channel ?? "—"} RSSI ${device.rssi ?? "—"} (${rssiLabel(device.rssi)})` : "Ethernet";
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
			device.notes ? `заметка: ${device.notes}` : ""
		].filter(Boolean).join("\n");
	});
	return [
		`ЛанСкан · ${segment.title}`,
		segment.place,
		`${segment.cidr}, шлюз ${segment.gateway}`,
		"",
		blocks.join("\n\n"),
		""
	].join("\n");
}
function downloadText(filename, text) {
	const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}
function node(net, device) {
	return {
		...device,
		gateway: net.gateway,
		dns: net.dns,
		subnet: net.subnet,
		vlan: net.vlan,
		dhcpServer: net.gateway,
		origin: "sample"
	};
}
var workshopNet = {
	gateway: "192.168.1.1",
	dns: ["192.168.1.1", "8.8.8.8"],
	subnet: "192.168.1.0/24",
	vlan: 1
};
var flatNet = {
	gateway: "192.168.0.1",
	dns: ["192.168.0.1", "77.88.8.8"],
	subnet: "192.168.0.0/24",
	vlan: 1
};
var officeNet = {
	gateway: "10.0.8.1",
	dns: ["10.0.8.1", "1.1.1.1"],
	subnet: "10.0.8.0/24",
	vlan: 8
};
var workshopDevices = [
	node(workshopNet, {
		id: "w-gw",
		ip: "192.168.1.1",
		mac: "50:FF:20:4A:19:02",
		hostname: "keenetic-hopper",
		name: "Keenetic Hopper",
		vendor: "Keenetic Limited",
		model: "KN-3811",
		kind: "router",
		os: "KeeneticOS 4.2",
		status: "online",
		latencyMs: 1,
		uptime: "41 д 6 ч",
		ports: [
			tcp(22, "SSH", "dropbear"),
			tcp(80, "HTTP", "Keenetic web"),
			tcp(443, "HTTPS", "Keenetic web"),
			udp(53, "DNS", "dnsmasq"),
			udp(67, "DHCP", "dnsmasq")
		],
		lease: "сам сервер",
		link: "ethernet",
		tx: "48,2 ГБ",
		rx: "210 ГБ",
		serial: "KN3811A4A1902",
		firmware: "4.2.3",
		firstSeen: "12 окт 2026",
		notes: "Шлюз сегмента. Панель только из LAN, облачный доступ выключен.",
		risks: [],
		risk: "low",
		isGateway: true
	}),
	node(workshopNet, {
		id: "w-nas",
		ip: "192.168.1.10",
		mac: "00:11:32:8C:21:AA",
		hostname: "nas-master",
		name: "NAS Synology",
		vendor: "Synology",
		model: "DS220+",
		kind: "nas",
		os: "DSM 7.2",
		status: "online",
		latencyMs: 2,
		uptime: "86 д",
		ports: [
			tcp(22, "SSH", "OpenSSH"),
			tcp(139, "NetBIOS", "Samba"),
			tcp(443, "HTTPS", "nginx"),
			tcp(445, "SMB", "Samba"),
			tcp(5e3, "HTTP-alt", "DSM"),
			tcp(5001, "HTTPS-alt", "DSM")
		],
		lease: "резерв, статический",
		link: "ethernet",
		tx: "120 ГБ",
		rx: "64 ГБ",
		serial: "2260N0A8C21AA",
		firmware: "7.2.2-72806",
		firstSeen: "2 сен 2026",
		notes: "Архив фото ремонта и прошивок. SMB открыт на весь сегмент.",
		risks: ["SMB (445) — общий доступ к дискам внутри LAN."],
		risk: "medium"
	}),
	node(workshopNet, {
		id: "w-pc",
		ip: "192.168.1.12",
		mac: "3C:F8:62:11:90:44",
		hostname: "pc-priemka",
		name: "ПК приёмки",
		vendor: "Intel",
		model: "NUC / Ethernet I219",
		kind: "desktop",
		os: "Windows 11 24H2",
		status: "online",
		latencyMs: 3,
		uptime: "2 д 11 ч",
		ports: [
			tcp(445, "SMB", "Windows"),
			tcp(3389, "RDP", "TermService"),
			tcp(5357, "WSD", "Microsoft-HTTPAPI")
		],
		lease: "до 18:00",
		link: "ethernet",
		tx: "6,4 ГБ",
		rx: "18 ГБ",
		serial: "не снят",
		firmware: "сборка 26100",
		firstSeen: "20 окт 2026",
		notes: "Рабочий стол мастера. Удалённый рабочий стол включён с NLA.",
		risks: ["RDP (3389) слушает сеть. Лучше доступ через VPN, не напрямую.", "SMB (445) — общий доступ к дискам внутри LAN."],
		risk: "medium"
	}),
	node(workshopNet, {
		id: "w-lap",
		ip: "192.168.1.15",
		mac: "8C:8D:28:A1:02:77",
		hostname: "notebook-lenovo",
		name: "Ноутбук Lenovo",
		vendor: "Intel",
		model: "ThinkPad, AX210",
		kind: "laptop",
		os: "Windows 11",
		status: "online",
		latencyMs: 6,
		uptime: "9 ч",
		ports: [tcp(5357, "WSD", "Microsoft-HTTPAPI"), udp(5353, "mDNS", "Bonjour")],
		lease: "до 09:40",
		link: "wifi",
		ssid: "Master-5",
		band: "5 ГГц",
		channel: 36,
		rssi: -47,
		tx: "1,1 ГБ",
		rx: "4,8 ГБ",
		serial: "PF3A21L7",
		firmware: "драйвер Wi-Fi 23.40",
		firstSeen: "20 окт 2026",
		notes: "Клиент без входящих служб. Сигнал уверенный, рядом с точкой.",
		risks: [],
		risk: "low"
	}),
	node(workshopNet, {
		id: "w-phone",
		ip: "192.168.1.23",
		mac: "8C:71:F8:6E:10:3B",
		hostname: "Galaxy-A55",
		name: "Galaxy A55",
		vendor: "Samsung Electronics",
		model: "SM-A556",
		kind: "phone",
		os: "Android 15",
		status: "idle",
		latencyMs: 11,
		uptime: "14 ч",
		ports: [],
		lease: "до 11:20",
		link: "wifi",
		ssid: "Master-5",
		band: "5 ГГц",
		channel: 36,
		rssi: -54,
		tx: "820 МБ",
		rx: "2,4 ГБ",
		serial: "не снят",
		firmware: "One UI 7",
		firstSeen: "1 ноя 2026",
		notes: "Заводской MAC Samsung, не случайный приватный адрес. Входящих портов нет.",
		risks: [],
		risk: "low"
	}),
	node(workshopNet, {
		id: "w-tv",
		ip: "192.168.1.30",
		mac: "10:68:3F:C2:44:19",
		hostname: "lg-webos",
		name: "Телевизор LG",
		vendor: "LG Electronics",
		model: "OLED, webOS",
		kind: "tv",
		os: "webOS 24",
		status: "idle",
		latencyMs: 8,
		uptime: "3 д",
		ports: [
			tcp(3e3, "webOS WS", "LG Connect"),
			tcp(3001, "webOS SSL", "LG Connect"),
			udp(1900, "SSDP", "UPnP"),
			tcp(8080, "HTTP-alt", "DIAL")
		],
		lease: "до 22:00",
		link: "wifi",
		ssid: "Master",
		band: "2,4 ГГц",
		channel: 6,
		rssi: -61,
		tx: "400 МБ",
		rx: "22 ГБ",
		serial: "не снят",
		firmware: "23.20.50",
		firstSeen: "4 сен 2026",
		notes: "DIAL и сокет webOS открыты — так телевизор ищет пульт и приложения.",
		risks: ["Порты управления webOS доступны любому устройству в LAN."],
		risk: "medium"
	}),
	node(workshopNet, {
		id: "w-print",
		ip: "192.168.1.40",
		mac: "3C:D9:2B:70:11:88",
		hostname: "HP-LaserJet-M404",
		name: "HP LaserJet M404",
		vendor: "HP",
		model: "M404dn",
		kind: "printer",
		os: "FutureSmart-класс",
		status: "online",
		latencyMs: 4,
		uptime: "19 д",
		ports: [
			tcp(80, "HTTP", "HP HTTP"),
			tcp(443, "HTTPS", "HP HTTP"),
			tcp(515, "LPD", "HP"),
			tcp(631, "IPP", "HP"),
			tcp(9100, "JetDirect", "HP")
		],
		lease: "статический",
		link: "ethernet",
		tx: "90 МБ",
		rx: "1,6 ГБ",
		serial: "PHBKL44120",
		firmware: "20240518",
		firstSeen: "12 сен 2026",
		notes: "Печать по 9100 без учётки. Для мастерской это обычно норма, любой в сети может послать задание.",
		risks: ["JetDirect (9100) без аутентификации."],
		risk: "medium"
	}),
	node(workshopNet, {
		id: "w-cam",
		ip: "192.168.1.50",
		mac: "44:19:B6:21:AB:09",
		hostname: "cam-dvor",
		name: "Камера двор",
		vendor: "Hikvision",
		model: "DS-2CD1023",
		kind: "camera",
		os: "Embedded Linux",
		status: "online",
		latencyMs: 5,
		uptime: "120 д",
		ports: [
			tcp(80, "HTTP", "Hikvision-Webs"),
			tcp(554, "RTSP", "Hikvision"),
			tcp(8e3, "SDK / HTTP", "Hikvision SDK")
		],
		lease: "статический",
		link: "ethernet",
		tx: "86 ГБ",
		rx: "2,1 ГБ",
		serial: "DS2CD1023A21AB",
		firmware: "V5.7.2",
		firstSeen: "18 авг 2026",
		notes: "Уличная камера. RTSP отвечает без запроса пароля — поток смотрит любой в сегменте.",
		risks: ["RTSP (554) — поток камеры часто без пароля.", "Веб-панель на заводской учётке admin."],
		risk: "high"
	}),
	node(workshopNet, {
		id: "w-boiler",
		ip: "192.168.1.60",
		mac: "24:6F:28:9A:33:01",
		hostname: "kotel-esp32",
		name: "Контроллер котла",
		vendor: "Espressif",
		model: "ESP32, самосбор",
		kind: "iot",
		os: "ESP-IDF",
		status: "online",
		latencyMs: 9,
		uptime: "7 д",
		ports: [tcp(80, "HTTP", "esp-httpd")],
		lease: "до 16:10",
		link: "wifi",
		ssid: "Master",
		band: "2,4 ГГц",
		channel: 6,
		rssi: -63,
		tx: "40 МБ",
		rx: "12 МБ",
		serial: "плата без серийника",
		firmware: "самосбор 0.9",
		firstSeen: "28 окт 2026",
		notes: "Модуль на котле: температура и реле. Веб-панель без пароля, запасная точка доступа ESP.",
		risks: ["HTTP-панель без пароля. Из сети можно менять уставку."],
		risk: "high"
	}),
	node(workshopNet, {
		id: "w-wash",
		ip: "192.168.1.61",
		mac: "64:09:80:2C:77:14",
		hostname: "viomi-washer",
		name: "Стиральная Viomi",
		vendor: "Xiaomi Communications",
		model: "Viomi",
		kind: "iot",
		os: "MIoT",
		status: "online",
		latencyMs: 14,
		uptime: "4 д",
		ports: [udp(54321, "miIO", "Xiaomi miIO")],
		lease: "до 06:00",
		link: "wifi",
		ssid: "Master",
		band: "2,4 ГГц",
		channel: 6,
		rssi: -68,
		tx: "30 МБ",
		rx: "80 МБ",
		serial: "не снят",
		firmware: "облачная",
		firstSeen: "9 ноя 2026",
		notes: "Локально только обнаружение miIO. Управление идёт через облако, не через открытый HTTP.",
		risks: [],
		risk: "low"
	}),
	node(workshopNet, {
		id: "w-unk",
		ip: "192.168.1.77",
		mac: "00:E0:4C:19:55:02",
		hostname: "host-77",
		name: "Неизвестный Realtek",
		vendor: "Realtek Semiconductor",
		model: "не опознан",
		kind: "unknown",
		os: "неизвестно",
		status: "online",
		latencyMs: 18,
		uptime: "неизвестно",
		ports: [tcp(23, "Telnet", "busybox"), tcp(80, "HTTP", "httpd")],
		lease: "до 13:05",
		link: "wifi",
		ssid: "Master",
		band: "2,4 ГГц",
		channel: 6,
		rssi: -72,
		tx: "12 МБ",
		rx: "40 МБ",
		serial: "нет",
		firmware: "баннер не отдал",
		firstSeen: "сегодня",
		notes: "Новый узел. Realtek + Telnet — частая картина старой камеры, DVR или чужого роутера в режиме клиента.",
		risks: ["Telnet (23) — логин и пароль идут открытым текстом.", "Имя и модель не совпали ни с одним известным DHCP-профилем."],
		risk: "high"
	})
];
var flatDevices = [
	node(flatNet, {
		id: "f-gw",
		ip: "192.168.0.1",
		mac: "48:46:FB:10:22:01",
		hostname: "hg8245",
		name: "Роутер Huawei",
		vendor: "Huawei",
		model: "HG8245",
		kind: "router",
		os: "VRP / GPON",
		status: "online",
		latencyMs: 2,
		uptime: "64 д",
		ports: [
			tcp(80, "HTTP", "Huawei web"),
			tcp(443, "HTTPS", "Huawei web"),
			udp(53, "DNS"),
			udp(67, "DHCP")
		],
		lease: "сам сервер",
		link: "ethernet",
		tx: "30 ГБ",
		rx: "410 ГБ",
		serial: "HWTC10A2201",
		firmware: "V3R017",
		firstSeen: "1 янв 2026",
		notes: "Оптический терминал провайдера. Wi-Fi 2,4 и 5 ГГц с одного корпуса.",
		risks: [],
		risk: "low",
		isGateway: true
	}),
	node(flatNet, {
		id: "f-phone",
		ip: "192.168.0.21",
		mac: "A6:B3:1C:09:44:E2",
		hostname: "iPhone",
		name: "iPhone",
		vendor: "локальный MAC",
		model: "iPhone",
		kind: "phone",
		os: "iOS",
		status: "online",
		latencyMs: 7,
		uptime: "1 д",
		ports: [],
		lease: "до 20:15",
		link: "wifi",
		ssid: "Home-5",
		band: "5 ГГц",
		channel: 44,
		rssi: -49,
		tx: "1,4 ГБ",
		rx: "6,2 ГБ",
		serial: "скрыт",
		firmware: "iOS",
		firstSeen: "сегодня",
		notes: "Приватный MAC: бит L установлен, OUI не указывает на Apple. Имя в DHCP — iPhone.",
		risks: [],
		risk: "low"
	}),
	node(flatNet, {
		id: "f-tab",
		ip: "192.168.0.24",
		mac: "5C:0A:5B:33:10:90",
		hostname: "Galaxy-Tab",
		name: "Планшет Samsung",
		vendor: "Samsung Electronics",
		model: "Galaxy Tab",
		kind: "phone",
		os: "Android 14",
		status: "offline",
		latencyMs: 0,
		uptime: "был 2 дня назад",
		ports: [],
		lease: "истекла",
		link: "wifi",
		ssid: "Home",
		band: "2,4 ГГц",
		channel: 11,
		rssi: -80,
		tx: "200 МБ",
		rx: "1,1 ГБ",
		serial: "не снят",
		firmware: "One UI 6",
		firstSeen: "14 окт 2026",
		notes: "Не отвечает. Последний сигнал слабый, вероятно унесён или в режиме модема выключен.",
		risks: [],
		risk: "low"
	}),
	node(flatNet, {
		id: "f-tv",
		ip: "192.168.0.30",
		mac: "8C:71:F8:90:12:55",
		hostname: "samsung-tv",
		name: "Телевизор Samsung",
		vendor: "Samsung Electronics",
		model: "Tizen TV",
		kind: "tv",
		os: "Tizen",
		status: "idle",
		latencyMs: 9,
		uptime: "6 д",
		ports: [
			tcp(8001, "WS", "Tizen"),
			tcp(8002, "WSS", "Tizen"),
			udp(1900, "SSDP")
		],
		lease: "до 23:40",
		link: "wifi",
		ssid: "Home-5",
		band: "5 ГГц",
		channel: 44,
		rssi: -58,
		tx: "300 МБ",
		rx: "40 ГБ",
		serial: "не снят",
		firmware: "Tizen 8",
		firstSeen: "3 мар 2026",
		notes: "Порты 8001/8002 — управление Smart TV. Выключите, если пультом с телефона не пользуетесь.",
		risks: ["Порты управления Tizen открыты в квартирной сети."],
		risk: "medium"
	}),
	node(flatNet, {
		id: "f-sp",
		ip: "192.168.0.33",
		mac: "28:6C:07:44:08:19",
		hostname: "xiaomi-speaker",
		name: "Колонка",
		vendor: "Xiaomi Communications",
		model: "умная колонка",
		kind: "iot",
		os: "MIoT",
		status: "online",
		latencyMs: 12,
		uptime: "30 д",
		ports: [udp(54321, "miIO")],
		lease: "до 08:00",
		link: "wifi",
		ssid: "Home",
		band: "2,4 ГГц",
		channel: 1,
		rssi: -52,
		tx: "500 МБ",
		rx: "3,3 ГБ",
		serial: "не снят",
		firmware: "облачная",
		firstSeen: "11 июн 2026",
		notes: "Голос и музыка через облако. Локально только протокол обнаружения.",
		risks: [],
		risk: "low"
	}),
	node(flatNet, {
		id: "f-pr",
		ip: "192.168.0.40",
		mac: "00:1E:8F:55:01:2C",
		hostname: "Canon-MF",
		name: "Принтер Canon",
		vendor: "Canon",
		model: "MF440 Series",
		kind: "printer",
		os: "Canon MF",
		status: "online",
		latencyMs: 5,
		uptime: "11 д",
		ports: [
			tcp(80, "HTTP", "Canon"),
			tcp(443, "HTTPS", "Canon"),
			tcp(515, "LPD"),
			tcp(631, "IPP"),
			tcp(9100, "JetDirect")
		],
		lease: "статический",
		link: "wifi",
		ssid: "Home",
		band: "2,4 ГГц",
		channel: 1,
		rssi: -66,
		tx: "40 МБ",
		rx: "700 МБ",
		serial: "MF440-55012C",
		firmware: "12.05",
		firstSeen: "2 апр 2026",
		notes: "Сигнал на грани. Если задания зависают, лучше кабель или розетка ближе к роутеру.",
		risks: ["JetDirect (9100) без аутентификации."],
		risk: "medium"
	}),
	node(flatNet, {
		id: "f-cam",
		ip: "192.168.0.50",
		mac: "3C:EF:8C:77:20:01",
		hostname: "door-cam",
		name: "Камера подъезд",
		vendor: "Dahua",
		model: "IPC-A",
		kind: "camera",
		os: "Embedded Linux",
		status: "online",
		latencyMs: 6,
		uptime: "40 д",
		ports: [
			tcp(80, "HTTP", "Dahua"),
			tcp(554, "RTSP"),
			tcp(37777, "Dahua", "Dahua SDK")
		],
		lease: "статический",
		link: "wifi",
		ssid: "Home",
		band: "2,4 ГГц",
		channel: 1,
		rssi: -71,
		tx: "55 ГБ",
		rx: "1,2 ГБ",
		serial: "DH772001",
		firmware: "2.800.15",
		firstSeen: "19 июл 2026",
		notes: "Слабый сигнал через дверь. RTSP и порт 37777 открыты.",
		risks: ["RTSP (554) — поток камеры часто без пароля.", "Порт SDK Dahua (37777) доступен в LAN."],
		risk: "high"
	}),
	node(flatNet, {
		id: "f-lap",
		ip: "192.168.0.15",
		mac: "04:D4:C4:19:88:03",
		hostname: "asus-laptop",
		name: "Ноутбук ASUS",
		vendor: "ASUSTek",
		model: "VivoBook",
		kind: "laptop",
		os: "Windows 11",
		status: "online",
		latencyMs: 4,
		uptime: "5 ч",
		ports: [udp(5353, "mDNS")],
		lease: "до 19:00",
		link: "wifi",
		ssid: "Home-5",
		band: "5 ГГц",
		channel: 44,
		rssi: -51,
		tx: "2,2 ГБ",
		rx: "9 ГБ",
		serial: "не снят",
		firmware: "Windows 11",
		firstSeen: "8 фев 2026",
		notes: "Обычный клиент. Общих папок и удалённого стола нет.",
		risks: [],
		risk: "low"
	})
];
var officeDevices = [
	node(officeNet, {
		id: "o-gw",
		ip: "10.0.8.1",
		mac: "00:0C:42:71:10:01",
		hostname: "mikrotik-gw",
		name: "MikroTik",
		vendor: "MikroTik",
		model: "hAP ax3",
		kind: "router",
		os: "RouterOS 7.16",
		status: "online",
		latencyMs: 1,
		uptime: "23 д",
		ports: [
			tcp(22, "SSH"),
			tcp(80, "HTTP", "WebFig"),
			tcp(443, "HTTPS", "WebFig"),
			tcp(8291, "Winbox"),
			udp(53, "DNS"),
			udp(67, "DHCP")
		],
		lease: "сам сервер",
		link: "ethernet",
		tx: "80 ГБ",
		rx: "240 ГБ",
		serial: "HAPAX3711001",
		firmware: "7.16.1",
		firstSeen: "5 мая 2026",
		notes: "Шлюз офиса. Winbox слушает LAN — закройте его снаружи и оставьте доступ с управляющей машины.",
		risks: ["Winbox (8291) открыт. Ограничьте доступ списком адресов."],
		risk: "medium",
		isGateway: true
	}),
	node(officeNet, {
		id: "o-ap",
		ip: "10.0.8.2",
		mac: "24:5A:4C:66:02:18",
		hostname: "unifi-ap",
		name: "Точка UniFi",
		vendor: "Ubiquiti",
		model: "U6+",
		kind: "ap",
		os: "UniFi OS",
		status: "online",
		latencyMs: 2,
		uptime: "23 д",
		ports: [
			tcp(22, "SSH"),
			tcp(443, "HTTPS", "UniFi"),
			tcp(8080, "HTTP-alt", "inform")
		],
		lease: "статический",
		link: "ethernet",
		tx: "40 ГБ",
		rx: "110 ГБ",
		serial: "U6P660218",
		firmware: "6.6.77",
		firstSeen: "5 мая 2026",
		notes: "Единственная точка в зале. Питание по PoE с роутера.",
		risks: [],
		risk: "low"
	}),
	node(officeNet, {
		id: "o-pc1",
		ip: "10.0.8.11",
		mac: "8C:8D:28:10:00:11",
		hostname: "pc-reception",
		name: "Ресепшн",
		vendor: "Intel",
		model: "десктоп",
		kind: "desktop",
		os: "Windows 11",
		status: "online",
		latencyMs: 3,
		uptime: "8 ч",
		ports: [tcp(445, "SMB"), tcp(5357, "WSD")],
		lease: "до 18:30",
		link: "ethernet",
		tx: "1,8 ГБ",
		rx: "5 ГБ",
		serial: "не снят",
		firmware: "Windows 11",
		firstSeen: "6 мая 2026",
		notes: "Общая папка «Сканы». Гостевой Wi-Fi в другой VLAN и сюда не ходит.",
		risks: ["SMB (445) — общий доступ к дискам внутри LAN."],
		risk: "medium"
	}),
	node(officeNet, {
		id: "o-pc2",
		ip: "10.0.8.12",
		mac: "3C:F8:62:20:00:12",
		hostname: "pc-buh",
		name: "Бухгалтерия",
		vendor: "Intel",
		model: "десктоп",
		kind: "desktop",
		os: "Windows 10",
		status: "online",
		latencyMs: 3,
		uptime: "3 д",
		ports: [tcp(445, "SMB"), tcp(3389, "RDP")],
		lease: "до 18:30",
		link: "ethernet",
		tx: "900 МБ",
		rx: "3,1 ГБ",
		serial: "не снят",
		firmware: "19045",
		firstSeen: "6 мая 2026",
		notes: "RDP включён для удалённой сдачи отчётности. С интернета порт закрыт, внутри VLAN открыт.",
		risks: ["RDP (3389) слушает сеть. Лучше доступ через VPN, не напрямую."],
		risk: "medium"
	}),
	node(officeNet, {
		id: "o-print",
		ip: "10.0.8.20",
		mac: "3C:D9:2B:44:90:20",
		hostname: "hp-mfp",
		name: "МФУ HP",
		vendor: "HP",
		model: "LaserJet MFP",
		kind: "printer",
		os: "FutureSmart",
		status: "online",
		latencyMs: 4,
		uptime: "15 д",
		ports: [
			tcp(80, "HTTP"),
			tcp(443, "HTTPS"),
			tcp(515, "LPD"),
			tcp(631, "IPP"),
			tcp(9100, "JetDirect")
		],
		lease: "статический",
		link: "ethernet",
		tx: "200 МБ",
		rx: "4 ГБ",
		serial: "HP449020",
		firmware: "2024.09",
		firstSeen: "6 мая 2026",
		notes: "Скан на папку ресепшена и печать по IPP.",
		risks: ["JetDirect (9100) без аутентификации."],
		risk: "medium"
	}),
	node(officeNet, {
		id: "o-phone",
		ip: "10.0.8.30",
		mac: "80:5E:C0:12:30:01",
		hostname: "yealink-t31",
		name: "IP-телефон",
		vendor: "Yealink",
		model: "T31P",
		kind: "voip",
		os: "Yealink",
		status: "online",
		latencyMs: 3,
		uptime: "23 д",
		ports: [tcp(80, "HTTP", "Yealink"), udp(5060, "SIP", "Yealink")],
		lease: "статический",
		link: "ethernet",
		tx: "1,5 ГБ",
		rx: "1,6 ГБ",
		serial: "YL123001",
		firmware: "124.86.0",
		firstSeen: "6 мая 2026",
		notes: "SIP на местную АТС 10.0.8.31 не вынесен в эту карточку. Веб пароля с завода лучше сменить.",
		risks: ["Веб-интерфейс телефона часто остаётся с паролем admin."],
		risk: "medium"
	}),
	node(officeNet, {
		id: "o-nvr",
		ip: "10.0.8.40",
		mac: "44:19:B6:90:40:08",
		hostname: "hik-nvr",
		name: "Видеорегистратор",
		vendor: "Hikvision",
		model: "NVR 8ch",
		kind: "camera",
		os: "Embedded Linux",
		status: "online",
		latencyMs: 4,
		uptime: "90 д",
		ports: [
			tcp(80, "HTTP"),
			tcp(443, "HTTPS"),
			tcp(554, "RTSP"),
			tcp(8e3, "SDK / HTTP")
		],
		lease: "статический",
		link: "ethernet",
		tx: "20 ГБ",
		rx: "400 ГБ",
		serial: "NVR904008",
		firmware: "4.30.20",
		firstSeen: "6 мая 2026",
		notes: "Пишет четыре камеры. Наружу проброс портов не сделан — это правильно.",
		risks: ["RTSP (554) — поток камеры часто без пароля."],
		risk: "medium"
	}),
	node(officeNet, {
		id: "o-nas",
		ip: "10.0.8.10",
		mac: "00:11:32:40:10:99",
		hostname: "office-nas",
		name: "NAS офиса",
		vendor: "Synology",
		model: "DS224+",
		kind: "nas",
		os: "DSM 7.2",
		status: "online",
		latencyMs: 2,
		uptime: "90 д",
		ports: [
			tcp(443, "HTTPS"),
			tcp(445, "SMB"),
			tcp(5001, "HTTPS-alt", "DSM")
		],
		lease: "статический",
		link: "ethernet",
		tx: "30 ГБ",
		rx: "50 ГБ",
		serial: "DS224401099",
		firmware: "7.2.2",
		firstSeen: "6 мая 2026",
		notes: "Общие папки бухгалтерии. Гостевая сеть изолирована файрволом.",
		risks: ["SMB (445) — общий доступ к дискам внутри LAN."],
		risk: "medium"
	}),
	node(officeNet, {
		id: "o-guest",
		ip: "10.0.8.77",
		mac: "B8:27:EB:09:77:01",
		hostname: "pi-kiosk",
		name: "Киоск Raspberry",
		vendor: "Raspberry Pi",
		model: "Pi 4",
		kind: "iot",
		os: "Raspberry Pi OS",
		status: "idle",
		latencyMs: 5,
		uptime: "12 д",
		ports: [tcp(22, "SSH", "OpenSSH"), tcp(80, "HTTP", "nginx")],
		lease: "статический",
		link: "ethernet",
		tx: "2 ГБ",
		rx: "6 ГБ",
		serial: "не снят",
		firmware: "bookworm",
		firstSeen: "1 сен 2026",
		notes: "Экран в прихожей. SSH по ключу, парольный вход выключен.",
		risks: [],
		risk: "low"
	})
];
var SEGMENTS = [
	{
		id: "workshop",
		title: "Мастерская",
		place: "Частный сервис, одна подсеть",
		cidr: workshopNet.subnet,
		gateway: workshopNet.gateway,
		vlanName: "LAN",
		devices: workshopDevices
	},
	{
		id: "flat",
		title: "Квартира",
		place: "Домашний роутер провайдера",
		cidr: flatNet.subnet,
		gateway: flatNet.gateway,
		vlanName: "LAN",
		devices: flatDevices
	},
	{
		id: "office",
		title: "Офис",
		place: "Небольшой офис, свой шлюз",
		cidr: officeNet.subnet,
		gateway: officeNet.gateway,
		vlanName: "VLAN 8",
		devices: officeDevices
	}
];
var CUSTOM_META = {
	id: "custom",
	title: "Свой обход",
	place: "Узлы, которые вы внесли сами",
	cidr: "вручную",
	gateway: "—",
	vlanName: "поле"
};
var FILTERS = [
	{
		id: "all",
		label: "Все"
	},
	{
		id: "net",
		label: "Сеть"
	},
	{
		id: "camera",
		label: "Камеры"
	},
	{
		id: "print",
		label: "Печать"
	},
	{
		id: "iot",
		label: "IoT"
	},
	{
		id: "clients",
		label: "Клиенты"
	},
	{
		id: "risk",
		label: "Риск"
	}
];
var SEG_KEY = "lanscan-segment";
var CUSTOM_KEY = "lanscan-custom-v1";
function isStoredDevice(value) {
	if (!value || typeof value !== "object") return false;
	const device = value;
	return typeof device.id === "string" && typeof device.ip === "string" && typeof device.name === "string" && Array.isArray(device.ports);
}
function loadCustom() {
	try {
		const raw = localStorage.getItem(CUSTOM_KEY);
		if (!raw) return [];
		const data = JSON.parse(raw);
		if (!Array.isArray(data)) return [];
		return data.filter(isStoredDevice);
	} catch {
		return [];
	}
}
function matchFilter(device, filter) {
	if (filter === "all") return true;
	if (filter === "net") return device.kind === "router" || device.kind === "ap";
	if (filter === "camera") return device.kind === "camera";
	if (filter === "print") return device.kind === "printer";
	if (filter === "iot") return device.kind === "iot";
	if (filter === "risk") return device.risk !== "low";
	return device.kind === "phone" || device.kind === "laptop" || device.kind === "desktop" || device.kind === "tv" || device.kind === "nas" || device.kind === "voip";
}
function matchQuery(device, query) {
	const needle = query.trim().toLowerCase();
	if (!needle) return true;
	return [
		device.ip,
		device.mac,
		device.hostname,
		device.name,
		device.vendor,
		device.model,
		device.os,
		...device.ports.map((port) => String(port.port)),
		...device.ports.map((port) => port.service)
	].join(" ").toLowerCase().includes(needle);
}
function segmentById(id, custom) {
	if (id === "custom") return {
		...CUSTOM_META,
		devices: custom
	};
	return SEGMENTS.find((segment) => segment.id === id) ?? SEGMENTS[0];
}
function ScannerApp() {
	const [segmentId, setSegmentId] = (0, import_react.useState)(SEGMENTS[0].id);
	const [custom, setCustom] = (0, import_react.useState)([]);
	const [storeReady, setStoreReady] = (0, import_react.useState)(false);
	const [probe, setProbe] = (0, import_react.useState)(null);
	const [view, setView] = (0, import_react.useState)("devices");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [phase, setPhase] = (0, import_react.useState)("ready");
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(SEGMENTS[0].devices.length);
	const [pass, setPass] = (0, import_react.useState)(0);
	const [scannedAt, setScannedAt] = (0, import_react.useState)(null);
	const [formError, setFormError] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)({
		name: "",
		ip: "",
		mac: "",
		kind: "unknown",
		ports: "",
		link: "ethernet",
		notes: ""
	});
	const segment = segmentById(segmentId, custom);
	const devices = segment.devices;
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem(SEG_KEY);
		const stored = loadCustom();
		setCustom(stored);
		if (saved === "custom" || SEGMENTS.some((item) => item.id === saved)) {
			const id = saved ?? SEGMENTS[0].id;
			setSegmentId(id);
			const next = segmentById(id, stored);
			setVisibleCount(next.devices.length);
			if (window.matchMedia("(min-width: 768px)").matches) setSelectedId(next.devices[0]?.id ?? null);
		} else if (window.matchMedia("(min-width: 768px)").matches) setSelectedId(SEGMENTS[0].devices[0]?.id ?? null);
		setStoreReady(true);
		let live = true;
		probeSession().then((result) => {
			if (live) setProbe(result);
		});
		return () => {
			live = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!storeReady) return;
		localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom));
	}, [custom, storeReady]);
	(0, import_react.useEffect)(() => {
		if (phase !== "scanning") return;
		if (devices.length === 0) {
			setPhase("ready");
			setScannedAt((/* @__PURE__ */ new Date()).toISOString());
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
				setScannedAt((/* @__PURE__ */ new Date()).toISOString());
			}
		}, 280);
		return () => window.clearInterval(timer);
	}, [
		phase,
		segmentId,
		devices.length
	]);
	const revealed = devices.slice(0, phase === "scanning" ? visibleCount : devices.length);
	const filtered = revealed.filter((device) => matchFilter(device, filter) && matchQuery(device, query));
	const selected = devices.find((device) => device.id === selectedId) ?? null;
	const log = (0, import_react.useMemo)(() => buildLog(segment, devices), [segment, devices]);
	const shownLog = phase === "scanning" ? log.slice(0, Math.max(1, Math.round(visibleCount / Math.max(devices.length, 1) * log.length))) : log;
	const online = revealed.filter((device) => device.status !== "offline").length;
	const risky = revealed.filter((device) => device.risk !== "low").length;
	function chooseSegment(id) {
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
	function openDevice(id) {
		setSelectedId(id);
		setView("devices");
		if (window.matchMedia("(max-width: 767px)").matches) window.scrollTo({ top: 0 });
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
			notes: draft.notes
		});
		const next = [device, ...custom.filter((item) => item.ip !== device.ip)];
		setCustom(next);
		setSegmentId("custom");
		setVisibleCount(next.length);
		setSelectedId(device.id);
		setFormError("");
		setDraft({
			name: "",
			ip: "",
			mac: "",
			kind: "unknown",
			ports: "",
			link: "ethernet",
			notes: ""
		});
		localStorage.setItem(SEG_KEY, "custom");
	}
	function removeDevice(id) {
		const next = custom.filter((device) => device.id !== id);
		setCustom(next);
		setSelectedId(null);
		setVisibleCount(next.length);
	}
	const progress = devices.length === 0 ? 0 : Math.round(visibleCount / devices.length * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh min-w-0 flex-col overflow-hidden bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex shrink-0 items-center gap-3 border-b border-line bg-surface px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("text-primary", phase === "scanning" && "radar-spin"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radar, {
							className: "size-6",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-semibold leading-tight",
							children: "ЛанСкан"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted",
							children: "Сетевое окружение"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: startScan,
						disabled: phase === "scanning",
						className: "h-11 rounded-lg bg-primary px-4 text-sm font-medium text-primary-ink disabled:opacity-60",
						children: phase === "scanning" ? "Обход…" : "Сканировать"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionCard, { probe }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex shrink-0 gap-1 border-b border-line bg-surface px-3 py-2",
				role: "tablist",
				children: [
					["devices", "Устройства"],
					["map", "Карта"],
					["log", "Журнал"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": view === id,
					onClick: () => setView(id),
					className: cn("h-11 flex-1 rounded-lg text-sm", view === id ? "bg-primary text-primary-ink" : "text-ink"),
					children: label
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex max-w-full shrink-0 flex-wrap gap-2 border-b border-line bg-bg px-4 py-2",
				children: [...SEGMENTS.map((item) => ({
					id: item.id,
					title: item.title
				})), {
					id: "custom",
					title: "Свой обход"
				}].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => chooseSegment(item.id),
					className: cn("h-11 shrink-0 rounded-full px-4 text-sm", segmentId === item.id ? "bg-ink text-primary-ink" : "bg-surface-2 text-ink"),
					children: item.title
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-hidden",
				children: [
					view === "map" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full overflow-y-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Topology, {
							devices: revealed,
							selectedId,
							onSelect: openDevice
						})
					}) : null,
					view === "log" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-full overflow-y-auto p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-3 flex items-center justify-between gap-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: scannedAt ? `Проход ${formatWhen(scannedAt)}` : "Журнал образца. Нажмите «Сканировать», чтобы прогнать его заново."
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: exportReport,
								className: "mb-4 inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "size-4",
									"aria-hidden": "true"
								}), "Скачать отчёт"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "rounded-lg border border-line bg-surface p-3 font-mono text-xs leading-5",
								children: shownLog.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "border-b border-line py-1 break-all last:border-b-0",
									children: line
								}, `${index}-${line}`))
							})
						]
					}) : null,
					view === "devices" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex h-full flex-col md:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("min-h-0 flex-1 overflow-y-auto md:w-80 md:flex-none", selected && "max-md:hidden"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-3 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted",
										children: [
											segment.place,
											". ",
											segment.cidr,
											", шлюз ",
											segment.gateway,
											". Образцы — не ARP вашей LAN."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm tabular-nums text-ink",
										"aria-live": "polite",
										children: [
											online,
											" в сети из ",
											revealed.length,
											devices.length !== revealed.length ? ` / ${devices.length}` : "",
											" · ",
											risky,
											" с замечаниями"
										]
									}),
									phase === "scanning" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-1 overflow-hidden rounded-full bg-surface-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-primary",
											style: { width: `${progress}%` }
										})
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "relative block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
											className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: query,
											onChange: (event) => setQuery(event.target.value),
											placeholder: "IP, MAC, имя, порт",
											className: "h-11 w-full rounded-lg border border-line bg-surface pr-3 pl-10 text-base"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-2",
										children: FILTERS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setFilter(item.id),
											className: cn("h-11 shrink-0 rounded-full px-3 text-sm", filter === item.id ? "bg-primary text-primary-ink" : "bg-surface text-ink"),
											children: item.label
										}, item.id))
									}),
									segmentId === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										className: "flex flex-col gap-2 rounded-lg border border-line bg-surface p-3",
										onSubmit: (event) => {
											event.preventDefault();
											addDevice();
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm font-medium",
												children: "Новый узел"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "node-name",
												value: draft.name,
												onChange: (event) => setDraft({
													...draft,
													name: event.target.value
												}),
												placeholder: "Имя",
												className: "h-11 rounded-lg border border-line bg-bg px-3 text-base"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "node-ip",
												value: draft.ip,
												onChange: (event) => setDraft({
													...draft,
													ip: event.target.value
												}),
												placeholder: "192.168.1.40",
												inputMode: "decimal",
												autoComplete: "off",
												className: "h-11 rounded-lg border border-line bg-bg px-3 font-mono text-base"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "node-mac",
												value: draft.mac,
												onChange: (event) => setDraft({
													...draft,
													mac: event.target.value
												}),
												placeholder: "MAC",
												autoComplete: "off",
												spellCheck: false,
												className: "h-11 rounded-lg border border-line bg-bg px-3 font-mono text-base"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-2 gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
													value: draft.kind,
													onChange: (event) => setDraft({
														...draft,
														kind: event.target.value
													}),
													className: "h-11 rounded-lg border border-line bg-bg px-2 text-base",
													children: KIND_OPTIONS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: kind,
														children: kindOptionLabel(kind)
													}, kind))
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: draft.link,
													onChange: (event) => setDraft({
														...draft,
														link: event.target.value
													}),
													className: "h-11 rounded-lg border border-line bg-bg px-2 text-base",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "ethernet",
														children: "Кабель"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
														value: "wifi",
														children: "Wi-Fi"
													})]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: draft.ports,
												onChange: (event) => setDraft({
													...draft,
													ports: event.target.value
												}),
												placeholder: "Порты: 80, 554, 22",
												className: "h-11 rounded-lg border border-line bg-bg px-3 text-base"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: draft.notes,
												onChange: (event) => setDraft({
													...draft,
													notes: event.target.value
												}),
												placeholder: "Заметка",
												className: "h-11 rounded-lg border border-line bg-bg px-3 text-base"
											}),
											formError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-danger",
												children: formError
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												className: "h-11 rounded-lg bg-primary text-sm font-medium text-primary-ink",
												children: "Добавить"
											})
										]
									}) : null,
									filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "py-6 text-sm text-muted",
										children: segmentId === "custom" && devices.length === 0 ? "Пока пусто. Возьмите IP и MAC из списка DHCP на роутере." : "Ничего не совпало с фильтром."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "flex flex-col gap-2",
										children: filtered.map((device) => {
											const latency = device.origin === "manual" && device.latencyMs === 0 ? null : latencyOf(device, pass);
											const active = device.id === selectedId;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
												className: phase === "scanning" ? "rise-in" : void 0,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openDevice(device.id),
													className: cn("flex w-full gap-3 rounded-lg border bg-surface p-3 text-left", active ? "border-primary" : "border-line"),
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindIcon, { kind: device.kind })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "min-w-0 flex-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "flex items-baseline justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "truncate text-sm font-medium",
																	children: device.name
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: cn("shrink-0 text-xs", device.risk === "high" && "text-danger", device.risk === "medium" && "text-warn", device.risk === "low" && "text-ok"),
																	children: riskLabel(device.risk)
																})]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "mt-1 block truncate font-mono text-xs tabular-nums text-muted",
																children: [
																	device.ip,
																	device.isGateway ? " · шлюз" : "",
																	" · ",
																	device.vendor
																]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "mt-1 block text-xs text-muted",
																children: [
																	statusLabel(device.status),
																	latency !== null ? ` · ${latency} мс` : "",
																	` · ${portsLabel(device.ports.length)}`,
																	device.link === "wifi" && device.rssi !== void 0 ? ` · ${device.rssi} дБм` : ""
																]
															})
														]
													})]
												})
											}, device.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: exportReport,
										className: "inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
											className: "size-4",
											"aria-hidden": "true"
										}), "Скачать отчёт"]
									})
								]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: cn("min-h-0 flex-1 overflow-y-auto border-line md:border-l", !selected && "max-md:hidden"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeviceDetail, {
								device: selected,
								pass,
								onBack: () => setSelectedId(null),
								onDelete: selected?.origin === "manual" ? () => removeDevice(selected.id) : void 0
							})
						})]
					}) : null
				]
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScannerApp, {});
}
//#endregion
export { Home as component };
