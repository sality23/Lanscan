import type { MacReport } from "./types";

/** Popular OUIs a bench sees. Not the full IEEE registry. */
const OUI: Record<string, string> = {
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
  "525400": "QEMU / KVM",
};

export function normalizeMac(input: string): string | null {
  const hex = input.replace(/[^0-9a-fA-F]/g, "").toUpperCase();
  if (hex.length !== 12) return null;
  const pairs = hex.match(/.{2}/g);
  if (!pairs) return null;
  return pairs.join(":");
}

export function lookupVendor(mac: string): string | null {
  const hex = mac.replace(/[^0-9a-fA-F]/g, "").toUpperCase();
  if (hex.length < 6) return null;
  return OUI[hex.slice(0, 6)] ?? null;
}

export function analyzeMac(input: string): MacReport | null {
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
    multicast: (first & 1) === 1,
  };
}
