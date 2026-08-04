import Link from "next/link";
import { gite } from "@/lib/gite-data";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const links = [
  { href: "/gite", label: "Le gîte" },
  { href: "/localisation", label: "Alentours" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-ink">
      <Container className="relative flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-lg italic text-paper">
          {gite.name}
        </Link>

        <nav className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="label-mono text-paper/70 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button href="/contact" variant="inverted" className="hidden md:inline-flex">
          Disponibilités
        </Button>

        <details className="md:hidden">
          <summary className="label-mono cursor-pointer list-none text-paper">Menu</summary>
          <div className="absolute inset-x-0 top-20 flex flex-col gap-1 border-b border-paper/10 bg-ink px-6 py-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="label-mono py-2 text-paper/70 hover:text-gold">
                {link.label}
              </Link>
            ))}
            <Button href="/contact" variant="inverted" className="mt-2 w-fit">
              Disponibilités
            </Button>
          </div>
        </details>
      </Container>
    </header>
  );
}
