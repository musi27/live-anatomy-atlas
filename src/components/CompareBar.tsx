import React from 'react';
import { X } from 'lucide-react';
import { BetaTag } from './BetaTag';
import { SLICE_AXES } from '../lib/sliceAxes';
import { SLICE_DIRECTIONS, type SliceExtent } from './SliceControls';
import type { SliceAxis, SliceState } from '../types/anatomy';

export type ComparePane = 'both' | 'model' | 'ct';

interface CompareBarProps {
  slice: SliceState;
  extent: SliceExtent | null;
  /** The region has an MRI as well as a CT. */
  hasMri: boolean;
  /** The MRI is the scan beside the model now. */
  showsMri: boolean;
  /** The window has room for the model and both scans. */
  fitsBoth: boolean;
  /** Both scans are beside the model now. */
  showsBoth: boolean;
  /** The one direction the MRI can be cut in, if it has only one. */
  mriOnly?: SliceAxis;
  /** Which picture a phone shows; wider screens always show both. */
  pane: ComparePane;
  onChangePane: (pane: ComparePane) => void;
  onChange: (next: SliceState | null) => void;
  /** A phone held sideways: everything on one line, clear of the camera in the screen. */
  isSlim?: boolean;
}

/** One set of slice controls for the model and the scan beside it. */
export const CompareBar: React.FC<CompareBarProps> = ({ slice, extent, hasMri, showsMri, fitsBoth, showsBoth, mriOnly, pane, onChangePane, onChange, isSlim = false }) => {
  const direction = SLICE_DIRECTIONS.find((d) => d.id === slice.axis)!;
  const axis = SLICE_AXES[slice.axis].normal;
  const min = extent?.min[axis] ?? 0;
  const max = extent?.max[axis] ?? 1;
  const value = Math.min(max, Math.max(min, slice.position ?? extent?.start[axis] ?? min));
  const group = 'inline-flex shrink-0 rounded-md border border-atlas-border p-0.5';
  const choice = (isOn: boolean, onColour = 'bg-atlas-ink text-atlas-panel') =>
    `rounded px-2 py-1.5 rails:py-1 font-medium transition-colors ${isOn ? onColour : 'text-atlas-muted hover:text-atlas-ink'}`;

  const isTied = (showsMri || showsBoth) && mriOnly !== undefined;
  /** Turns to the only direction the MRI has. */
  const forMri = mriOnly && mriOnly !== slice.axis ? { axis: mriOnly, position: null } : {};

  return (
    <div
      role="group"
      aria-label="Cross-section with a scan"
      className={`relative z-20 shrink-0 flex items-center border-b border-atlas-border bg-atlas-panel text-xs ${
        isSlim
          ? 'gap-2 py-1 pl-[max(0.625rem,env(safe-area-inset-left))] pr-[max(0.625rem,env(safe-area-inset-right))]'
          : 'flex-wrap gap-x-2.5 gap-y-1.5 px-2.5 py-1.5'
      }`}
    >
      <div role="group" aria-label="View" className={group}>
        <button type="button" onClick={() => onChange({ ...slice, flat: false, ct: false })} className={choice(false)}>
          3D
        </button>
        <button type="button" onClick={() => onChange({ ...slice, ct: false })} className={choice(false)}>
          Slice
        </button>
        {(hasMri ? [false, true] : [false]).map((mri) => {
          const isOn = !showsBoth && (!hasMri || mri === showsMri);
          return (
            <button
              key={String(mri)}
              type="button"
              aria-pressed={isOn}
              onClick={() =>
                !isOn && onChange({ ...slice, mri, bothScans: false, ...(mri && forMri) })
              }
              className={choice(isOn, 'bg-atlas-ochreLink text-white')}
            >
              {mri ? 'MRI' : 'CT'}
              {isOn && <BetaTag isOn />}
            </button>
          );
        })}
        {hasMri && fitsBoth && (
          <button
            type="button"
            aria-pressed={showsBoth}
            title="Compare with the CT and the MRI together"
            onClick={() => !showsBoth && onChange({ ...slice, mri: false, bothScans: true, ...forMri })}
            className={choice(showsBoth, 'bg-atlas-ochreLink text-white')}
          >
            CT + MRI
            {showsBoth && <BetaTag isOn />}
          </button>
        )}
      </div>
      {!isSlim && <div role="group" aria-label="Pictures" className={`${group} rails:hidden`}>
        {(
          [
            ['model', 'Model'],
            ['ct', 'Scan'],
            ['both', 'Both'],
          ] as Array<[ComparePane, string]>
        ).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={pane === id} onClick={() => onChangePane(id)} className={choice(pane === id)}>
            {label}
          </button>
        ))}
      </div>}
      <button
        type="button"
        onClick={() => onChange(null)}
        title="Close cross-section"
        aria-label="Close cross-section"
        className={`inline-flex items-center rounded border border-atlas-border text-atlas-muted hover:text-atlas-ink hover:border-atlas-ochre ${
          isSlim ? 'order-last h-8 w-8 shrink-0 justify-center' : 'ml-auto p-1.5 rails:order-last rails:ml-0'
        }`}
      >
        <X className="w-3.5 h-3.5" />
      </button>
      {isSlim ? (
        <select
          aria-label="Direction"
          value={slice.axis}
          onChange={(e) => onChange({ ...slice, axis: e.target.value as SliceAxis, position: null })}
          className="h-8 shrink-0 rounded-md border border-atlas-border bg-atlas-panel px-1.5 font-medium text-atlas-ink"
        >
          {SLICE_DIRECTIONS.map((d) => (
            <option key={d.id} value={d.id} disabled={isTied && d.id !== mriOnly}>
              {d.label}
            </option>
          ))}
        </select>
      ) : <div role="group" aria-label="Direction" className={group}>
        {SLICE_DIRECTIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            disabled={isTied && d.id !== mriOnly}
            title={isTied && d.id !== mriOnly ? 'This MRI has no view from here. The CT does.' : undefined}
            aria-pressed={d.id === slice.axis}
            onClick={() => d.id !== slice.axis && onChange({ ...slice, axis: d.id, position: null })}
            className={`${choice(d.id === slice.axis)} disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-atlas-muted`}
          >
            {d.label}
          </button>
        ))}
      </div>}
      <div className="flex min-w-[8rem] flex-1 items-center gap-2 text-atlas-muted">
        <span>{direction.low}</span>
        <input
          type="range"
          aria-label={`${direction.label} slice position`}
          min={min}
          max={max}
          step={0.001}
          value={value}
          disabled={!extent}
          onChange={(e) => onChange({ ...slice, position: Number(e.target.value) })}
          className="w-full min-w-0 h-1.5 accent-atlas-ochre cursor-pointer"
        />
        <span>{direction.high}</span>
      </div>
    </div>
  );
};
