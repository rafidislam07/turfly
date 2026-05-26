import Link from "next/link";

import { MobileNavigation } from "@/components/mobile-navigation";
import { PageContainer } from "@/components/page-container";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/turfs", label: "Turfs" },
  { href: "/matches", label: "Matches" },
  { href: "/matches/create", label: "Create Match" },
  { href: "/profile", label: "Profile" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur">
      <PageContainer className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-lg font-bold text-accent">
            TM
          </span>
          <div>
            <p className="text-base font-extrabold tracking-tight text-white">TurfMate</p>
            <p className="text-xs text-muted">Local football utility</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-muted transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <MobileNavigation items={navItems} />
        </div>
      </PageContainer>
    </header>
  );
}
