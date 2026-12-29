// The guide: how to use the laboratory, the language, the table of the gates.
import { button, el, markup } from '../../common/dom.mjs';
import { LANG, it } from '../../common/i18n.mjs';
import { GATES } from '../../circuit/gates.mjs';
import { QUANTUM_LAB } from '../modules.mjs';

const FILE = `../../../content/${LANG}/guida.md`;
const HIDDEN = new Set(['phase', 'cphase', 'CX']);
export async function showGuide(host, insert) {
  const answer = await fetch(new URL(FILE, import.meta.url));
  const text = answer.ok ? await answer.text() : '';
  const rows = Object.entries(GATES)
    .filter(([name]) => !HIDDEN.has(name))
    .map(([name, gate]) => {
      const wires = Array.from({ length: (gate.controls ?? 0) + (gate.swap ? 2 : 1) }, (_, i) => `q[${i}]`);
      const angles = gate.params ? `(${Array(gate.params).fill('pi/2').join(', ')})` : '';
      return el(
        'tr',
        {},
        el('th', { scope: 'row' }, name + (gate.params ? '(…)' : '')),
        el('td', {}, gate.does),
        el(
          'td',
          {},
          button(it`Inserisci`, () => insert(`${name}${angles} ${wires.reverse().join(', ')};`), {
            class: 'small',
            'aria-label': it`Inserisci ${name}`,
          }),
        ),
      );
    });
  host.replaceChildren(
    el('h2', {}, it`Guida`),
    el('div', { class: 'prose guide' }, [...markup(text).childNodes]),
    el('table', { class: 'data gates' }, el('caption', {}, it`Le porte`), el('tbody', {}, rows)),
    el(
      'p',
      { class: 'aside' },
      it`Nel circuito il colore ambra identifica le porte che modificano soltanto le fasi e il blu quelle che combinano o scambiano le ampiezze.`,
    ),
    el(
      'p',
      { class: 'aside' },
      it`Il corso comprende altri 87 esperimenti, raccolti in `,
      el('a', { href: QUANTUM_LAB, target: '_blank', rel: 'noopener' }, 'Quantum Lab'),
      it`.`,
    ),
  );
}
