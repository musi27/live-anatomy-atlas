import { describe, expect, it, vi } from 'vitest';
import { buildShareableUrl, parseViewFromUrl } from './urlState';
import { getSelectedSide, isSameSelection } from './anatomyGraph';

const share = (side?: 'l' | 'r') => {
  vi.stubGlobal('window', { location: { origin: 'http://localhost', pathname: '/', search: '' } });
  return buildShareableUrl({
    selection: [{ kind: 'structure', id: 'brachioradialis', side }],
    scope: 'whole-body',
    visibleLayers: {} as never,
    showAttachments: false,
    isolated: false,
    slice: null,
    camera: null,
  });
};

describe('selected side', () => {
  it('is kept in a shared link', () => {
    const open = (url: string) => parseViewFromUrl(new URL(url).search).selection;
    expect(open(share('r'))).toEqual([{ kind: 'structure', id: 'brachioradialis', side: 'r' }]);
    expect(open(share())).toEqual([{ kind: 'structure', id: 'brachioradialis' }]);
  });

  it('comes from the name of a part without facts', () => {
    expect(getSelectedSide({ kind: 'mesh', name: 'Subscapular vein.r' })).toBe('r');
    expect(getSelectedSide({ kind: 'mesh', name: 'Manubrium' })).toBeUndefined();
  });

  it('does not make left and right different selections', () => {
    const left = { kind: 'structure', id: 'brachioradialis', side: 'l' } as const;
    expect(isSameSelection(left, { ...left, side: 'r' })).toBe(true);
  });
});

describe('scans in a shared link', () => {
  const link = (slice: object, scope: 'thorax' | 'whole-body') => {
    vi.stubGlobal('window', { location: { origin: 'http://localhost', pathname: '/', search: '' } });
    const url = buildShareableUrl({
      selection: [], scope, visibleLayers: {} as never, showAttachments: false, isolated: false, camera: null,
      slice: { axis: 'axial', position: 1.2, flipped: false, flat: true, thick: false, ct: true, ...slice },
    });
    return parseViewFromUrl(new URL(url).search).slice;
  };

  it('keeps the CT, the MRI or both', () => {
    expect(link({ bothScans: true }, 'thorax')).toMatchObject({ ct: true, bothScans: true });
    expect(link({ mri: true }, 'thorax')).toMatchObject({ ct: true, mri: true });
    expect(link({}, 'thorax')?.bothScans).toBeUndefined();
  });

  it('is the CT alone where there is no MRI', () => {
    expect(link({ bothScans: true }, 'whole-body')).toMatchObject({ ct: true });
    expect(link({ bothScans: true }, 'whole-body')?.bothScans).toBeUndefined();
  });
});

describe('the tab in a link', () => {
  it('opens the nerve map, its skin chart or the quiz', () => {
    expect(parseViewFromUrl('?tab=nerves')).toEqual({ tab: 'nerve-map' });
    expect(parseViewFromUrl('?tab=skin')).toEqual({ tab: 'nerve-map', skinChart: {} });
    expect(parseViewFromUrl('?tab=skin&root=C6')).toEqual({ tab: 'nerve-map', skinChart: { root: 'root-c6' } });
    expect(parseViewFromUrl('?tab=quiz')).toEqual({ tab: 'quiz' });
  });

  it('ignores an unknown tab and tracking tags', () => {
    expect(parseViewFromUrl('?tab=nope&utm_source=instagram&utm_content=bio')).toEqual({});
  });
});
