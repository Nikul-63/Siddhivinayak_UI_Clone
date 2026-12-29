import {
  FaLocationDot,
  FaPhone,
  FaFax,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";

const FOOTER_COLUMNS = [
  {
    title: "USEFUL LINKS",
    links: [
      { label: "Home", href: "#home" },
      { label: "Company", href: "#company" },
      { label: "Division", href: "#division" },
      { label: "Vendor Registration", href: "#registration" },
      { label: "SHE Policy", href: "#she-policy" },
      { label: "Gallery", href: "#gallery" },
      { label: "Career", href: "#career" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "INDUSTRY",
    links: [
      { label: "Company Overview", href: "#about" },
      { label: "Production", href: "#production" },
      { label: "SHE Policy", href: "#she-policy" },
      { label: "Certificate & Awards", href: "#certificates" },
      { label: "Downloads", href: "#downloads" },
      { label: "Life@Siddhi Vinayak", href: "#life" },
    ],
  },
  {
    title: "OUR SOLUTIONS",
    links: [
      { label: "Company Overview", href: "#about" },
      { label: "Production", href: "#production" },
      { label: "SHE Policy", href: "#she-policy" },
      { label: "Certificate & Awards", href: "#certificates" },
      { label: "Downloads", href: "#downloads" },
      { label: "Life@Siddhi Vinayak", href: "#life" },
    ],
  },
  {
    title: "OUR SERVICES",
    links: [
      { label: "Laboratories", href: "#laboratories" },
      { label: "Technical Training", href: "#technical-training" },
      { label: "Decanting & Customizing", href: "#decanting-customizing" },
      { label: "Mixing/Blending & Formulating", href: "#mixing-blending" },
      { label: "Adhesive Competence Center", href: "#adhesive-center" },
    ],
  },
];

const CONTACT_ITEMS = [
  {
    id: 1,
    label: "HEAD OFFICE",
    value:
      "30-32, Sanyam Complex, Near Punitnagar Railway Crossing, Jashodanagar, Vatva Ahmedabad-382445",
    href: null,
    Icon: FaLocationDot,
  },
  {
    id: 2,
    label: "CONTACT NO",
    value: "+91 98245 48916",
    href: "tel:+919824548916",
    Icon: FaPhone,
  },
  {
    id: 3,
    label: "FAX",
    value: "+91 76009 99933",
    href: "tel:+917600999933",
    Icon: FaFax,
  },
  {
    id: 4,
    label: "EMAIL",
    value: "info@siddhivinayakind80.com",
    href: "mailto:info@siddhivinayakind80.com",
    Icon: FaEnvelope,
  },
];

const LEGAL_LINKS = [
  "Imprint",
  "Privacy Policy",
  "Disclaimer",
  "Terms and Conditions",
  "Sitemap",
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#121212] text-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-8 sm:px-8 lg:pt-16">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Columns 1–4: Link Lists */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors hover:text-[#1D6E6A]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 5: Contact Us */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              CONTACT US
            </h3>
            <ul className="mt-5 space-y-5">
              {CONTACT_ITEMS.map(({ id, label, value, href, Icon }) => (
                <li key={id} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#121212]">
                    <Icon className="text-base" />
                  </div>
                  <div className="text-xs leading-relaxed sm:text-[13px]">
                    <p className="font-bold uppercase tracking-wide text-white">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 block text-gray-300 transition-colors hover:text-[#1D6E6A]"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-gray-300">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Legal/Social Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-gray-400 sm:flex-row">
          <p className="text-center sm:text-left">
            2025© Siddhivinayak Enterprise
            {LEGAL_LINKS.map((item) => (
              <span key={item}>
                <span className="mx-2 text-gray-600">|</span>
                <a href="#" className="transition-colors hover:text-white">
                  {item}
                </a>
              </span>
            ))}
          </p>

          <div className="flex items-center gap-4 text-sm text-white">
            <a href="#" aria-label="Facebook" className="transition-opacity hover:opacity-75">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="LinkedIn" className="transition-opacity hover:opacity-75">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="X" className="transition-opacity hover:opacity-75">
              <FaXTwitter />
            </a>
            <a href="#" aria-label="Instagram" className="transition-opacity hover:opacity-75">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}