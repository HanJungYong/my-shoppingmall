'use client';

import Link from "next/link"

const footerLinks = {
  Shop: ["New Arrivals", "Women", "Men", "Accessories", "Sale"],
  Company: ["About Us", "Careers", "Press", "Sustainability", "Stores"],
  Support: ["Contact", "Shipping", "Returns", "Size Guide", "FAQ"],
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background px-6 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#" className="font-serif text-2xl tracking-widest text-foreground">
              MAISON
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              시대를 초월하는 우아함과 현대적 감각이 만나는 곳.
              MAISON이 제안하는 새로운 스타일을 만나보세요.
            </p>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-xs tracking-[0.15em] text-foreground uppercase">Newsletter</p>
              <form className="mt-3 flex" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-foreground"
                  aria-label="Email address for newsletter"
                />
                <button
                  type="submit"
                  className="border-b border-border pb-2 pl-4 text-xs tracking-[0.15em] text-foreground uppercase transition-colors hover:border-foreground"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs tracking-[0.15em] text-foreground uppercase">{title}</p>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 MAISON. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
