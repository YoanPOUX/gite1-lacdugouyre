import Link from "next/link";
import { gite } from "@/lib/gite-data";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-paper/10 bg-ink text-paper">
      <Container className="grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl italic">{gite.name}</p>
          <p className="mt-3 max-w-xs text-sm text-paper/70">
            {gite.location.streetAddress}, {gite.location.postalCode} {gite.location.city}
          </p>
          <p className="label-mono mt-4 text-gold/80">{gite.location.plusCode}</p>
        </div>

        <div>
          <p className="label-mono text-paper/50">Contact</p>
          <p className="mt-3 text-sm text-paper/85">{gite.contact.phone}</p>
          <p className="text-sm text-paper/85">{gite.contact.email}</p>
        </div>

        <div>
          <p className="label-mono text-paper/50">Aussi présent sur</p>
          <p className="mt-3 text-sm">
            <a href={gite.reputation.booking.url} className="text-paper/85 hover:text-gold">
              Booking.com — {gite.reputation.booking.score}/{gite.reputation.booking.scale}
            </a>
          </p>
          <p className="text-sm">
            <a href={gite.reputation.google.url} className="text-paper/85 hover:text-gold">
              Google — {gite.reputation.google.score}/{gite.reputation.google.scale}
            </a>
          </p>
        </div>
      </Container>

      <div className="border-t border-paper/10 py-6">
        <Container className="flex flex-col gap-2 text-xs text-paper/40 md:flex-row md:items-center md:justify-between">
          <p className="label-mono">
            © {new Date().getFullYear()} {gite.name} — Puygaillard-de-Quercy, Tarn-et-Garonne
          </p>
          <Link href="/mentions-legales" className="label-mono hover:text-gold">
            Mentions légales
          </Link>
        </Container>
      </div>
    </footer>
  );
}
