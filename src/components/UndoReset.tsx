import React from 'react';
import { RotateCcw, Undo2 } from 'lucide-react';

export interface UndoResetProps {
  hiddenCount: number;
  isolated: boolean;
  canUndo: boolean;
  onUndo: () => void;
  onResetAll: () => void;
}

interface Props extends UndoResetProps {
  /**
   * `pad` sits under the Move / Rotate pad. `row` is for the view beside a scan, where that pad is hidden.
   * `icons` is for phones, which have no pad, with buttons big enough for a finger. Beside a scan they keep to
   * one direction, so they stay clear of the letters at the sides of the slice.
   */
  shape: 'pad' | 'row' | 'icons' | 'icon-row' | 'icon-column';
}

const BOX = { pad: 'flex-col w-[92px] p-1.5', row: 'p-1', icons: 'flex-col [@media(max-height:500px)]:flex-row p-1', 'icon-row': 'p-1', 'icon-column': 'flex-col p-1' };
const BUTTON = { pad: 'h-7 px-1', row: 'h-7 px-2', icons: 'h-9 w-9', 'icon-row': 'h-9 w-9', 'icon-column': 'h-9 w-9' };

/** Undo and Reset over the 3D view. */
export const UndoReset: React.FC<Props> = ({ hiddenCount, isolated, canUndo, onUndo, onResetAll, shape }) => {
  const changed = hiddenCount > 0 || isolated;
  const named = shape === 'pad' || shape === 'row';
  const button = `${BUTTON[shape]} relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded border border-atlas-border bg-atlas-panelSoft text-xs font-medium text-atlas-ink transition-colors hover:border-atlas-ochre hover:text-atlas-ochreLink disabled:opacity-40 disabled:pointer-events-none`;
  return (
    <div className={`flex gap-1 rounded-lg border border-atlas-border bg-atlas-panel/95 shadow-sm select-none ${BOX[shape]}`}>
      <button type="button" onClick={onUndo} disabled={!canUndo} title="Undo hide (U)" aria-label="Undo hide" className={button}>
        <Undo2 className="w-3.5 h-3.5" />
        {named && 'Undo'}
      </button>
      <button type="button" onClick={onResetAll} title="Show everything again and re-centre" aria-label="Reset view" className={button}>
        <RotateCcw className="w-3.5 h-3.5" />
        {named ? `Reset${changed ? ' *' : ''}` : changed && <span className="absolute right-1 top-1 w-1.5 h-1.5 rounded-full bg-atlas-ochre" />}
      </button>
    </div>
  );
};
