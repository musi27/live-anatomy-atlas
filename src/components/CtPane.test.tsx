// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { CtScan } from '../lib/ctScan';
import { CtPane } from './CtPane';

const context = new Proxy({}, { get: (_, key) => (key === 'measureText' ? () => ({ width: 10 }) : key === 'createImageData' ? (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }) : () => undefined), set: () => true });

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  vi.stubGlobal('Path2D', class { moveTo() {} lineTo() {} closePath() {} });
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(context as never);
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const none = () => undefined;
const scan = {
  size: [8, 8, 2], crop: [[0, 7], [0, 7], [0, 1]], mm: 1, hu: [-1000, 1000], code: [0, 255], level: ['T9', 'T9'],
  grey: new Uint8Array(128).fill(200), label: new Uint8Array(128).fill(1),
  labels: [{ name: 'Heart', note: '', byLevel: false, best: [4, 4, 1], area: [16, 16, 64], lo: [0, 0, 0], hi: [7, 7, 1], parts: [] }],
} as unknown as CtScan;

it('opens with a scan that is already loaded, as on coming back to the CT', () => {
  render(
    <CtPane scan={scan} failed={false} onRetry={none} names={['Heart']} ctWindow="soft" onChangeWindow={none} axis="axial" index={1}
      selectedMeshes={new Set()} selectedName={null} hoveredMesh={null} onPick={none} onHover={none} onGoTo={none} onScroll={none} onGoToCovered={none} />
  );
  expect(screen.getByRole('region', { name: 'CT scan' })).toBeTruthy();
});

it('shows the whole scan and every close-up in one row, with the open one marked', () => {
  const onPickCloseUp = vi.fn();
  render(
    <CtPane scan={scan} failed={false} onRetry={none} names={['Heart']} ctWindow="soft" onChangeWindow={none} axis="axial" index={1}
      mriTitle="Real MRI" closeUp={1} closeUpButtons={[['Shoulder', 'Whole arm'], ['Elbow', 'Whole arm']]} onPickCloseUp={onPickCloseUp}
      selectedMeshes={new Set()} selectedName={null} hoveredMesh={null} onPick={none} onHover={none} onGoTo={none} onScroll={none} onGoToCovered={none} />
  );
  const parts = within(screen.getByRole('group', { name: 'Part shown' })).getAllByRole('button');
  expect(parts.map((b) => [b.textContent, b.getAttribute('aria-pressed')])).toEqual([['Whole arm', 'false'], ['Shoulder', 'true'], ['Elbow', 'false']]);
  parts.forEach((b) => fireEvent.click(b));
  expect(onPickCloseUp.mock.calls).toEqual([[0], [2]]);
});

/** Opens the pane at a size, as the browser would report it. */
function openAt(width: number, height: number) {
  vi.stubGlobal('ResizeObserver', class { constructor(private tell: () => void) {} observe() { this.tell(); } disconnect() {} });
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(width);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(height);
  render(
    <CtPane scan={scan} failed={false} onRetry={none} names={['Heart']} ctWindow="soft" onChangeWindow={none} axis="axial" index={1} map={<i data-testid="map" />}
      selectedMeshes={new Set()} selectedName={null} hoveredMesh={null} onPick={none} onHover={none} onGoTo={none} onScroll={none} onGoToCovered={none} />
  );
}

it('folds the menus into one button where the pane is low, and still says the outlines may be wrong', () => {
  openAt(352, 252);
  expect(screen.queryByRole('combobox', { name: 'Scan contrast' })).toBeNull();
  expect(screen.queryByTestId('map')).toBeNull();
  expect(screen.getByText(/outlines may be wrong/)).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Scan options' }));
  expect(screen.getByRole('combobox', { name: 'Scan contrast' })).toBeTruthy();
  expect(screen.getByRole('combobox', { name: 'Outlines' })).toBeTruthy();
});

it('shows the small figure and the menus where the pane is tall', () => {
  openAt(402, 495);
  expect(screen.getByTestId('map')).toBeTruthy();
  expect(screen.getByRole('combobox', { name: 'Scan contrast' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Scan options' })).toBeNull();
});
