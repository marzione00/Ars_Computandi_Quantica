// BB84, with an eavesdropper who measures and sends again a fraction of the qubits.
// The bases have the names of the slides: 1 is {|0⟩, |1⟩}, H is {|+⟩, |−⟩}.
import { button, el, svg } from '../../common/dom.mjs';
import { it } from '../../common/i18n.mjs';
import { number, percent, whole } from '../../common/numbers.mjs';
import { random } from '../../circuit/run.mjs';
import { figures, options, slider } from './controls.mjs';

export function transmit({ size, taken, noise, seed }) {
  const next = random(seed);
  const coin = () => (next() < 0.5 ? 0 : 1);
  return Array.from({ length: size }, () => {
    const [bit, alice, bob] = [coin(), coin(), coin()];
    const eve = next() < taken ? coin() : null;
    // A measurement in the other basis gives a random result and prepares a new state.
    const carried = eve === null || eve === alice ? bit : coin();
    const basis = eve ?? alice;
    let read = bob === basis ? carried : coin();
    if (next() < noise) read ^= 1;
    return { bit, alice, eve, bob, read, kept: alice === bob };
  });
}
// The expected share of wrong bits among those kept.
export const expected = ({ taken, noise }) => taken / 4 + noise - (taken / 2) * noise;

export const title = 'BB84';
const BASES = ['1', 'H'];
const STATES = [
  ['|0⟩', '|1⟩'],
  ['|+⟩', '|−⟩'],
];
export function mount(host) {
  const set = { size: 256, taken: 0, noise: 0, seed: 5 };
  const table = el('div', {
    class: 'wide',
    tabindex: '0',
    role: 'region',
    'aria-label': it`Prime trasmissioni`,
  });
  const numbers = el('div');
  const verdict = el('p', { class: 'verdict' });
  const plot = el('div');
  const draw = () => {
    const rows = transmit(set);
    const kept = rows.filter(one => one.kept);
    const tested = kept.filter((_, i) => i % 4 === 0);
    const wrong = tested.filter(one => one.bit !== one.read).length;
    const first = rows.slice(0, 16);
    const line = (name, cell) =>
      el(
        'tr',
        {},
        el('th', { scope: 'row' }, name),
        first.map(one => {
          const [value, kind] = [cell(one)].flat();
          return el('td', { class: kind ?? '' }, value);
        }),
      );
    table.replaceChildren(
      el(
        'table',
        { class: 'signals' },
        el('caption', {}, it`Le prime sedici trasmissioni`),
        el(
          'tbody',
          {},
          line(it`Alice: bit`, one => String(one.bit)),
          line(it`Alice: base`, one => BASES[one.alice]),
          line(it`Stato inviato`, one => STATES[one.alice][one.bit]),
          set.taken
            ? line(it`Eve: base`, one =>
                one.eve === null ? '·' : [BASES[one.eve], one.eve === one.alice ? '' : 'hot'],
              )
            : null,
          line(it`Bob: base`, one => BASES[one.bob]),
          line(it`Bob: esito`, one => String(one.read)),
          line(it`Si conserva`, one =>
            one.kept
              ? [one.bit === one.read ? it`sì` : it`errore`, one.bit === one.read ? 'cool' : 'hot']
              : ['–', 'dim'],
          ),
        ),
      ),
    );
    const q = expected(set);
    numbers.replaceChildren(
      figures([
        [it`Trasmessi`, whole(set.size)],
        [it`Basi uguali`, whole(kept.length)],
        [it`Campione pubblico`, whole(tested.length)],
        [it`Errori nel campione`, `${wrong} (${percent(wrong / tested.length)})`, wrong ? 'hot' : 'cool'],
        [it`Errore atteso`, percent(q)],
        [it`Bit rimasti`, whole(kept.length - tested.length)],
      ]),
    );
    const unseen = (1 - q) ** tested.length;
    const rare = unseen < 1e-4 ? it`inferiore a 0,01%` : percent(unseen, 2);
    verdict.textContent = q
      ? it`Con questi valori la probabilità che un campione di ${tested.length} bit risulti privo di errori è ${rare}. La sola presenza degli errori non permette di stabilire se essi dipendano da un’intercettazione o dai difetti degli apparati, e per prudenza vengono attribuiti all’intercettazione.`
      : it`In assenza di errori e di intercettazioni i bit coincidono in tutte le posizioni in cui le basi sono uguali.`;
    plot.replaceChildren(chart(q));
  };
  host.replaceChildren(
    el(
      'p',
      {},
      it`L’esperimento simula il protocollo BB84. Per ciascun qubit Alice sceglie a caso un bit e una base, e Bob una base di lettura. Terminata la trasmissione i due confrontano le basi, conservano le posizioni in cui esse concordano e rendono pubblico un quarto dei bit corrispondenti, per stimare la frequenza degli errori.`,
    ),
    el(
      'div',
      { class: 'sliders' },
      slider({
        label: it`Qubit intercettati da Eve`,
        min: 0,
        max: 100,
        step: 5,
        value: 0,
        show: value => value + '%',
        change: value => {
          set.taken = value / 100;
          draw();
        },
      }),
      slider({
        label: it`Errori degli apparati`,
        min: 0,
        max: 10,
        step: 1,
        value: 0,
        show: value => value + '%',
        change: value => {
          set.noise = value / 100;
          draw();
        },
      }),
    ),
    el(
      'div',
      { class: 'tools' },
      options(
        it`Qubit trasmessi`,
        [
          [64, '64'],
          [256, '256'],
          [1024, '1024'],
          [4096, '4096'],
        ],
        256,
        value => {
          set.size = value;
          draw();
        },
      ),
      button(it`Nuova trasmissione`, () => {
        set.seed++;
        draw();
      }),
    ),
    table,
    numbers,
    verdict,
    plot,
    el(
      'p',
      { class: 'aside' },
      it`Il modello presuppone sorgenti di singoli qubit, assenza di perdite e un canale classico autenticato. I bit rimasti non costituiscono ancora una chiave sicura: occorrono la correzione classica delle discordanze e la compressione che elimina l’informazione residua di Eve.`,
    ),
  );
  draw();
}
// The probability that m compared bits show no error, on a logarithmic scale.
function chart(q) {
  const [W, H, M] = [800, 170, 60];
  const y = p => (Math.min(6, -Math.log10(Math.max(p, 1e-9))) / 6) * H;
  const path = rate =>
    Array.from({ length: M + 1 }, (_, m) => (1 - rate) ** m)
      .map((p, m) => [m, p])
      .filter(([, p]) => p > 1e-6)
      .map(([m, p], i) => `${i ? 'L' : 'M'}${((m / M) * W).toFixed(1)} ${y(p).toFixed(1)}`)
      .join('');
  return el(
    'figure',
    { class: 'chart' },
    svg(
      'svg',
      {
        class: 'plot',
        viewBox: `-54 -8 ${W + 62} ${H + 34}`,
        role: 'img',
        'aria-label': it`Probabilità di non osservare errori`,
      },
      [0, 2, 4, 6].map(k => [
        svg('path', { class: 'grid', d: `M0 ${(k / 6) * H}H${W}` }),
        svg(
          'text',
          { class: 'note', x: -8, y: (k / 6) * H + 4, 'text-anchor': 'end' },
          k ? `10⁻${'⁰¹²³⁴⁵⁶'[k]}` : '1',
        ),
      ]),
      svg('path', { class: 'curve faint', d: path(0.25) }),
      q ? svg('path', { class: 'curve', d: path(q) }) : null,
      [0, 20, 40, 60].map(m =>
        svg(
          'text',
          { class: 'note', x: (m / M) * W, y: H + 19, 'text-anchor': m === M ? 'end' : 'middle' },
          String(m),
        ),
      ),
    ),
    el(
      'figcaption',
      {},
      it`Probabilità di non osservare alcun errore in funzione del numero dei bit confrontati. La linea tenue corrisponde all’intercettazione di tutti i qubit, per la quale vale (3/4)ᵐ.`,
      q
        ? ' ' +
            it`La linea piena corrisponde ai valori scelti, con una frequenza di errore uguale a ${number(q, 3)}.`
        : '',
    ),
  );
}
