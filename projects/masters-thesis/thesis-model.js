// Free chain, one displacement per atom, unit masses and spring constants.
export const atoms = [0, 1, 2, 3, 4, 5];
export const groups = [[1, 4], [0, 3], [2, 5]];

// For E = ½ Σ (x[i+1] − x[i])² the gradient adds opposite contributions
// at the two ends of each spring. Its directional derivative has the same
// form with x replaced by v. No dense Hessian is needed for this product.
export function hessianProduct(v) {
  const result = atoms.map(() => 0);
  for (let i = 0; i < atoms.length - 1; i++) {
    const change = v[i + 1] - v[i];
    result[i] -= change;
    result[i + 1] += change;
  }
  return result;
}

export const passes = groups.map(columns => {
  const seed = atoms.map(i => Number(columns.includes(i)));
  const response = hessianProduct(seed);
  // Each row touches at most one selected column in the three-diagonal band.
  const entries = [];
  for (const col of columns) {
    for (const row of atoms) {
      if (Math.abs(row - col) <= 1) entries.push({ row, col, value: response[row] });
    }
  }
  return { columns, seed, response, entries };
});

// Closed-form normal modes for free ends. Mode zero translates the chain.
export function mode(k) {
  const phase = k * Math.PI / atoms.length;
  const omega = 2 * Math.sin(phase / 2);
  const shape = atoms.map(i => Math.cos((i + 0.5) * phase));
  return { shape, omega, eigenvalue: omega ** 2 };
}
