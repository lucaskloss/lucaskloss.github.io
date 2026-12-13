export const CELL_LENGTH = 25.832; // Å
export const METHANE_COUNT = 50;
const HALF_CELL = CELL_LENGTH / 2;

// Independent sites from the IRMOF-1 CIF in RASPA2 (linked on the project page).
const SITES = [
  ["Zn", 0.2934, 0.2066, 0.2066],
  ["O", 0.25, 0.25, 0.25],
  ["O", 0.2819, 0.2181, 0.134],
  ["C", 0.25, 0.25, 0.1113],
  ["C", 0.25, 0.25, 0.0538],
  ["C", 0.2829, 0.2171, 0.0269],
  ["H", 0.3049, 0.1951, 0.0448],
];
const CENTERING = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
const PERMUTATIONS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

export function frameworkAtoms() {
  const atoms = new Map();
  // Fm-3m: signed permutations and face-centering translations.
  for (const [element, ...site] of SITES) {
    for (const axes of PERMUTATIONS) {
      for (let signs = 0; signs < 8; signs++) {
        for (const shift of CENTERING) {
          const position = axes.map((axis, i) => {
            const value = site[axis] * (signs & (1 << i) ? -1 : 1) + shift[i];
            return (Math.round((value - Math.floor(value)) * 10000) / 10000 - 0.5) * CELL_LENGTH;
          });
          atoms.set(`${element}:${position.join(",")}`, { element, position });
        }
      }
    }
  }
  return [...atoms.values()];
}

const wrap = (value) => value - CELL_LENGTH * Math.floor((value + HALF_CELL) / CELL_LENGTH);
const BOND_CUTOFF = { "C-C": 1.62, "C-H": 1.22, "C-O": 1.46, "O-Zn": 2.18 };

export function* frameworkBonds(atoms) {
  for (const [i, a] of atoms.entries()) {
    for (let j = i + 1; j < atoms.length; j++) {
      const b = atoms[j];
      const cutoff = BOND_CUTOFF[[a.element, b.element].sort().join("-")];
      if (!cutoff) continue;
      const delta = b.position.map((value, axis) => wrap(value - a.position[axis]));
      if (Math.hypot(...delta) > cutoff) continue;

      // Split a bond at each cell face it crosses, then draw its pieces inside the box.
      const cuts = [0, 1];
      for (const [axis, step] of delta.entries()) {
        if (step === 0) continue;
        const t = (Math.sign(step) * HALF_CELL - a.position[axis]) / step;
        if (t > 0 && t < 1) cuts.push(t);
      }
      cuts.sort((x, y) => x - y);
      for (let k = 1; k < cuts.length; k++) {
        const from = cuts[k - 1];
        const to = cuts[k];
        if (to - from < 1e-8) continue;
        const midpoint = (from + to) / 2;
        const start = a.position.map((value, axis) => wrap(value + delta[axis] * midpoint) - delta[axis] * (to - from) / 2);
        yield [start, start.map((value, axis) => value + delta[axis] * (to - from))];
      }
    }
  }
}

const EXCLUSION_SQUARED = { Zn: 2.1 ** 2, O: 1.87 ** 2, C: 1.85 ** 2, H: 1.6 ** 2 };

export function poreIsClear([x, y, z], atoms) {
  for (const { element, position: [ax, ay, az] } of atoms) {
    const dx = wrap(x - ax);
    const dy = wrap(y - ay);
    const dz = wrap(z - az);
    if (dx * dx + dy * dy + dz * dz < EXCLUSION_SQUARED[element]) return false;
  }
  return true;
}

function direction(random) {
  const z = 2 * random() - 1;
  const azimuth = 2 * Math.PI * random();
  const r = Math.sqrt(1 - z * z);
  return [r * Math.cos(azimuth), r * Math.sin(azimuth), z];
}

export function methaneSwarm(atoms, random = Math.random) {
  const molecules = [];
  for (let attempt = 0; attempt < 5000 && molecules.length < METHANE_COUNT; attempt++) {
    const position = Array.from({ length: 3 }, () => (random() - 0.5) * CELL_LENGTH);
    if (!poreIsClear(position, atoms)) continue;
    if (molecules.some((molecule) => Math.hypot(...molecule.position.map((v, axis) => wrap(v - position[axis]))) < 2.1)) continue;
    molecules.push({
      position,
      heading: direction(random),
      speed: 1.8 + 2.2 * random(),
      turnIn: 0.5 + 1.5 * random(),
      spin: direction(random),
      angle: random() * 2 * Math.PI,
      spinRate: 0.6 + 1.5 * random(),
    });
  }
  if (molecules.length !== METHANE_COUNT) throw new Error("Not enough room to place the methane molecules.");

  function advance(seconds) {
    for (const molecule of molecules) {
      molecule.turnIn -= seconds;
      if (molecule.turnIn <= 0) {
        const drift = direction(random);
        const heading = molecule.heading.map((value, axis) => value + 0.75 * drift[axis]);
        const length = Math.hypot(...heading);
        molecule.heading = heading.map((value) => value / length);
        molecule.turnIn = 0.5 + 1.5 * random();
      }
      const step = molecule.speed * seconds;
      const next = molecule.position.map((value, axis) => wrap(value + molecule.heading[axis] * step));
      if (poreIsClear(next, atoms)) {
        molecule.position = next;
      } else {
        molecule.heading = direction(random);
      }
      molecule.angle += molecule.spinRate * seconds;
    }
  }

  return { molecules, advance };
}
