import { useEffect, useId, useRef, useState } from 'react';
import { SourceList } from './SourceList';
import type { LimbSkin, LimbView, NumbSkin, SkinArea } from '../data/limbSkin';
import { getRegionalLesionById } from '../data/regionalNerveMaps';
import { isRootInjury, numbSkinFor } from '../data/skinCharts';

export type SkinChartMode = 'root' | 'nerve' | 'compare' | 'quiz';

const MODES: Array<[SkinChartMode, string]> = [
  ['root', 'By root'],
  ['nerve', 'By nerve'],
  ['compare', 'Compare'],
  ['quiz', 'Quiz'],
];

const litFor = (lesionId: string): ReadonlyArray<string> => numbSkinFor(lesionId)?.areas ?? [];

const injuryName = (id: string) => {
  const name = getRegionalLesionById(id)!.shortLabel;
  // LFCN already says "nerve"
  return isRootInjury(id) ? `${name} root` : name === 'LFCN' ? name : `${name} nerve`;
};

/** One view of the limb. With nothing lit every area shows its colour; otherwise the rest fade. */
function Limb({
  chart,
  view,
  by,
  lit,
  heading,
  plain = false,
  onPick,
}: {
  chart: LimbSkin;
  view: LimbView;
  by: 'root' | 'nerve';
  lit: ReadonlyArray<string> | null;
  heading: string;
  /** The comparison's look: quiet skin, amber for a root and red stripes for a nerve. */
  plain?: boolean;
  onPick?: (id: string) => void;
}) {
  // The page holds a phone and a desktop copy of this chart, so each needs its own pattern
  const stripes = `stripes${useId().replace(/:/g, '')}`;
  const fill = (a: SkinArea) => {
    if (!plain) return a.color;
    if (!lit?.includes(a.id)) return '#F1EADC';
    return by === 'root' ? '#E8A33A' : `url(#${stripes})`;
  };
  const shapes = chart.shapes[view]!;
  const { viewBox } = chart.views.find((v) => v.id === view)!;
  // A wider drawing is shown smaller, so its letters start bigger
  const rootLetters = Math.max(12, Number(viewBox.split(' ')[2]) / 13);
  const areas = (by === 'root' ? chart.roots : chart.nerves)
    .map((a) => ({ ...a, d: (by === 'root' ? shapes.roots : shapes.nerves)[a.id], title: `${a.name}: ${a.skin}` }))
    .filter((a) => a.d);
  return (
    <figure className="min-w-[110px] flex-1 m-0">
      <figcaption className="text-center text-xs font-medium text-atlas-muted">{heading}</figcaption>
      <svg viewBox={viewBox} className="mx-auto block w-full overflow-visible max-w-[150px] h-auto select-none" role="group" aria-label={`${chart.title[0].toUpperCase()}${chart.title.slice(1)}, ${heading}`}>
        <defs>
          <pattern id={stripes} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="#F3C9C4" />
            <rect width="2.2" height="6" fill="#C53644" />
          </pattern>
        </defs>
        {areas.map((a) => {
          const on = lit?.includes(a.id) ?? false;
          return (
            <path
              key={a.id}
              d={a.d}
              data-area={a.id}
              data-lit={on || undefined}
              fill={fill(a)}
              fillOpacity={plain || !lit || on ? 1 : 0.22}
              stroke={plain ? '#B9AE99' : '#FBF9F4'}
              strokeWidth={plain ? 0.8 : 1.4}
              className={onPick ? 'cursor-pointer outline-none hover:brightness-95 focus-visible:stroke-atlas-ink focus-visible:[stroke-width:3]' : undefined}
              {...(onPick && {
                role: 'button',
                tabIndex: 0,
                'aria-label': a.title,
                'aria-pressed': on,
                onClick: () => onPick(a.id),
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (e.key !== 'Enter' && e.key !== ' ') return;
                  e.preventDefault();
                  onPick(a.id);
                },
              })}
            >
              {onPick && <title>{a.title}</title>}
            </path>
          );
        })}
        <g pointerEvents="none">
          {/* One line round everything lit: the fills go over the lines between neighbours */}
          {areas.filter((a) => lit?.includes(a.id)).map((a) => (
            <path key={a.id} d={a.d} fill="none" stroke={plain && by === 'nerve' ? '#7A1621' : '#3D382F'} strokeWidth="3" />
          ))}
          {areas.filter((a) => lit?.includes(a.id)).map((a) => (
            <path key={`${a.id}-fill`} d={a.d} fill={fill(a)} />
          ))}
          <path d={shapes.outline} fill="none" stroke="#3D382F" strokeWidth="1.4" strokeLinejoin="round" />
          {shapes.marks && <path d={shapes.marks} fill="none" stroke="#3D382F" strokeWidth="1.2" strokeLinecap="round" />}
          {areas.map((a) => {
            const at = a.label[view];
            if (!at) return null;
            const strong = !lit || lit.includes(a.id);
            return (
              <text
                key={a.id}
                x={at[0]}
                y={at[1] + 4}
                textAnchor="middle"
                fontSize={by === 'root' ? rootLetters : 9}
                fontWeight={strong ? 700 : 500}
                fill={strong ? '#1E1C18' : '#7A7263'}
                {...(by === 'nerve' && { stroke: '#FBF9F4', strokeWidth: 2.4, paintOrder: 'stroke', strokeLinejoin: 'round' as const })}
              >
                {a.short}
              </text>
            );
          })}
        </g>
      </svg>
    </figure>
  );
}

function CompareFacts({ rootId, nerveId }: { rootId: string; nerveId: string }) {
  const [r, n] = [getRegionalLesionById(rootId), getRegionalLesionById(nerveId)];
  if (!r || !n) return null;
  const rows = [
    ['Numb skin', r.sensoryDeficit, n.sensoryDeficit],
    ['Weakness', r.motorSummary, n.motorSummary],
    ['On examination', r.clinicalPicture, n.clinicalPicture],
  ];
  return (
    <table className="w-full table-fixed text-xs leading-relaxed">
      <thead>
        <tr className="text-left text-atlas-ink">
          <th className="w-1/2 pr-3 pb-1 font-semibold">{r.label}</th>
          <th className="w-1/2 pb-1 font-semibold">{n.label}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, a, b]) => (
          <tr key={name} className="align-top border-t border-atlas-border/70 text-atlas-muted">
            <td className="pr-3 py-1.5"><span className="block font-medium text-atlas-ink">{name}</span>{a}</td>
            <td className="py-1.5"><span className="block font-medium text-atlas-ink">{name}</span>{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function RootOrNerveQuiz({ chart, onChangeUnlit }: { chart: LimbSkin; onChangeUnlit: (unlit: boolean) => void }) {
  const cases = chart.cases;
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const done = index >= cases.length;
  // Every case starts with nothing lit, as a lit nerve could be one of its choices
  useEffect(() => {
    onChangeUnlit(true);
    return () => onChangeUnlit(false);
  }, [index, onChangeUnlit]);
  const restart = () => {
    setIndex(0);
    setPicked(null);
    setRight(0);
  };
  if (done) {
    return (
      <div className="space-y-3 text-sm">
        <p className="text-atlas-ink" role="status">You got {right} of {cases.length} right.</p>
        <button type="button" onClick={restart} className="rounded-md bg-atlas-ochre px-3 py-2 text-sm font-medium text-white">Start again</button>
      </div>
    );
  }
  const q = cases[index];
  // The right answer beside the wrong one you chose, or beside a choice of the other kind
  const other = picked && picked !== q.answer ? picked : q.options.find((o) => isRootInjury(o) !== isRootInjury(q.answer))!;
  const view = q.view ?? 'front';
  return (
    <div className="space-y-3 text-sm">
      <div className="flex justify-between text-xs text-atlas-muted">
        <span>Case {index + 1} of {cases.length}</span>
        <span>{right} right</span>
      </div>
      <ul className="list-disc space-y-1 pl-5 text-atlas-ink">
        {q.findings.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <p className="font-medium text-atlas-ink">Root or nerve?</p>
      <div className="grid gap-1.5">
        {q.options.map((id) => {
          const state = !picked ? '' : id === q.answer ? 'border-atlas-teal bg-emerald-50' : id === picked ? 'border-atlas-artery bg-rose-50' : 'opacity-60';
          return (
            <button
              key={id}
              type="button"
              disabled={!!picked}
              onClick={() => {
                setPicked(id);
                if (id === q.answer) setRight((s) => s + 1);
              }}
              className={`flex min-h-[44px] items-center justify-between rounded-md border border-atlas-border bg-atlas-panel px-3 py-2 text-left text-atlas-ink enabled:hover:border-atlas-ochre ${state}`}
            >
              <span>{injuryName(id)}</span>
              {picked && id === q.answer && <span className="text-xs font-medium text-atlas-teal">Correct</span>}
              {picked === id && id !== q.answer && <span className="text-xs font-medium text-atlas-artery">Your answer</span>}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className="space-y-3" role="status">
          <p className="leading-relaxed text-atlas-ink">{q.why}</p>
          <div className="flex gap-3">
            {[q.answer, other].map((id) => {
              const numb = numbSkinFor(id);
              const name = injuryName(id);
              return <Limb key={id} chart={chart} view={view} by={numb?.by ?? 'nerve'} plain lit={numb?.areas ?? []} heading={numb?.areas.length ? `${name}, ${view}` : `${name}, no numb skin`} />;
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setPicked(null);
              setIndex((i) => i + 1);
            }}
            className="rounded-md bg-atlas-ochre px-3 py-2 text-sm font-medium text-white"
          >
            {index + 1 < cases.length ? 'Next case' : 'See your score'}
          </button>
        </div>
      )}
    </div>
  );
}

/** The skin chart under a nerve map: what a cut makes numb, and which cut numbs a patch. */
export function SkinChart({
  chart,
  lesionId,
  defaultLesionId,
  picks,
  mode: chosenMode,
  openingRoot,
  onChangeMode,
  onChangeUnlit,
  onSelectLesion,
}: {
  chart: LimbSkin;
  lesionId: string;
  defaultLesionId: string;
  /** Goes up each time an injury is chosen in the panel, even the one already chosen. */
  picks: number;
  mode: SkinChartMode;
  /** From a link that compares this root with the chosen nerve. */
  openingRoot?: string;
  onChangeMode: (mode: SkinChartMode) => void;
  /** True as each quiz case starts and for an area with no nerve on the map, then false. Must be stable. */
  onChangeUnlit: (unlit: boolean) => void;
  onSelectLesion: (lesionId: string) => void;
}) {
  // The panel keeps the view from one region to the next, but the trunk has only the one
  const mode = chart.nerves.length ? chosenMode : 'root';
  const naturalMode = (skin: NumbSkin | null) => (chart.nerves.length ? skin?.by ?? 'nerve' : 'root');
  // An area with no injury on the map (C4, S3, sural) is lit here only; null lights the injury's skin
  const [extra, setExtra] = useState<string | null>(null);
  // Until something is chosen the whole map shows in colour
  const [showAll, setShowAll] = useState(lesionId === defaultLesionId);
  const [compareView, setCompareView] = useState<LimbView>('front');
  const opensOnPair = openingRoot !== undefined && chart.compareNerves.includes(lesionId) && chart.roots.some((r) => r.lesionId === openingRoot);
  const [pair, setPair] = useState(opensOnPair ? { root: openingRoot!, nerve: lesionId } : chart.firstPair);
  // What the chart last answered to, so a repeated effect changes nothing
  const seen = useRef<string | null>(null);
  const isRoot = isRootInjury(lesionId);
  const comparable = isRoot || chart.compareNerves.includes(lesionId);
  const comparePicked = () => setPair((p) => (isRoot ? { ...p, root: lesionId } : { ...p, nerve: lesionId }));
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const now = `${lesionId} ${picks}`;
    const before = seen.current;
    seen.current = now;
    if (before === now) return;
    if (before === null) {
      if (lesionId !== defaultLesionId && !opensOnPair) onChangeMode(naturalMode(numbSkinFor(lesionId)));
      return;
    }
    setExtra(null);
    setShowAll(false);
    if (modeRef.current === 'quiz') return;
    if (modeRef.current === 'compare' && comparable) return comparePicked();
    onChangeMode(naturalMode(numbSkinFor(lesionId)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesionId, picks]);

  // Such an area has no nerve on the map, so the one chosen before must not look like its answer
  const extraShown = extra !== null && (mode === 'root' || mode === 'nerve');
  useEffect(() => {
    if (!extraShown) return;
    onChangeUnlit(true);
    return () => onChangeUnlit(false);
  }, [extraShown, onChangeUnlit]);

  const skin = numbSkinFor(lesionId);
  const node = getRegionalLesionById(lesionId);
  const by = mode === 'nerve' ? 'nerve' : 'root';
  // The other tab shows its whole map: the chosen injury has no areas on it
  const lit = showAll ? null : extra ? [extra] : skin && skin.by === by ? skin.areas : null;

  const pick = (id: string) => {
    const target = (by === 'root' ? chart.roots : chart.nerves).find((a) => a.id === id)?.lesionId;
    if (target) return onSelectLesion(target);
    setShowAll(false);
    setExtra(id);
  };

  const extraArea = extra ? [...chart.roots, ...chart.nerves].find((a) => a.id === extra) : null;

  return (
    <section aria-label="Skin chart" className="rounded-lg border border-atlas-border bg-atlas-panel p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-serif font-semibold text-atlas-ink">Skin chart, {chart.title}</h3>
        {!chart.checked && (
          <span className="rounded border border-atlas-ochre/60 bg-atlas-panel px-1.5 py-0.5 text-[11px] font-medium text-atlas-ochreLink">
            Not yet checked by a doctor
          </span>
        )}
      </div>
      {chart.nerves.length > 0 && <div className="flex rounded-md border border-atlas-border bg-atlas-panelSoft p-0.5" role="group" aria-label="Skin chart view">
        {MODES.map(([id, name]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => {
              if (id === 'compare' && !showAll && comparable) comparePicked();
              onChangeMode(id);
            }}
            className={`flex-1 rounded px-2 py-1.5 text-xs font-medium transition-colors ${mode === id ? 'bg-atlas-panel text-atlas-ink shadow-sm' : 'text-atlas-muted hover:text-atlas-ink'}`}
          >
            {name}
          </button>
        ))}
      </div>}

      {(mode === 'root' || mode === 'nerve') && (
        <>
          <div className="flex flex-wrap gap-3">
            {chart.views.map((v) => <Limb key={v.id} chart={chart} view={v.id} by={by} lit={lit} heading={v.name} onPick={pick} />)}
          </div>
          <div className="space-y-1.5 text-xs leading-relaxed text-atlas-muted" aria-live="polite">
            {!lit ? (
              <p>{chart.hint ?? `Tap a patch of skin to see its ${by}, or cut a nerve in the diagram above to see what goes numb.`}</p>
            ) : (
              <>
                {extraArea ? (
                  <p>
                    <strong className="text-atlas-ink">{extraArea.name}:</strong> {extraArea.skin} {chart.outside}
                  </p>
                ) : (
                  <p>
                    <strong className="text-atlas-ink">{node?.label}:</strong>{' '}
                    {lit.length === 0 ? 'no skin to colour. ' : ''}
                    {node?.sensoryDeficit}
                  </p>
                )}
                {!extra && skin?.note && <p>{skin.note}</p>}
                <button type="button" onClick={() => { setShowAll(true); setExtra(null); }} className="font-medium text-atlas-ochreLink underline underline-offset-2">
                  Show all areas
                </button>
              </>
            )}
          </div>
        </>
      )}

      {mode === 'compare' && (
        <>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1 text-atlas-muted">
              <span>Root</span>
              <select value={pair.root} onChange={(e) => onSelectLesion(e.target.value)} className="w-full rounded-md border border-atlas-border bg-atlas-panel px-2 py-1.5 text-atlas-ink">
                {chart.roots.filter((a) => a.lesionId).map((a) => <option key={a.id} value={a.lesionId}>{a.name}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-atlas-muted">
              <span>Nerve</span>
              <select value={pair.nerve} onChange={(e) => onSelectLesion(e.target.value)} className="w-full rounded-md border border-atlas-border bg-atlas-panel px-2 py-1.5 text-atlas-ink">
                {chart.compareNerves.map((id) => <option key={id} value={id}>{getRegionalLesionById(id)!.shortLabel}</option>)}
              </select>
            </label>
          </div>
          <div className="flex justify-center gap-1.5" role="group" aria-label="Side shown">
            {chart.views.map((v) => (
              <button key={v.id} type="button" aria-pressed={compareView === v.id} onClick={() => setCompareView(v.id)} className={`rounded-md border px-3 py-1 text-xs font-medium ${compareView === v.id ? 'border-atlas-ochre bg-atlas-panelSoft text-atlas-ink' : 'border-atlas-border text-atlas-muted'}`}>
                {v.name}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Limb
              chart={chart}
              view={compareView}
              by="root"
              plain
              lit={litFor(pair.root)}
              heading={injuryName(pair.root)}
              onPick={(id) => { const l = chart.roots.find((r) => r.id === id)?.lesionId; if (l) onSelectLesion(l); }}
            />
            <Limb
              chart={chart}
              view={compareView}
              by="nerve"
              plain
              lit={litFor(pair.nerve)}
              heading={injuryName(pair.nerve)}
              onPick={(id) => { const l = chart.nerves.find((n) => n.id === id)?.lesionId; if (l && chart.compareNerves.includes(l)) onSelectLesion(l); }}
            />
          </div>
          <CompareFacts rootId={pair.root} nerveId={pair.nerve} />
        </>
      )}

      {mode === 'quiz' && <RootOrNerveQuiz chart={chart} onChangeUnlit={onChangeUnlit} />}

      <details className="text-xs text-atlas-muted">
        <summary className="cursor-pointer font-medium">Where the areas come from</summary>
        <div className="mt-1.5 space-y-1.5">
          <p>{chart.about}</p>
          <SourceList sources={[chart.sources]} />
        </div>
      </details>
    </section>
  );
}
