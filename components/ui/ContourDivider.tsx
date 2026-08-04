const tones = {
  water: "text-water/40",
  gold: "text-gold/50",
  paper: "text-paper/25",
};

// Ligne de niveau topographique — le motif signature du site, en écho aux
// courbes de niveau des cartes IGN du causse. Sépare les sections comme un
// trait de relevé plutôt qu'un simple <hr>.
export function ContourDivider({ tone = "water" }: { tone?: keyof typeof tones }) {
  return (
    <div className={`w-full overflow-hidden ${tones[tone]}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 24"
        preserveAspectRatio="none"
        className="h-6 w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      >
        <path d="M0 12 Q 50 2, 100 12 T 200 12 T 300 12 T 400 12 T 500 12 T 600 12 T 700 12 T 800 12 T 900 12 T 1000 12 T 1100 12 T 1200 12" />
      </svg>
    </div>
  );
}
