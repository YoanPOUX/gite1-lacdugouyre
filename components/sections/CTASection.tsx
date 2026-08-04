import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <div className="border border-gold/40 bg-ink px-8 py-16 text-center text-paper">
      <p className="label-mono text-gold">Contact direct</p>
      <h2 className="mt-3 text-3xl md:text-4xl">Envie de venir vous ressourcer au bord du lac ?</h2>
      <p className="mx-auto mt-4 max-w-xl text-paper/75">
        Écrivez-nous directement pour vérifier les disponibilités — sans intermédiaire, sans commission.
      </p>
      <Button href="/contact" variant="inverted" className="mx-auto mt-8 w-fit">
        Demander les disponibilités
      </Button>
    </div>
  );
}
