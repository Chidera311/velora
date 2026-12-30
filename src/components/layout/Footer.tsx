import Link from "next/link";
import { Instagram, Twitter, Youtube, Linkedin } from "@/components/ui/BrandIcons";

const LINKS = {
  Shop: [
    { label: "All Products", href: "/shop" },
    { label: "Fashion", href: "/shop?category=fashion" },
    { label: "Accessories", href: "/shop?category=accessories" },
    { label: "Technology", href: "/shop?category=technology" },
    { label: "Fragrances", href: "/shop?category=fragrances" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Collections", href: "/collections" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "Help Center", href: "/support" },
    { label: "Shipping", href: "/support/shipping" },
    { label: "Returns", href: "/support/returns" },
    { label: "Track Order", href: "/track" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "Terms of Service", href: "/legal/terms" },
    { label: "Refund Policy", href: "/legal/refund" },
  ],
};

const SOCIALS = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-velora-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              VELORA
            </Link>
            <p className="mt-4 max-w-xs text-sm text-zinc-400">
              Dream Bigger. Shop Bolder. Futuristic luxury for those who refuse
              to blend in.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="text-zinc-500 transition-colors hover:text-velora-purple"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {Object.entries(LINKS).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-velora-purple"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} VELORA. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <span>Secure payments via</span>
            <span className="rounded bg-white/5 px-2 py-1 font-medium text-zinc-300">
              Paystack
            </span>
            <span className="rounded bg-white/5 px-2 py-1 font-medium text-zinc-300">
              Flutterwave
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}