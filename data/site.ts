/**
 * Company-wide settings. Edit contact details, certifications and
 * navigation here; every page reads from this file.
 */

export const site = {
  name: "Orbis Mercator",
  legalName: "Orbis Mercator International Import and Export Private Limited",
  tagline: "Indian Harvests, Delivered to the World.",
  description:
    "Indian exporter of fresh fruits, vegetables, spices and rice. Sourced directly from farms, graded with care and packed for global trade.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.orbismercator.com",
  contact: {
    phoneDisplay: "+91 96770 80602",
    phoneHref: "tel:+919677080602",
    whatsappNumber: "919677080602", // country code + number, digits only
    email: "vpimportexportpvtltd@gmail.com",
    address: {
      street: "9/42, Jeeva Nagar, Edapalayam",
      locality: "Ponneri, Tiruvallur",
      region: "Tamil Nadu",
      postalCode: "600052",
      country: "India",
      countryCode: "IN",
    },
    hours: [
      { days: "Monday – Saturday", time: "9:30 AM – 6:30 PM IST" },
      { days: "Sunday", time: "Closed (WhatsApp monitored)" },
    ],
    // [Client to confirm] business hours above.
    mapEmbedSrc:
      "https://www.google.com/maps?q=Jeeva+Nagar,+Edapalayam,+Ponneri,+Tamil+Nadu+600052&output=embed",
  },
  quoteResponseTime: "24 hours",
  // [Client to replace] link to the real PDF once it exists in /public/downloads
  catalogueUrl: "/downloads/orbis-mercator-company-profile.pdf",
  social: {
    linkedin: "", // [Client to add]
    instagram: "", // [Client to add]
  },
  /**
   * While true, unverified items show a small "To confirm" tag so nothing
   * unconfirmed is presented as fact. Set to false only after every
   * placeholder in README > "Placeholders" has been replaced.
   */
  showPlaceholderTags: true,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality & Export Process" },
  { href: "/about", label: "About" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact" },
] as const;

export type CertStatus = "to-confirm" | "verified";

export type Certification = {
  id: string;
  short: string;
  name: string;
  issuer: string;
  description: string;
  number?: string;
  /** Path in /public/images/certificates or /public/downloads */
  file?: string;
  status: CertStatus;
};

/**
 * [Client to confirm] Do not mark anything "verified" until the registration
 * number and a scanned copy are in hand.
 */
export const certifications: Certification[] = [
  {
    id: "apeda",
    short: "APEDA",
    name: "APEDA Registration (RCMC)",
    issuer: "Agricultural & Processed Food Products Export Development Authority",
    description: "Registration-cum-Membership Certificate for exporting scheduled agri products.",
    status: "to-confirm",
  },
  {
    id: "fssai",
    short: "FSSAI",
    name: "FSSAI Licence",
    issuer: "Food Safety and Standards Authority of India",
    description: "Food business licence covering storage, trade and export of food products.",
    status: "to-confirm",
  },
  {
    id: "iec",
    short: "IEC",
    name: "Importer Exporter Code",
    issuer: "Directorate General of Foreign Trade (DGFT)",
    description: "Mandatory 10-digit code for import and export from India.",
    status: "to-confirm",
  },
  {
    id: "gst",
    short: "GST",
    name: "GST Registration",
    issuer: "Goods and Services Tax Network",
    description: "Indian tax registration used on all commercial invoices.",
    status: "to-confirm",
  },
  {
    id: "iso",
    short: "ISO",
    name: "ISO Certification",
    issuer: "[Client to confirm standard and certifying body]",
    description: "Quality or food safety management certification, if held (e.g. ISO 9001 / 22000).",
    status: "to-confirm",
  },
  {
    id: "spices-board",
    short: "Spices Board",
    name: "Spices Board Registration (CRES)",
    issuer: "Spices Board of India",
    description: "Certificate of Registration as Exporter of Spices, required for spice exports.",
    status: "to-confirm",
  },
];
