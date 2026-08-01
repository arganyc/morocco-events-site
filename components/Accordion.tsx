"use client";

import { useState } from "react";

export default function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `accordion-panel-${i}`;
        const buttonId = `accordion-button-${i}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="font-medium text-ink">{item.question}</span>
                <span aria-hidden="true" className="ml-4 text-terracotta">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-5 text-sm text-ink-soft">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
