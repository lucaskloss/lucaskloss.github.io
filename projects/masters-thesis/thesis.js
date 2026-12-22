import { atoms, mode, passes } from './thesis-model.js';

const heads = document.querySelector('#heads');
const messages = document.querySelectorAll('.messages path');
const weights = document.querySelectorAll('.weights meter');
const examples = [[60, 30, 10], [15, 25, 60]];

heads.querySelectorAll('button').forEach((button, head) => {
  button.addEventListener('click', () => {
    heads.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    examples[head].forEach((weight, i) => {
      messages[i].setAttribute('stroke-width', 1 + weight / 9);
      weights[i].value = weight;
      weights[i].nextElementSibling.textContent = `${weight}%`;
    });
  });
});
heads.hidden = false;

function label(text, className) {
  const span = document.createElement('span');
  span.textContent = text;
  span.className = className;
  return span;
}

const sparse = document.querySelector('#sparse-demo');
const passButtons = sparse.querySelectorAll('[data-pass]');
const play = document.querySelector('#play-passes');
const matrix = sparse.querySelector('.matrix');
let timer;
let current = 0;

function showPass(index) {
  current = index;
  sparse.dataset.group = index;
  const { columns, seed, response } = passes[index];
  const pair = columns.map(i => i + 1).join(' and ');
  const recovered = passes.slice(0, index + 1).flatMap(pass => pass.entries);
  const cells = [label('', 'corner')];
  for (const col of atoms) cells.push(label(col + 1, seed[col] ? 'current' : ''));
  for (const row of atoms) {
    cells.push(label(row + 1, ''));
    for (const col of atoms) {
      const entry = recovered.find(item => item.row === row && item.col === col);
      if (entry) {
        const cell = label(entry.value, seed[col] ? 'active' : 'known');
        cell.dataset.group = passes.findIndex(pass => pass.columns.includes(col));
        cells.push(cell);
      } else {
        cells.push(label(Math.abs(row - col) <= 1 ? '·' : '', 'cell'));
      }
    }
  }
  matrix.replaceChildren(...cells);
  matrix.setAttribute('aria-label', `Six by six Hessian. Columns ${pair} highlighted. ${recovered.length} of 16 nonzero entries recovered.`);
  sparse.querySelector('.chain').replaceChildren(...atoms.map(i => label(i + 1, seed[i] ? 'selected' : '')));
  document.querySelector('#pass-title').textContent = `Probe atoms ${pair}`;
  document.querySelector('#seed').textContent = `[${seed.join(', ')}]`;
  document.querySelector('#response').textContent = `[${response.join(', ')}]`;
  document.querySelector('#pass-caption').textContent = [
    'Pass 1 of 3. Read the first three response values into column 2 and the last three into column 5. Dots mark entries still to find. Blank cells are known zeros.',
    'Pass 2 of 3. Atom 1 has just one spring, so its column has two entries. Atom 4 has two springs, so its column has three. Row 6 is unaffected.',
    'Pass 3 of 3. Columns 3 and 6 complete the matrix. Three products recover all 16 nonzero entries; the other 20 are zero because the springs only link neighbors.',
  ][index];
  passButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
}

function stopPasses() {
  clearInterval(timer);
  timer = undefined;
  play.textContent = current === passes.length - 1 ? 'Replay passes' : 'Play passes';
}

passButtons.forEach((button, i) => {
  button.setAttribute('aria-label', `Show pass ${i + 1}`);
  button.addEventListener('click', () => {
    showPass(i);
    stopPasses();
  });
});
play.addEventListener('click', () => {
  if (timer) return stopPasses();
  if (current === passes.length - 1) showPass(0);
  play.textContent = 'Pause passes';
  timer = setInterval(() => {
    showPass(current + 1);
    if (current === passes.length - 1) stopPasses();
  }, 3500);
});
showPass(0);
sparse.hidden = false;

const vibration = document.querySelector('#mode-demo');
const select = document.querySelector('#mode');
const motion = document.querySelector('#motion');
function showMode() {
  const { shape, omega, eigenvalue } = mode(Number(select.value));
  const chain = vibration.querySelector('.chain');
  // Each alternating CSS iteration takes half a period. Slow down time uniformly.
  chain.style.setProperty('--period', `${1.6 / omega}s`);
  chain.replaceChildren(...shape.map((amplitude, i) => {
    const atom = label(i + 1, '');
    atom.style.setProperty('--shift', `${amplitude * 24}%`);
    return atom;
  }));
  document.querySelector('#frequency').textContent = `λ = ${eigenvalue.toFixed(3)} · ω = ${omega.toFixed(3)}`;
}
for (const k of atoms.slice(1)) select.add(new Option(`Mode ${k}`, k));
select.addEventListener('change', showMode);
motion.addEventListener('click', () => {
  const playing = vibration.classList.toggle('playing');
  motion.textContent = playing ? 'Pause motion' : 'Play motion';
});
showMode();
vibration.hidden = false;
