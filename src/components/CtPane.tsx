import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, MoreHorizontal } from 'lucide-react';
import { LAYER_COLORS } from '../data/layerColors';
import { getMeshInfo } from '../lib/anatomyGraph';
import {
  CT_AXIS,
  CT_WINDOWS,
  cutCt,
  findCtLabels,
  traceOutlines,
  windowTable,
  type CtLabel,
  type CtScan,
  type CtWindow,
} from '../lib/ctScan';
import { markCtSlice } from '../lib/ctNames';
import { levelCaption, levelRange } from '../lib/spineLevels';
import type { SliceAxis } from '../types/anatomy';

type OutlineMode = 'selected' | 'all' | 'none';

interface CtPaneProps {
  scan: CtScan | null;
  failed: boolean;
  onRetry: () => void;
  /** Structures to number in this region, the most important first. */
  names: string[];
  /** Numbers for those names agreed with the scan beside this one. */
  numbers?: Map<string, number>;
  /** Who was scanned, when it is not simply someone other than the model. */
  person?: string;
  /** The scan is of a woman who gave her body to science. */
  isDonor?: boolean;
  /** Set when the scan is an MRI: what it is and who was scanned. */
  mriTitle?: string;
  /** Who drew the outlines. */
  outlinedBy?: string;
  /** Which of the scans of a smaller part is shown, counted from 1, or 0 for the whole region. */
  closeUp?: number;
  /** For each of them, its name and that of the whole scan, for the row of buttons. */
  closeUpButtons?: Array<[part: string, whole: string]>;
  onPickCloseUp?: (closeUp: number) => void;
  /** The scan is narrower than the body, so its sides are not the edge of the person. */
  isNarrow?: boolean;
  /** Contrast shown. */
  ctWindow: CtWindow;
  onChangeWindow: (next: CtWindow) => void;
  axis: SliceAxis;
  /** Scan slice to show; may lie beyond either end of the scan. */
  index: number;
  selectedMeshes: Set<string>;
  selectedName: string | null;
  hoveredMesh: string | null;
  onPick: (label: CtLabel, additive: boolean) => void;
  onHover: (mesh: string | null) => void;
  /** Moves both pictures to the level of a scan slice. */
  onGoTo: (index: number) => void;
  /** Scrolling over the scan, in pixels. */
  onScroll: (pixels: number) => void;
  /** Why the region is not on the scan at this level, and where to go instead. */
  missing?: string;
  /** The model is still loading, so there is no slice to show yet. */
  isWaiting?: boolean;
  goToLabel?: string;
  onGoToCovered: () => void;
  /** Small figure showing the level, for when the scan is the only picture on a phone. */
  map?: React.ReactNode;
  className?: string;
}

/** Room for the small figure and its margins, in pixels. */
const MAP_WIDTH = 70;
const MAP_HEIGHT = 144;
const SELECTED = '#F2A33A';
/** Height of a row of the key, in pixels. */
const KEY_ROW = 17;
const HIDE_WIDTH = 36;
const SIDES: Record<SliceAxis, [string, string]> = { axial: ['R', 'L'], coronal: ['R', 'L'], sagittal: ['A', 'P'] };

export const CtPane: React.FC<CtPaneProps> = ({
  scan,
  failed,
  onRetry,
  names,
  numbers,
  person,
  isDonor = false,
  mriTitle,
  outlinedBy = isDonor ? 'AI and software' : 'software',
  closeUp = 0,
  closeUpButtons = [],
  onPickCloseUp,
  isNarrow = false,
  ctWindow,
  onChangeWindow,
  axis,
  index,
  selectedMeshes,
  selectedName,
  hoveredMesh,
  onPick,
  onHover,
  onGoTo,
  onScroll,
  missing = 'This scan runs from the top of the head to mid-thigh.',
  goToLabel = 'Go to the abdomen',
  isWaiting = false,
  onGoToCovered,
  map,
  className = '',
}) => {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [outlineMode, setOutlineMode] = useState<OutlineMode>('selected');
  const [showsNames, setShowsNames] = useState(true);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [pointed, setPointed] = useState<{ label: number; x: number; y: number } | null>(null);
  const pressed = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const box = boxRef.current!;
    const observer = new ResizeObserver(() => setSize({ width: box.clientWidth, height: box.clientHeight }));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  const scrollRef = useRef(onScroll);
  scrollRef.current = onScroll;
  useEffect(() => {
    const box = boxRef.current!;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      scrollRef.current(e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1));
    };
    box.addEventListener('wheel', onWheel, { passive: false });
    return () => box.removeEventListener('wheel', onWheel);
  }, []);

  const isMri = mriTitle !== undefined;
  const kind = isMri ? 'MRI' : 'CT';
  /** A scan of one region only, with nothing of the rest of the body to go to. */
  const isRegional = isDonor || isMri;
  const count = scan ? scan.size[CT_AXIS[axis]] : 0;
  const isInside = index >= 0 && index < count;
  /** The scans of one region end in air on every side but the top and bottom. */
  const isBeside = scan !== null && isRegional && !isNarrow && axis !== 'axial' && !isInside && !isWaiting;
  const slice = useMemo(() => (scan && isInside ? cutCt(scan, axis, index) : null), [scan, axis, index, isInside]);
  /** Air all over, as between two legs. */
  const isEmpty = useMemo(() => slice !== null && slice.grey.every((g) => g < 24), [slice]);
  const outlines = useMemo(() => (slice ? traceOutlines(slice) : null), [slice]);
  const table = useMemo(() => (scan ? windowTable(scan, ctWindow) : null), [scan, ctWindow]);
  const picture = useMemo(() => {
    if (!slice || !table) return null;
    const canvas = document.createElement('canvas');
    canvas.width = slice.width;
    canvas.height = slice.height;
    const context = canvas.getContext('2d')!;
    const image = context.createImageData(slice.width, slice.height);
    for (let i = 0, j = 0; i < slice.grey.length; i++, j += 4) {
      image.data[j] = image.data[j + 1] = image.data[j + 2] = table[slice.grey[i]];
      image.data[j + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    return canvas;
  }, [slice, table]);

  const selected = useMemo(
    () => (scan && selectedMeshes.size > 0 ? findCtLabels(scan, selectedMeshes) : []),
    [scan, selectedMeshes]
  );
  const hovered = useMemo(
    () => pointed?.label ?? (scan && hoveredMesh ? findCtLabels(scan, new Set([hoveredMesh]))[0] : undefined),
    [scan, pointed?.label, hoveredMesh]
  );
  const layerColours = useMemo(
    () =>
      scan?.labels.map((l) => {
        const layer = l?.parts[0] && getMeshInfo(l.parts[0].mesh)?.layer;
        return layer ? LAYER_COLORS[layer] : '#FFFFFF';
      }) ?? [],
    [scan]
  );

  // Small phone panes have room for one line below the scan
  const isSmall = size.height < 260;
  // There the height is what limits the scan, so the title stands beside it and the menus fold into one button
  const isCompact = isSmall && size.height > 0;
  const hasMap = Boolean(map) && size.height >= 340;
  // Clear of the labels above and below, and as large as the pane allows. The key keeps its room
  // while scrolling, so the scan does not change size as names come and go.
  const hasNames = names.length > 0;
  const keyRows = !hasNames ? 0 : showsNames ? (isCompact ? 1 : hasMap ? 4 : 3) : 1;
  const hasCloseUps = closeUpButtons.length > 0;
  // The outline menu sits beside the row of parts where it fits, and beside the title below it otherwise
  const isTight = size.width < 330;
  const top = hasCloseUps ? (isCompact ? 34 : isTight ? 74 : 60) : isCompact ? 10 : 40;
  // A selection can bring a message with a button, which stands taller than the plain line
  // In a narrow pane the last line wraps
  // Beside the figure the lines are shorter still, and a message takes one of its own
  const footer = hasMap ? (selectedName ? 98 : 70) : (isCompact ? 24 : size.width < 430 ? 62 : 48) + (selectedName ? 10 : 0);
  const bottom = Math.max(footer + keyRows * KEY_ROW, hasMap ? MAP_HEIGHT : 0);
  const keyWidth = size.width - 20 - (hasMap ? MAP_WIDTH : 0);
  const fit = slice
    ? Math.min((size.width - 36) / slice.width, (size.height - top - bottom) / slice.height)
    : 1;
  const scale = Math.max(fit, 0.1);
  const left = slice ? (size.width - slice.width * scale) / 2 : 0;
  const down = slice ? top + (size.height - top - bottom - slice.height * scale) / 2 : 0;

  const shown = selected.filter((l) => outlines?.has(l));
  const main = [...shown].sort((a, b) => outlines!.get(b)!.area - outlines!.get(a)!.area)[0];
  const mainOutline = main ? outlines!.get(main)! : null;
  const tagSpot = mainOutline && {
    left: Math.min(size.width - 60, Math.max(60, left + ((mainOutline.box.left + mainOutline.box.right) / 2) * scale)),
    top: Math.min(size.height - bottom - 24, down + mainOutline.box.bottom * scale + 6),
  };
  const hasTag = tagSpot !== null && selectedName !== null && outlineMode !== 'none';

  const isAboveSacrum = axis === 'axial' && Boolean(scan?.level[index]) && scan!.level[index] !== 'sacrum';
  const marks = useMemo(() => {
    // Not measured yet, as when the pane opens with a scan already loaded
    if (!scan || !slice || !outlines || !showsNames || size.width === 0) return [];
    const pen = document.createElement('canvas').getContext('2d')!;
    pen.font = `500 11px ${getComputedStyle(boxRef.current!).fontFamily}`;
    const tagHalf = tagSpot && Math.min(96, pen.measureText(selectedName ?? '').width * 0.6 + 8);
    return markCtSlice(scan, names, slice, outlines, isAboveSacrum, ({ x, y }) => ({ x: left + x * scale, y: down + y * scale }), {
      radius: isSmall ? 7 : 8,
      bounds: { left: 16, top, right: size.width - 16, bottom: size.height - bottom },
      taken: hasTag ? { left: tagSpot!.left - tagHalf!, right: tagSpot!.left + tagHalf!, top: tagSpot!.top, bottom: tagSpot!.top + 24 } : null,
      rows: keyRows,
      rowWidth: keyWidth,
      reserved: HIDE_WIDTH,
      measure: (name) => Math.ceil(pen.measureText(name).width) + 30,
      numbers,
    });
  }, [scan, slice, outlines, showsNames, names, numbers, isAboveSacrum, left, down, scale, isSmall, top, bottom, keyRows, keyWidth, size, hasTag, tagSpot?.left, tagSpot?.top, selectedName]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size.width * ratio);
    canvas.height = Math.round(size.height * ratio);
    const context = canvas.getContext('2d')!;
    if (!picture || !outlines) return;
    context.setTransform(scale * ratio, 0, 0, scale * ratio, left * ratio, down * ratio);
    context.imageSmoothingQuality = 'high';
    context.drawImage(picture, 0, 0);
    context.lineJoin = 'round';
    const draw = (label: number, colour: string, fill: number, width: number) => {
      const outline = outlines.get(label);
      if (!outline) return;
      context.fillStyle = context.strokeStyle = colour;
      context.globalAlpha = fill;
      if (fill > 0) context.fill(outline.path, 'evenodd');
      context.globalAlpha = 1;
      context.lineWidth = width / scale;
      context.stroke(outline.path);
    };
    if (outlineMode === 'all') for (const l of outlines.keys()) scan!.labels[l - 1] && draw(l, layerColours[l - 1], 0.12, 1);
    if (outlineMode === 'selected') for (const { label, name } of marks) name && draw(label, 'rgba(255,255,255,0.55)', 0, 0.8);
    if (outlineMode !== 'none') for (const l of selected) draw(l, SELECTED, 0.38, 1.75);
    if (hovered && !(outlineMode !== 'none' && selected.includes(hovered))) draw(hovered, '#FFFFFF', 0.1, 1.5);
  }, [picture, outlines, size, scale, left, down, selected, hovered, outlineMode, layerColours, marks, scan]);

  const labelAt = (e: React.PointerEvent): { label: number; x: number; y: number } | null => {
    if (!slice) return null;
    const box = boxRef.current!.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const mark = marks.find((m) => Math.abs(m.x - x) <= m.halfWidth && Math.abs(m.y - y) <= (isSmall ? 7 : 8));
    if (mark) return { label: mark.label, x, y };
    const column = Math.floor((x - left) / scale);
    const row = Math.floor((y - down) / scale);
    if (column < 0 || row < 0 || column >= slice.width || row >= slice.height) return null;
    const label = slice.label[row * slice.width + column];
    return label && scan!.labels[label - 1] ? { label, x, y } : null;
  };

  const point = (at: typeof pointed) => {
    setPointed(at);
    if (at?.label !== pointed?.label) onHover((at && scan?.labels[at.label - 1]?.parts[0]?.mesh) ?? null);
  };

  const note = selected.map((l) => scan!.labels[l - 1]!.note).find(Boolean);
  const pointedLabel = pointed ? scan?.labels[pointed.label - 1] : null;

  // Where to look when the selected structure is at another level in this person
  const nearest = [...selected]
    .map((l) => scan!.labels[l - 1]!)
    .sort((a, b) => Math.abs(a.best[CT_AXIS[axis]] - index) - Math.abs(b.best[CT_AXIS[axis]] - index))[0];

  // Every outline shown is only an edge of the structure, so its fullest slice is worth offering
  const isSliver =
    shown.length > 0 &&
    shown.every((l) => outlines!.get(l)!.area < 0.35 * scan!.labels[l - 1]!.area[CT_AXIS[axis]]);

  /** Only the small copy is here yet, and it has no outlines to talk about. */
  const isSoft = Boolean(scan?.soft);
  const hasMessage = !isSoft && (isSliver || (selectedName !== null && shown.length === 0));
  const level = (scan && axis === 'axial' && isInside && scan.level[index]) || '';
  const elsewhere =
    level && nearest ? levelRange(scan!.level[nearest.hi[2]] ?? '', scan!.level[nearest.lo[2]] ?? '', level) : '';
  const select =
    'rounded border border-white/25 bg-black/70 py-1 pl-1.5 pr-1 text-[11px] text-[#EDE7DA] hover:border-white/60';

  return (
    <section
      ref={boxRef}
      aria-label={`${kind} scan`}
      className={`relative min-h-0 min-w-0 flex-1 overflow-hidden bg-black text-xs text-[#EDE7DA] select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`${kind} slice${level ? ` at about ${level === 'sacrum' ? 'the sacrum' : level}` : ''}`}
        className={`absolute inset-0 h-full w-full ${pointedLabel?.parts.length ? 'cursor-pointer' : ''}`}
        onPointerDown={(e) => {
          pressed.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerMove={(e) => e.pointerType === 'mouse' && point(labelAt(e))}
        onPointerLeave={() => point(null)}
        onPointerUp={(e) => {
          const from = pressed.current;
          pressed.current = null;
          if (!from || Math.hypot(e.clientX - from.x, e.clientY - from.y) > 7) return;
          const label = labelAt(e)?.label;
          const picked = label ? scan?.labels[label - 1] : null;
          if (picked?.parts.length) onPick(picked, e.shiftKey);
        }}
      />

      {hasCloseUps && (
        <div role="group" aria-label="Part shown" className="absolute left-2 top-1.5 flex rounded border border-white/25 bg-black/70 p-px text-[11px]">
          {[closeUpButtons[0][1], ...closeUpButtons.map(([part]) => part)].map((part, i) => (
            <button
              key={part}
              type="button"
              aria-pressed={closeUp === i}
              onClick={() => closeUp !== i && onPickCloseUp?.(i)}
              className={`whitespace-nowrap rounded-sm px-2 py-1 ${closeUp === i ? 'bg-[#EDE7DA] font-medium text-black' : 'hover:bg-white/15'}`}
            >
              {part}
            </button>
          ))}
        </div>
      )}

      {/* Stops short of the menus, so a long title wraps instead of running under them. The row of parts takes the line above it */}
      <div
        className={`pointer-events-none absolute left-2.5 font-medium ${
          hasCloseUps ? `top-[2.4rem] ${isTight ? 'right-[8.5rem]' : 'right-2.5'}` : `top-2.5 ${isCompact ? '' : isMri ? 'right-[8.5rem]' : 'right-[14rem]'}`
        } ${isCompact ? '-ml-1 max-w-[6.5rem] rounded bg-black/65 px-1' : ''}`}
      >
        {mriTitle ?? `Real CT${isDonor ? ', female donor' : ''}`}
        <span className="font-normal">{levelCaption(level)}</span>
      </div>

      {scan && isCompact && (
        <>
          {optionsOpen && <div className="absolute inset-0 z-10" onPointerDown={() => setOptionsOpen(false)} />}
          <button
            type="button"
            aria-label="Scan options"
            aria-expanded={optionsOpen}
            onClick={() => setOptionsOpen(!optionsOpen)}
            className="absolute right-1.5 top-1.5 z-20 flex h-8 w-9 items-center justify-center rounded border border-white/25 bg-black/70"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </>
      )}
      {scan && (!isCompact || optionsOpen) && (
        <div
          className={`absolute flex gap-1.5 ${
            isCompact
              ? 'right-1.5 top-11 z-20 flex-col rounded border border-white/25 bg-black p-1.5'
              : `right-2 ${hasCloseUps && isTight ? 'top-9' : 'top-1.5'}`
          }`}
        >
          {!isMri && <select
            aria-label="Scan contrast"
            value={ctWindow}
            onChange={(e) => onChangeWindow(e.target.value as CtWindow)}
            className={select}
          >
            {Object.entries(CT_WINDOWS).map(([id, w]) => (
              <option key={id} value={id}>
                {w.label}
              </option>
            ))}
          </select>}
          <select
            aria-label="Outlines"
            value={outlineMode}
            onChange={(e) => setOutlineMode(e.target.value as OutlineMode)}
            className={select}
          >
            <option value="selected">Outline selected</option>
            <option value="all">Outline all</option>
            <option value="none">No outlines</option>
          </select>
        </div>
      )}

      {slice &&
        SIDES[axis].map((letter, i) => (
          <span
            key={letter}
            data-ct-side={letter}
            className={`pointer-events-none absolute text-sm font-medium ${i === 0 ? 'left-1.5' : 'right-1.5'} ${isCompact || hasMap ? '-translate-y-1/2' : 'top-1/2'}`}
            // Beside the scan, clear of the names below it
            style={isCompact || hasMap ? { top: down + (slice.height * scale) / 2 } : undefined}
          >
            {letter}
          </span>
        ))}

      {marks.length > 0 && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <svg className="absolute inset-0 h-full w-full">
            {marks
              .filter((m) => Math.hypot(m.x - m.at.x, m.y - m.at.y) > m.halfWidth)
              .map((m) => (
                <g key={m.label} stroke={SELECTED} fill={SELECTED}>
                  <line x1={m.x} y1={m.y} x2={m.at.x} y2={m.at.y} />
                  <circle cx={m.at.x} cy={m.at.y} r={1.5} />
                </g>
              ))}
          </svg>
          {marks.map((m) => (
            <span
              key={m.label}
              data-ct-mark={m.text}
              className={`absolute flex items-center justify-center rounded-full border border-black text-[9px] font-bold leading-none ${
                m.name ? 'bg-[#F2A33A] text-black' : 'bg-black/75 text-[#EDE7DA]'
              }`}
              style={{ left: m.x - m.halfWidth, top: m.y - (isSmall ? 7 : 8), width: m.halfWidth * 2, height: isSmall ? 14 : 16 }}
            >
              {m.text}
            </span>
          ))}
        </div>
      )}

      {hasTag && (
        <div
          data-ct-tag
          className="pointer-events-none absolute max-w-[12rem] -translate-x-1/2 truncate rounded border border-[#F2A33A] bg-atlas-panel px-1.5 py-0.5 font-medium text-atlas-ink"
          style={tagSpot!}
        >
          {selectedName}
        </div>
      )}

      {pointedLabel && pointed && (
        <div
          className="pointer-events-none absolute z-10 max-w-[14rem] rounded border border-white/30 bg-black/85 px-2 py-1"
          style={{
            top: Math.min(size.height - 60, pointed.y + 16),
            ...(pointed.x > size.width / 2 ? { right: size.width - pointed.x + 8 } : { left: pointed.x + 12 }),
          }}
        >
          <div className="font-medium">{pointedLabel.name}</div>
          {(pointedLabel.note || pointedLabel.parts.length === 0) && (
            <div className="text-[#C9C1B2]">{pointedLabel.note || 'Not a separate part in the atlas'}</div>
          )}
        </div>
      )}

      {!scan && (
        <div className="absolute inset-0 flex items-center justify-center gap-2" role="status">
          {failed ? (
            <>
              The scan did not load.
              <button type="button" onClick={onRetry} className="underline underline-offset-2">
                Try again
              </button>
            </>
          ) : (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Loading the scan
            </>
          )}
        </div>
      )}

      {scan && isWaiting && (
        <div className="absolute inset-0 flex items-center justify-center gap-2" role="status">
          <Loader2 className="h-4 w-4 animate-spin" /> Finding the level on the model
        </div>
      )}

      {hasMap && (
        <div className="absolute bottom-2 left-2 z-10 w-[58px] rounded-md bg-atlas-panel p-1">{map}</div>
      )}

      {(isEmpty || isBeside) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center">
          <p>This slice passes beside the scanned body, so there is nothing to show.</p>
        </div>
      )}

      {scan && !isInside && !isWaiting && !isBeside && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <p>{isRegional ? 'The scan stops before this slice.' : missing}</p>
          <button
            type="button"
            onClick={() => (isRegional ? onGoTo(index < 0 ? 0 : count - 1) : onGoToCovered())}
            className="underline underline-offset-2"
          >
            {isRegional ? 'Go to the nearest scanned slice' : goToLabel}
          </button>
        </div>
      )}

      <div
        className={`pointer-events-none absolute right-2.5 bottom-1.5 flex flex-wrap items-end justify-between gap-x-3 ${isCompact ? 'gap-y-0.5' : 'gap-y-1'}`}
        style={{ left: hasMap ? MAP_WIDTH + 10 : 10 }}
      >
        {slice && hasNames && (
          <div role="group" aria-label="Names on this slice" className="flex basis-full flex-wrap items-center text-[11px] font-medium">
            {isSoft && (
              <span role="status" style={{ height: KEY_ROW }} className="flex items-center gap-1.5">
                <Loader2 className="h-3 w-3 animate-spin" /> Loading the sharp scan
              </span>
            )}
            {marks.map((m) => {
              if (!m.name) return null;
              const label = scan!.labels[m.label - 1]!;
              return (
                <button
                  key={m.label}
                  type="button"
                  disabled={label.parts.length === 0}
                  onClick={(e) => onPick(label, e.shiftKey)}
                  onMouseEnter={() => onHover(label.parts[0]?.mesh ?? null)}
                  onMouseLeave={() => onHover(null)}
                  style={{ height: KEY_ROW }}
                  className="pointer-events-auto mr-2.5 flex items-center gap-1 whitespace-nowrap enabled:hover:underline"
                >
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#F2A33A] text-[9px] font-bold leading-none text-black">
                    {m.text}
                  </span>
                  {m.name}
                </button>
              );
            })}
            <button
              type="button"
              aria-label={showsNames ? 'Hide names' : 'Show names'}
              onClick={() => setShowsNames(!showsNames)}
              style={{ height: KEY_ROW }}
              className="pointer-events-auto ml-auto whitespace-nowrap text-[#C9C1B2] underline underline-offset-2"
            >
              {showsNames ? 'Hide' : 'Show names'}
            </button>
          </div>
        )}
        {/* With one line only, what to do next comes first, then a note on the outline, then the beta line */}
        <span className={`text-[11px] text-[#C9C1B2] ${isSmall && (hasMessage || !(main && note && outlineMode !== 'none')) ? 'hidden' : ''}`}>
          {main && note && outlineMode !== 'none'
            ? note
            : person
            ? person
            : isDonor
            ? 'A female body donor, not the model'
            : `A different person from the model${scan?.isTurned ? ', cut at the angle his hand lies' : ''}`}
        </span>
        {scan && selectedName && selected.length === 0 && (
          <span className="text-[11px] text-[#C9C1B2]">{selectedName} is not outlined {scan.isTurned ? 'in this view' : 'on this scan'}</span>
        )}
        {nearest && !isSoft && (shown.length === 0 || isSliver) && (
          <span className="rounded bg-atlas-panel px-2 py-1 text-atlas-ink">
            {shown.length === 0 ? elsewhere ? `${selectedName} is at ${elsewhere} on this ${kind}.` : `${selectedName} is not on this ${kind} slice.` : `Only part of it is on this ${kind} slice.`}{' '}
            <button
              type="button"
              onClick={() => onGoTo(nearest.best[CT_AXIS[axis]])}
              className="pointer-events-auto font-medium text-atlas-ochreLink underline underline-offset-2"
            >
              {shown.length === 0 ? 'Show it' : 'Show more'}
            </button>
          </span>
        )}
        {scan && !(isSmall && (hasMessage || (main && note && outlineMode !== 'none'))) && (
          <span data-ct-beta className="basis-full text-[11px] text-[#C9C1B2]">
            {isSmall
              ? scan.isTurned
                ? 'Beta: a different person, cut at the angle his hand lies.'
                : `Beta: ${isDonor ? 'a body donor' : 'a different person'}, and outlines may be wrong.`
              : scan.isTurned
              ? 'Beta: his fingers are bent, so they may not line up.'
              : `Beta: outlines were drawn by ${outlinedBy} and may be wrong${isMri ? '' : ' in places'}.`}
          </span>
        )}
      </div>
    </section>
  );
};
