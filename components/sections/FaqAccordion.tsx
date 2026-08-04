type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-walnut/15 border border-walnut/15 bg-paper">
      {items.map((item) => (
        <details key={item.question} className="group p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-ink">
            {item.question}
            <span className="label-mono shrink-0 text-gold transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-walnut/85">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
