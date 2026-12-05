import Link from "next/link";
import Image from "next/image";

const productLinks = [
  { label: "Soil Health", href: "/products/soil-health" },
  { label: "Plant Health", href: "/products/plant-health" },
  { label: "Plant Fertility", href: "/products/plant-fertility" },
  { label: "Plant Protection", href: "/products/plant-protection" },
  { label: "Explore All", href: "/products" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Vision", href: "/vision" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Associates", href: "/associates" },
  { label: "Agri Finance", href: "/agri-finance" },
];

const contactLinks = [
  { label: "Get in Touch", href: "/contact" },
  { label: "Become a Dealer", href: "/become-a-dealer" },
  { label: "Distribution Partner", href: "/distribution-partner" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "/assets/f0137032-dd19-43f2-bff5-f9c2b84331b8.svg",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "/assets/897a9038-75ce-4ab3-b9b9-9d2a3384b2e7.svg",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: "/assets/5dee86a7-ad37-47b5-a276-2e23dda63c9c.svg",
  },
];

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-bebas text-[#F5B800] text-lg tracking-wide uppercase">
        {title}
      </h4>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-[#E8E0D0] hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#0F2318]">
      {/* Gradient bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#2D6A3F] to-[#F5B800]" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[120px] pt-12 pb-8">
        {/* Top section: Logo + Tagline & Link columns */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Logo and tagline */}
          <div className="flex flex-col gap-4 sm:gap-6 lg:max-w-[340px] shrink-0">
            <Link href="/">
              <Image
                src="/assets/90e0ad16-73fa-47c9-8714-89a85bfaf943.svg"
                alt="Agrarian Logo"
                width={160}
                height={48}
                className="h-11 sm:h-12 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#E8E0D0] max-w-md">
              An integrated agriculture solutions provider committed to Zero Residue Farming — promoting biological and scientific inputs for a safer, healthier world.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-7 sm:gap-8 lg:gap-12 flex-1">
            <FooterLinkColumn title="Products" links={productLinks} />
            <FooterLinkColumn title="Company" links={companyLinks} />
            <FooterLinkColumn title="Contact" links={contactLinks} />
            {/* 4th column kept empty to match 4-col grid layout */}
            <div className="hidden lg:block" />
          </div>
        </div>

        {/* Social icons */}
        <div className="mt-8 sm:mt-10 flex items-center gap-4 sm:gap-5">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-[#E8E0D0]/30 hover:border-[#F5B800] transition-colors"
            >
              <Image
                src={social.icon}
                alt={social.label}
                width={20}
                height={20}
                className="w-5 h-5"
              />
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-8 h-px w-full bg-[#E8E0D0]/20" />

        {/* Bottom row */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8E0D0]/60">
          <p>Agrarian 2025 All Rights Reserved</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
