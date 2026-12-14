export const COLS = 49;
export const ROWS = 27;
export const CELL = 0.28;
export const DT = 1 / 30;
export const FEED_HALF_COLS = 6;
export const FEED_HALF_ROWS = 2;

const CX = (COLS - 1) / 2;
const CZ = (ROWS - 1) / 2;
const AREA = CELL * CELL;
const FEED_CELLS = (2 * FEED_HALF_COLS + 1) * (2 * FEED_HALF_ROWS + 1);
const BASE_FLOW = 0.42; // volume / second, matched inlet and total outlet capacity
const OUTLET_DEPTH = BASE_FLOW * DT / (COLS * AREA);
export const REPOSE_SLOPE = Math.tan(32 * Math.PI / 180);
const DROP = REPOSE_SLOPE * CELL;
const DIAGONAL_DROP = DROP * Math.SQRT2;

// heights[z][x] are cell-average depths; z increases toward the open long edge.
export function createGrainBed({ empty = false } = {}) {
  const heights = Array.from({ length: ROWS }, (_, z) => {
    if (empty) return new Float64Array(COLS);
    return Float64Array.from({ length: COLS }, (_, x) => {
      const dx = Math.max(0, Math.abs(x - CX) - FEED_HALF_COLS);
      const dz = Math.max(0, Math.abs(z - CZ) - FEED_HALF_ROWS);
      return Math.max(0.55, 3.8 - DROP * Math.hypot(dx, dz));
    });
  });
  const delta = Array.from({ length: ROWS }, () => new Float64Array(COLS));

  function exchange(z, x, nz, nx, limit) {
    const diff = heights[z][x] - heights[nz][nx];
    if (Math.abs(diff) <= limit) return;
    // Each cell has at most eight neighbors: even simultaneous outflows cannot
    // spend more than its depth. Using the same snapshot avoids sweep-order bias.
    const flux = (diff - Math.sign(diff) * limit) / 8;
    delta[z][x] -= flux;
    delta[nz][nx] += flux;
  }

  function relax() {
    for (const row of delta) row.fill(0);
    for (let z = 0; z < ROWS; z++) {
      for (let x = 0; x < COLS; x++) {
        // Visit each interior pair once; no virtual neighbors beyond the walls.
        if (x + 1 < COLS) exchange(z, x, z, x + 1, DROP);
        if (z + 1 === ROWS) continue;
        exchange(z, x, z + 1, x, DROP);
        if (x > 0) exchange(z, x, z + 1, x - 1, DIAGONAL_DROP);
        if (x + 1 < COLS) exchange(z, x, z + 1, x + 1, DIAGONAL_DROP);
      }
    }
    for (let z = 0; z < ROWS; z++) {
      for (let x = 0; x < COLS; x++) heights[z][x] += delta[z][x];
    }
  }

  function step(feedScale = 1, outletScale = 1) {
    if (!Number.isFinite(feedScale) || feedScale < 0) throw new RangeError('feedScale must be finite and nonnegative');
    if (!Number.isFinite(outletScale) || outletScale < 0) throw new RangeError('outletScale must be finite and nonnegative');
    const added = BASE_FLOW * DT * feedScale;
    const depth = added / (FEED_CELLS * AREA);
    for (let z = CZ - FEED_HALF_ROWS; z <= CZ + FEED_HALF_ROWS; z++) {
      for (let x = CX - FEED_HALF_COLS; x <= CX + FEED_HALF_COLS; x++) heights[z][x] += depth;
    }

    const outlet = heights[ROWS - 1];
    const outletDepth = OUTLET_DEPTH * outletScale;
    let removedDepth = 0;
    for (let x = 0; x < COLS; x++) {
      const take = Math.min(outlet[x], outletDepth);
      outlet[x] -= take;
      removedDepth += take;
    }
    for (let pass = 0; pass < 3; pass++) relax();
    return { added, removed: removedDepth * AREA };
  }

  return { heights, step };
}
