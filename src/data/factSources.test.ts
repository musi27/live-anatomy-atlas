import { describe, expect, it } from 'vitest';
import { splitSources } from '../components/SourceList';
import { STRUCTURE_RECORDS } from '../lib/anatomyGraph';
import { BRACHIAL_PLEXUS_NODES } from './brachialPlexus';
import { ALL_LESION_NODES } from './regionalNerveMaps';
import FACT_SOURCES from './factSources.json';

const links = FACT_SOURCES as Record<string, string>;
const facts = STRUCTURE_RECORDS.flatMap((r) => [...r.facts, ...r.details].map((f) => ({ id: r.id, ...f })));
const checked = facts.filter((f) => f.reviewed_by?.startsWith('AI source check'));

describe('sources of the checked facts', () => {
  it('links every source to a page', () => {
    expect(checked.length).toBeGreaterThan(1400);
    for (const f of checked) for (const s of splitSources([f.source])) expect(links[s], `${f.id}: ${s}`).toMatch(/^https?:\/\//);
    for (const n of [...BRACHIAL_PLEXUS_NODES, ...ALL_LESION_NODES].filter((x) => x.status === 'draft' || x.id.startsWith('root-'))) for (const s of splitSources([n.source])) expect(links[s], `${n.id}: ${s}`).toBeDefined();
  });

  it('does not call an AI source check a review', () => {
    for (const f of checked) expect(f.status, f.id).toBe('draft');
  });

  it('gives gluteus maximus its own nerve, which the model has no part for', () => {
    const rec = STRUCTURE_RECORDS.find((r) => r.id === 'gluteus-maximus');
    expect(rec?.facts.filter((f) => f.relation === 'innervated_by')).toEqual([]);
    expect(rec?.details.find((d) => d.field === 'nerve_supply')?.text).toMatch(/^Inferior gluteal nerve/);
  });
});
