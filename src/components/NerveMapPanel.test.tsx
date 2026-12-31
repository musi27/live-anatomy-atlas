// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { getLesionNodesForRegion, NERVE_MAP_REGIONS } from '../data/regionalNerveMaps';
import { NerveMapPanel } from './NerveMapPanel';

afterEach(cleanup);

const LIT = '#C98508';
const noop = () => undefined;

function litSciaticRoots(lesionId: string): string[] {
  const { container } = render(
    <NerveMapPanel region="lower-limbs" selectedLesionId={lesionId} unlit={false} onChangeUnlit={noop} onChangeRegion={noop} onSelectLesion={noop} onInspectStructure={noop} />
  );
  const lines = [...container.querySelectorAll('[data-sciatic-root]')];
  expect(lines).toHaveLength(5);
  return lines
    .filter((l) => l.getAttribute('stroke') === LIT)
    .map((l) => l.getAttribute('data-sciatic-root')!.toUpperCase())
    .sort();
}

it.each(getLesionNodesForRegion('lower-limbs').map((n) => [n.id, n] as const))(
  'lights only the roots of %s on the way to the sciatic nerve',
  (id, node) => {
    const expected = node.activeSegments.includes('t-sci') ? node.roots.split(', ').sort() : [];
    expect(litSciaticRoots(id)).toEqual(expected);
  }
);

it.each(NERVE_MAP_REGIONS.map((r) => r.id))('keeps the column headings of the %s map apart', (region) => {
  const { container } = render(
    <NerveMapPanel region={region} selectedLesionId="" unlit={false} onChangeUnlit={noop} onChangeRegion={noop} onSelectLesion={noop} onInspectStructure={noop} />
  );
  const headings = [...container.querySelector('svg[aria-label^="Interactive"] > g')!.querySelectorAll('text')].map((t) => ({
    text: t.textContent!,
    from: Number(t.getAttribute('x')),
  }));
  expect(headings.length).toBeGreaterThan(1);
  // The page's font is about half as wide as it is tall. jsdom cannot measure text
  headings.slice(1).forEach((next, i) => expect(next.from - headings[i].from, headings[i].text).toBeGreaterThan(headings[i].text.length * 6.5));
});

it.each(NERVE_MAP_REGIONS.map((r) => r.id))('has a point on the %s diagram for every injury', (region) => {
  const { container } = render(
    <NerveMapPanel region={region} selectedLesionId="" unlit={false} onChangeUnlit={noop} onChangeRegion={noop} onSelectLesion={noop} onInspectStructure={noop} />
  );
  const points = [...container.querySelectorAll('[data-lesion]')];
  expect(points.map((p) => p.getAttribute('data-lesion')).sort()).toEqual(getLesionNodesForRegion(region).map((n) => n.id).sort());
  for (const p of points) {
    expect(p.getAttribute('tabindex')).toBe('0');
    expect(p.getAttribute('aria-label')).toMatch(/^Simulate lesion at .{2,}/);
  }
});

const openSkinChart = (nerve: string, root?: string) => {
  // jsdom has no scrolling
  Element.prototype.scrollIntoView = noop;
  return render(
    <NerveMapPanel region="upper-limb" selectedLesionId={nerve} unlit={false} skinChartOpening={{ root }} onChangeUnlit={noop} onChangeRegion={noop} onSelectLesion={noop} onInspectStructure={noop} />
  );
};

it('opens on the root and nerve a link compares', () => {
  const { container } = openSkinChart('ulnar-nerve', 'root-c8');
  const chosen = [...container.querySelectorAll('section[aria-label="Skin chart"] select')].map((s) => (s as HTMLSelectElement).value);
  expect(chosen).toEqual(['root-c8', 'ulnar-nerve']);
  expect(container.querySelector('section[aria-label="Skin chart"]')!.closest('[hidden]')).toBeNull();
});

it('falls back to a pair it knows when a link names an unknown root', () => {
  const { container } = openSkinChart('ulnar-nerve', 'root-x9');
  expect(container.textContent).not.toContain('undefined');
});
