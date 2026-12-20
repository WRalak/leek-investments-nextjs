export const company = {
  name: "Leek Investments Ltd",
  licence: "EPRA/PET/6935",
  address: ["Mombasa/Malindi Rd", "Mombasa, Kenya · East Africa"],
  email: "leekinvestments@yahoo.com",
  phones: [
    { label: "Office", display: "+254 412 435 681", tel: "+254412435681" },
    { label: "Mobile", display: "+254 722 401 312", tel: "+254722401312" },
    { label: "Mobile", display: "+254 771 687 817", tel: "+254771687817" },
  ],
};

export type Product = { n: string; s: string; d: string; c: string[]; col: string; img: string; alt: string };
export const products: Product[] = [
  { n: "Diesel", s: "Automotive gas oil · AGO", d: "For trucks, buses, tractors, plant and generators — the workhorse fuel of business.", c: ["Bulk", "Drums", "Fleet contracts"], col: "#ffc23d", img: "diesel", alt: "A white fuel tanker truck on a highway" },
  { n: "Super petrol", s: "Premium motor spirit · PMS", d: "Unleaded petrol for cars, motorbikes and small engines, supplied to resellers in volume.", c: ["Bulk", "Resellers"], col: "#fff0a6", img: "petrol", alt: "Close-up of a fuel nozzle in a car's tank" },
  { n: "Kerosene", s: "Illuminating kerosene", d: "For lighting, cooking and light industrial use, in drums and bulk.", c: ["Drums", "Bulk"], col: "#d9e3d6", img: "kerosene", alt: "Steel drums stacked on their sides, seen from the ends" },
  { n: "Lubricants", s: "Engine, gear & hydraulic oils", d: "Oils that protect fleets, plant and machinery between services.", c: ["Packs", "Drums"], col: "#e9a23b", img: "lubricants", alt: "Rows of red, blue and green oil drums" },
  { n: "Export", s: "Regional supply", d: "Petroleum products for buyers beyond Kenya's borders, by arrangement.", c: ["By arrangement"], col: "#6fd0d4", img: "ship", alt: "An orange tanker ship at sea" },
];

export type Sector = { t: string; d: string; bg: string; fg: string; img: string; alt: string; border?: string };
export const sectors: Sector[] = [
  { t: "Resellers & stations", d: "Dependable bulk supply that keeps forecourts stocked.", bg: "#0c3b45", fg: "#efe6d6", img: "pump", alt: "A fuel pump with its nozzle and hoses at a station forecourt" },
  { t: "Transport & logistics", d: "Diesel for trucks, buses and fleets — on schedule, every time.", bg: "#ff5a1f", fg: "#1a0a03", img: "fleet", alt: "Three white tanker trucks parked side by side" },
  { t: "Construction & mining", d: "Fuel and lubricants for plant, machinery and site generators.", bg: "#072a31", fg: "#efe6d6", img: "construction", alt: "An orange excavator working on a construction site" },
  { t: "Agriculture", d: "Keeping tractors, pumps and irrigation running through every season.", bg: "#2f6b1f", fg: "#f0f7e6", img: "farm", alt: "A farmer ploughing a field with a blue tractor" },
  { t: "Industry & power", d: "Supply for factories, boilers and standby power.", bg: "#efe6d6", fg: "#061a1f", img: "tanks", alt: "Tall storage tanks with green railings against a blue sky", border: "1.5px solid #061a1f22" },
  { t: "Export buyers", d: "Petroleum products for regional markets, arranged end to end.", bg: "#0c3b45", fg: "#efe6d6", img: "coast-port", alt: "Cargo ships at a tropical port seen across the bay" },
];

export const pillars: { t: string; d: string; icon: string }[] = [
  { t: "Licensed & compliant", d: "We operate under an EPRA licence for the wholesale and export of petroleum products, and follow Kenya's rules for handling, storing and transporting fuel.", icon: '<path d="M28 6 8 14v14c0 12 9 19 20 22 11-3 20-10 20-22V14z"/><path d="m19 28 6 6 12-13"/>' },
  { t: "Safe storage & handling", d: "Products are stored and transferred with fire prevention, earthing and spill containment in mind — no shortcuts at the tank or the nozzle.", icon: '<path d="M28 6C20 18 14 25 14 33a14 14 0 0028 0c0-8-6-15-14-27z"/><path d="M22 34a6 6 0 006 6"/>' },
  { t: "Roadworthy transport", d: "Tankers carry the right hazard placards and are kept in safe working order, with drivers who know the load they carry.", icon: '<rect x="4" y="16" width="32" height="20" rx="6"/><path d="M36 22h8l8 8v6H36z"/><circle cx="14" cy="42" r="5"/><circle cx="44" cy="42" r="5"/>' },
  { t: "Quality you can trust", d: "Product quality is protected from loading to delivery, so what reaches your tank is exactly what you ordered.", icon: '<circle cx="28" cy="24" r="14"/><path d="m22 24 4 4 8-8M20 36l-4 14 12-6 12 6-4-14"/>' },
  { t: "People & environment", d: "Protective equipment, clear procedures and a ready spill response help keep crews, neighbours and the land safe.", icon: '<path d="M28 50V26"/><path d="M28 34c-10 0-16-7-16-16 10 0 16 7 16 16zM28 28c8 0 14-6 14-14-8 0-14 6-14 14z"/>' },
];

export const strip1: [string, string, boolean?][] = [
  ["trucks", "Tanker and mixer trucks at a depot"],
  ["deck", "Pipelines on the deck of a tanker ship", true],
  ["harbour", "A busy harbour with ships and barges"],
  ["placards", "Hazard placards on a fuel tanker", true],
  ["night-tanker", "A fuel tanker parked at a service station at night"],
];
export const strip2: [string, string, boolean?][] = [
  ["bunker", "A tanker vessel at sea, seen from above"],
  ["station", "A fuel station canopy at night"],
  ["worker", "A worker in a hard hat and safety vest", true],
  ["tanks-sea", "Waterfront storage tanks"],
  ["generator", "A standby diesel generator"],
];

export const marqueeWords = ["Diesel", "Wholesale", "Super petrol", "Bunkering", "Kerosene", "Export", "Lubricants", "East Africa"];
export const preloadImages = ["hero", "tanks-sea", "diesel", "ship", "farm", "construction", "nozzles", "port"];

/* map: [name, lat, lon, label dx, label dy, text-anchor] */
type City = [string, number, number, number, number, "start" | "end"];
export const cities: City[] = [
  ["Nairobi", -1.29, 36.82, 6, -12, "start"],
  ["Kampala", 0.35, 32.58, -8, -10, "end"],
  ["Kigali", -1.95, 30.06, -10, 4, "end"],
  ["Bujumbura", -3.38, 29.36, -10, 16, "end"],
  ["Juba", 4.85, 31.58, -8, -6, "end"],
  ["Goma", -1.68, 29.22, -10, -12, "end"],
  ["Dar es Salaam", -6.79, 39.21, -10, 18, "end"],
];
export const seaLanes: City[] = [
  ["Gulf ports", 25.2, 55.27, 8, 4, "start"],
  ["India", 19.07, 72.88, -8, -10, "end"],
  ["Seychelles", -4.62, 55.45, 8, 4, "start"],
];
export const project = (la: number, lo: number): [number, number] => [20 + ((lo - 26) / (76 - 26)) * 560, 20 + ((28 - la) / (28 + 10)) * 480];
export const MOMBASA = project(-4.04, 39.67);

export const services: { t: string; ic: string; d: string; inc: string[]; img: string }[] = [
  { t: "Bulk wholesale supply", ic: "drum", d: "Diesel, petrol, kerosene and lubricants in bulk for resellers, distributors and large users.", inc: ["Volume pricing", "Drum, tank or truckload", "Regular or one-off orders"], img: "tanks-sea" },
  { t: "Delivery & logistics", ic: "truck", d: "Tanker delivery to your depot, station or site — scheduled around your operation.", inc: ["Placarded tankers", "Scheduled drops", "Collection from depot"], img: "night-tanker" },
  { t: "Marine bunkering", ic: "ship", d: "Marine fuel supplied to vessels calling at the port of Mombasa — at berth or at anchorage.", inc: ["Marine gas oil (MGO)", "At berth or anchorage", "Scheduled around port calls"], img: "bunker" },
  { t: "Export supply", ic: "globe", d: "Supply for regional and international buyers, arranged end to end on international terms.", inc: ["FOB, CIF or DAP", "Export documentation support", "USD invoicing"], img: "harbour" },
  { t: "Contract & fleet supply", ic: "contract", d: "Standing supply agreements that keep fleets and businesses fuelled without re-ordering every time.", inc: ["Agreed volumes & schedules", "Monthly statements", "Dedicated account contact"], img: "trailer" },
  { t: "Site & generator fuelling", ic: "power", d: "Fuel for construction sites, farms, telecom masts and standby generators.", inc: ["On-site deliveries", "Remote & rural sites", "Urgent top-ups"], img: "generator" },
  { t: "Lubricants supply", ic: "oil", d: "Engine, gear and hydraulic oils matched to your fleet and machinery.", inc: ["Packs & drums", "Fleet and plant ranges", "Advice on the right grade"], img: "lubricants" },
];

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#products", label: "Products" },
  { href: "#reach", label: "Global" },
  { href: "#sectors", label: "Sectors" },
  { href: "#safety", label: "Safety" },
  { href: "#contact", label: "Contact" },
];
