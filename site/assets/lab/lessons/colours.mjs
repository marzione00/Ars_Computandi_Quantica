// The colours of a program. The words are those of the language: circuit/lexer.mjs.
import { el } from '../../common/dom.mjs';
import { GATES } from '../../circuit/gates.mjs';
import { pieces } from '../../circuit/lexer.mjs';

const KEYWORDS = new Set(
  'OPENQASM include qubit bit qreg creg const int uint float angle gate for in if else measure reset barrier ctrl negctrl inv pow'.split(
    ' ',
  ),
);
const NAMES = { comment: 'comment', number: 'number', string: 'string', unknown: 'error' };
function kindOf({ kind, text }) {
  if (kind !== 'name') return NAMES[kind];
  if (KEYWORDS.has(text)) return 'keyword';
  if (Object.hasOwn(GATES, text)) return 'function';
  return text === 'pi' ? 'number' : null;
}
export function colours(text) {
  const out = document.createDocumentFragment();
  for (const piece of pieces(text)) {
    const kind = kindOf(piece);
    out.append(kind ? el('span', { class: 'k-' + kind }, piece.text) : piece.text);
  }
  return out;
}
