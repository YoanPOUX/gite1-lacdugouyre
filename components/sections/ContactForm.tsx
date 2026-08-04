"use client";

import { useState, type FormEvent } from "react";

const fieldClass =
  "mt-2 w-full border border-walnut/25 bg-paper px-4 py-3 text-sm text-walnut outline-none focus:border-gold";
const labelClass = "label-mono text-walnut/70";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Formulaire à connecter à un vrai service d'envoi d'email avant mise en
    // production (voir checklist du README) — aucun envoi n'est effectué ici.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-gold/40 bg-paper p-8 text-center">
        <p className="label-mono text-gold">Message reçu</p>
        <p className="mt-3 font-display text-lg text-ink">Merci ! Nous revenons vers vous rapidement.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div>
        <label htmlFor="name" className={labelClass}>
          Nom
        </label>
        <input id="name" name="name" type="text" required className={fieldClass} />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email ou téléphone
        </label>
        <input id="email" name="email" type="text" required className={fieldClass} />
      </div>

      <div>
        <label htmlFor="dates" className={labelClass}>
          Dates de séjour envisagées
        </label>
        <input id="dates" name="dates" type="text" placeholder="ex. 12 au 19 juillet" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea id="message" name="message" rows={4} required className={fieldClass} />
      </div>

      <button
        type="submit"
        className="group mt-2 inline-flex w-fit items-center gap-3 border border-gold bg-gold px-6 py-3 label-mono text-ink transition-colors hover:bg-gold-dark hover:border-gold-dark"
      >
        Envoyer ma demande
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </button>
    </form>
  );
}
