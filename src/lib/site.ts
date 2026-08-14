export const site = {
  name: "Horizon Electrical Global Ltd.",
  shortName: "Horizon",
  tagline: "Powering Your World.",
  phone: "+234 816 531 9849",
  phoneHref: "tel:+2348165319849",
  location: "FCT Abuja, Nigeria",
  city: "Abuja",
  region: "FCT",
  country: "NG",
  website: "www.horizonelectricalglobal.com",
  websiteHref: "https://www.horizonelectricalglobal.com",
  instagram: "@horizonelectrical",
  instagramHref: "https://www.instagram.com/horizonelectrical",
  sectors: ["Residential", "Commercial", "Industrial"] as const,
  description:
    "Certified electrical and IT services in FCT Abuja, Nigeria — wiring, solar panels, inverters, CCTV, Wi-Fi, access control, and fault finding for residential, commercial, and industrial clients.",
  keywords: [
    "electrician Abuja",
    "electrical contractor FCT",
    "solar panel installation Nigeria",
    "inverter installation Abuja",
    "CCTV installation Abuja",
    "Wi-Fi mesh installation",
    "access control systems Nigeria",
    "DB board upgrade Abuja",
    "fault finding electrician",
    "Horizon Electrical Global",
  ],
};

export function pageUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, site.websiteHref).toString();
}

export const services = [
  { n: "01", title: "Electrical Wiring", copy: "Residential & commercial installations" },
  { n: "02", title: "Solar Panel Installation", copy: "On-grid, off-grid & hybrid systems" },
  { n: "03", title: "Inverter & Battery", copy: "Li-ion & lead-acid backup power systems" },
  { n: "04", title: "DB Board Upgrades", copy: "Upgrades, repairs & fault finding" },
  { n: "05", title: "Lighting Installation", copy: "Indoor & outdoor lighting solutions" },
  { n: "06", title: "Surge Protection", copy: "Earthing & surge protection systems" },
  { n: "07", title: "CCTV Installation", copy: "IP, HD & analog camera systems" },
  { n: "08", title: "Remote Viewing Setup", copy: "Phone & PC remote access" },
  { n: "09", title: "Wi-Fi & Mesh Systems", copy: "Access points & mesh networking" },
  { n: "10", title: "Server Rack & Patching", copy: "Installation & structured cabling" },
  { n: "11", title: "Access Control", copy: "Intercom & door access systems" },
  { n: "12", title: "Electric Fencing", copy: "Fencing & automatic gate motors" },
  { n: "13", title: "Alarm Systems", copy: "Installation & monitoring setup" },
  { n: "14", title: "PA & Audio/Visual", copy: "Public address & AV systems" },
  { n: "15", title: "Fault Finding", copy: "Short-circuit detection & repair" },
];

export const serviceCategories = [
  "Electrical",
  "Solar & Inverter",
  "IT & Networking",
  "Security & Access",
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
