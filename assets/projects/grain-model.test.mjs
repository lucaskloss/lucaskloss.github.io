import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COLS, ROWS, CELL, DT, FEED_HALF_COLS, FEED_HALF_ROWS, REPOSE_SLOPE, createGrainBed,
} from './grain-model.js';

const area = CELL * CELL;
const cx = (COLS - 1) / 2;
const cz = (ROWS - 1) / 2;
const close = (a, b, tolerance = 1e-10) => assert.ok(Math.abs(a - b) <= tolerance, `${a} != ${b}`);
const volume = h => h.reduce((v, row) => row.reduce((s, depth) => s + depth * area, v), 0);

test('one tick feeds only the central rectangle and withdraws equally along the positive-z edge', () => {
  for (const [feedScale, outletScale] of [[0.5, 2], [1, 1], [2, 0], [0, 0.5]]) {
    const { heights, step } = createGrainBed();
    heights.forEach(row => row.fill(1)); // Shallow differences isolate source and sink from relaxation.
    const { added, removed } = step(feedScale, outletScale);
    close(added, 0.42 * DT * feedScale);
    close(removed, 0.42 * DT * outletScale);
    const cells = (2 * FEED_HALF_COLS + 1) * (2 * FEED_HALF_ROWS + 1);
    for (let z = 0; z < ROWS; z++) {
      for (let x = 0; x < COLS; x++) {
        const fed = Math.abs(x - cx) <= FEED_HALF_COLS && Math.abs(z - cz) <= FEED_HALF_ROWS;
        close(heights[z][x], 1 + (fed ? added / (cells * area) : 0) - (z === ROWS - 1 ? removed / (COLS * area) : 0));
      }
    }
  }
});

test('an empty bed fills from the center before grain reaches the outlet', () => {
  const { heights, step } = createGrainBed({ empty: true });
  assert.equal(volume(heights), 0);
  const { added, removed } = step();
  assert.ok(added > 0);
  assert.equal(removed, 0);
  close(volume(heights), added);
  assert.ok(heights[cz][cx] > 0);
  assert.ok(heights[ROWS - 1].every(depth => depth === 0));
  let discharge = 0;
  for (let i = 0; i < 3000 && discharge === 0; i++) discharge = step().removed;
  assert.ok(discharge > 0);
});

test('zero feed: each outlet is capped locally and dry cells do not borrow capacity', () => {
  const { heights, step } = createGrainBed({ empty: true });
  const outlet = heights[ROWS - 1];
  const cap = 0.42 * DT / (COLS * area);
  outlet[0] = cap / 3;
  outlet[COLS - 1] = cap * 2;
  const { added, removed } = step(0);
  assert.equal(added, 0);
  close(removed, area * cap * (1 + 1 / 3));
  assert.equal(outlet[0], 0);
  close(outlet[COLS - 1], cap);
  step(0);
  assert.deepEqual(step(0), { added: 0, removed: 0 });
  assert.equal(volume(heights), 0);
});

test('a corner pile avalanches to repose without leaking, wrapping, or creeping below repose', () => {
  const { heights, step } = createGrainBed();
  heights.forEach(row => row.fill(0));
  heights[0][0] = 12;
  const initial = volume(heights);
  step(0);
  assert.ok(heights[0][0] < 12 && heights[1][1] > 0);
  for (let i = 0; i < 300; i++) step(0);
  close(volume(heights), initial);
  assert.equal(heights[0][COLS - 1], 0);
  assert.equal(heights[ROWS - 1][0], 0);
  for (let z = 0; z < ROWS; z++) {
    for (let x = 0; x < COLS; x++) {
      assert.ok(heights[z][x] >= 0);
      for (const [dx, dz] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) {
        const neighbor = heights[z + dz]?.[x + dx];
        if (neighbor !== undefined) assert.ok(Math.abs(heights[z][x] - neighbor) <= REPOSE_SLOPE * CELL * Math.hypot(dx, dz) + 1e-9);
      }
    }
  }
  heights.forEach(row => row.fill(0));
  heights[cz][cx] = 0.9 * REPOSE_SLOPE * CELL;
  step(0);
  assert.equal(heights[cz][cx], 0.9 * REPOSE_SLOPE * CELL);
});

test('loaded bed flows immediately and conserves volume as feed and discharge rates change', () => {
  const { heights, step } = createGrainBed();
  assert.equal(heights.length, ROWS);
  assert.ok(heights.every(row => row instanceof Float64Array && row.length === COLS));
  let expected = volume(heights);
  for (let i = 0; i < 1800; i++) {
    const feedScale = i < 600 ? 1 : i < 1200 ? 0 : 1.5;
    const outletScale = i < 400 ? 1 : i < 1000 ? 0 : 2;
    const { added, removed } = i === 0 ? step() : step(feedScale, outletScale);
    if (i === 0) close(removed, 0.42 * DT);
    assert.ok(removed >= 0 && removed <= 0.42 * DT * outletScale + 1e-12);
    expected += added - removed;
    if ((i + 1) % 60 === 0) {
      close(volume(heights), expected, 1e-8);
      assert.ok(heights.every(row => row.every(depth => Number.isFinite(depth) && depth >= 0)));
    }
  }
});
