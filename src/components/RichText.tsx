import React from 'react';
import { getStructureById } from '../lib/anatomyGraph';

interface RichTextProps {
  text: string;
  onSelectStructure: (structureId: string) => void;
}

/**
 * Renders fact prose containing `[[structure-id|Display Label]]` tokens as
 * accessible buttons that select and focus that structure on the 3D body.
 */
export const RichText: React.FC<RichTextProps> = ({ text, onSelectStructure }) => {
  const parts: React.ReactNode[] = [];
  const regex = /\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const targetId = match[1];
    const label = match[2];
    const exists = Boolean(getStructureById(targetId));

    lastIndex = regex.lastIndex;
    if (exists) {
      // Keep a full stop or comma on the same line as the link before it
      const mark = /^[.,;:)]+/.exec(text.slice(lastIndex))?.[0] ?? '';
      lastIndex += mark.length;
      const button = (
        <button
          key={`${targetId}-${match.index}`}
          type="button"
          onClick={() => onSelectStructure(targetId)}
          className="inline whitespace-normal text-left font-medium text-atlas-ochreLink underline decoration-atlas-ochre/60 decoration-1 underline-offset-2 hover:text-atlas-ink hover:decoration-atlas-ink transition-colors"
        >
          {label}
        </button>
      );
      parts.push(
        mark ? (
          <span key={`${targetId}-${match.index}`} className="whitespace-nowrap">
            {button}
            {mark}
          </span>
        ) : (
          button
        )
      );
    } else {
      parts.push(label);
    }
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
};
