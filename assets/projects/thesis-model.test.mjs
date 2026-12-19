import test from 'node:test';
import assert from 'node:assert/strict';
import { atoms, hessianProduct, mode, passes } from './thesis-model.js';

test('three disjoint probes recover the free chain Hessian exactly', () => {
  const matrix = atoms.map(() => atoms.map(() => 0));
  assert.equal(passes.length, 3);
  for (const { entries, response } of passes) {
    const rows = new Set();
    for (const { row, col, value } of entries) {
      assert.ok(!rows.has(row));
      rows.add(row);
      assert.equal(response[row], value);
      matrix[row][col] = value;
    }
  }
  for (const i of atoms) {
    for (const j of atoms) {
      const springs = i === 0 || i === atoms.length - 1 ? 1 : 2;
      assert.equal(matrix[i][j], i === j ? springs : Math.abs(i - j) === 1 ? -1 : 0);
    }
  }
});

test('the translation and all five vibrations solve H u = ω² u', () => {
  assert.equal(mode(0).eigenvalue, 0);
  for (const k of atoms) {
    const { shape, omega, eigenvalue } = mode(k);
    if (k > 0) assert.ok(omega > mode(k - 1).omega);
    assert.equal(eigenvalue, omega ** 2);
    hessianProduct(shape).forEach((value, i) => {
      assert.ok(Math.abs(value - eigenvalue * shape[i]) < 1e-12);
    });
  }
});
