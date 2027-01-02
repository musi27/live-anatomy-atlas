import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { RichText } from './RichText';

export interface CardSection {
  title: string;
  body: React.ReactNode;
}

const TITLE_COLOURS: Record<string, string> = { 'Nerve supply': 'text-green-700', 'Blood supply': 'text-atlas-artery' };

/** Short rows under a heading: what the row is about, then the fact. A new line in the text starts a new line. */
export const ExamRows: React.FC<{ rows: Array<[string, string]>; onSelectStructure: (id: string) => void }> = ({
  rows,
  onSelectStructure,
}) => (
  <dl className="space-y-1.5">
    {rows.map(([label, text]) => (
      <div key={label} className="grid grid-cols-[6.25rem_1fr] gap-2">
        <dt className="text-atlas-muted">{label}</dt>
        <dd>
          {text.split('\n').map((line) => (
            <div key={line}>
              <RichText text={line} onSelectStructure={onSelectStructure} />
            </div>
          ))}
        </dd>
      </div>
    ))}
  </dl>
);

/** The headings of a card. The first is open; the others open when asked. What is closed stays in the page, hidden. */
export const FactSections: React.FC<{ sections: CardSection[] }> = ({ sections }) => {
  const id = useId();
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(sections.slice(0, 1).map((s) => s.title)));
  const toggle = (title: string) =>
    setOpen((now) => {
      const next = new Set(now);
      if (!next.delete(title)) next.add(title);
      return next;
    });
  return (
    <div className="divide-y divide-atlas-border border-t border-b border-atlas-border">
      {sections.map(({ title, body }, i) => {
        const shown = open.has(title);
        return (
          <section key={title}>
            <h3>
              <button
                type="button"
                onClick={() => toggle(title)}
                aria-expanded={shown}
                aria-controls={`${id}-${i}`}
                className={`w-full flex items-center justify-between gap-2 py-2.5 text-left text-sm font-bold hover:text-atlas-ochreLink ${TITLE_COLOURS[title] ?? 'text-atlas-ink'}`}
              >
                {title}
                <ChevronDown className={`w-4 h-4 shrink-0 text-atlas-muted transition-transform ${shown ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h3>
            <div id={`${id}-${i}`} hidden={!shown} data-fact className="pb-3 text-xs text-atlas-ink leading-relaxed">
              {body}
            </div>
          </section>
        );
      })}
    </div>
  );
};
