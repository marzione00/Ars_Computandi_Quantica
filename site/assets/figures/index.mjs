// The figures by name, as the lessons call them. Each one is loaded when a page shows it, and returns
// { scene, steps, show }: see engine/player.mjs.
import { Player } from './engine/player.mjs';

const FIGURES = {
  // The classical foundations
  macchina: () => import('./foundations/turing.mjs').then(module => module.figure()),
  diagonale: () => import('./foundations/diagonal.mjs').then(module => module.figure()),
  automa: () => import('./foundations/automaton.mjs').then(module => module.figure()),
  linguaggi: () => import('./foundations/terraces.mjs').then(module => module.languages()),
  sommatore: () => import('./foundations/adder.mjs').then(module => module.figure()),
  cancellazione: () => import('./foundations/erasure.mjs').then(module => module.figure()),
  crescita: () => import('./foundations/growth.mjs').then(module => module.figure()),
  classi: () => import('./foundations/terraces.mjs').then(module => module.classes()),
  entropia: () => import('./foundations/entropy.mjs').then(module => module.figure()),
  canale: () => import('./foundations/channel.mjs').then(module => module.figure()),
  cifrario: () => import('./foundations/pad.mjs').then(module => module.figure()),
  // From the phenomena to the qubit
  interferometro: () => import('./phenomena/interferometer.mjs').then(module => module.figure()),
  frange: () => import('./phenomena/fringes.mjs').then(module => module.figure()),
  sfera: () => import('./phenomena/bloch.mjs').then(module => module.figure()),
  criostato: () => import('./phenomena/cryostat.mjs').then(module => module.figure()),
  ambiente: () => import('./phenomena/environment.mjs').then(module => module.figure()),
  // Mathematics
  quadrati: () => import('./mathematics/squares.mjs').then(module => module.figure()),
  prodotto: () => import('./mathematics/product.mjs').then(module => module.figure()),
  magneti: () => import('./mathematics/magnets.mjs').then(module => module.figure()),
  medie: () => import('./mathematics/averages.mjs').then(module => module.figure()),
  tensore: () => import('./mathematics/tensor.mjs').then(module => module.figure()),
  // Circuits
  coppia: () => import('./circuits/pair.mjs').then(module => module.figure()),
  pulizia: () => import('./circuits/cleaning.mjs').then(module => module.figure()),
  deutsch: () => import('./circuits/deutsch.mjs').then(module => module.figure()),
  // Hidden strings
  quantistiche: () => import('./foundations/terraces.mjs').then(module => module.quantum()),
  oracolo: () => import('./hidden/oracle.mjs').then(module => module.figure()),
  segni: () => import('./hidden/signs.mjs').then(module => module.figure()),
  collisioni: () => import('./hidden/collisions.mjs').then(module => module.figure()),
  candidati: () => import('./hidden/candidates.mjs').then(module => module.figure()),
  // Fourier and Shor
  fasori: () => import('./periods/phasors.mjs').then(module => module.figure()),
  pettine: () => import('./periods/comb.mjs').then(module => module.figure()),
  quoziente: () => import('./periods/fractions.mjs').then(module => module.figure()),
  ciclo: () => import('./periods/cycle.mjs').then(module => module.figure()),
  // Search
  media: () => import('./search/mean.mjs').then(module => module.figure()),
  rotazione: () => import('./search/rotation.mjs').then(module => module.figure()),
  tentativi: () => import('./search/attempts.mjs').then(module => module.figure()),
  // Protocols and codes
  fotoni: () => import('./protocols/photons.mjs').then(module => module.figure()),
  superdensa: () => import('./protocols/exchange.mjs').then(module => module.dense()),
  teletrasporto: () => import('./protocols/exchange.mjs').then(module => module.teleport()),
  sindrome: () => import('./protocols/syndrome.mjs').then(module => module.figure()),
  steane: () => import('./protocols/steane.mjs').then(module => module.figure()),
  // Post-quantum cryptography
  attesa: () => import('./lattices/waiting.mjs').then(module => module.figure()),
  reticolo: () => import('./lattices/bases.mjs').then(module => module.figure()),
  quadrante: () => import('./lattices/clock.mjs').then(module => module.figure()),
  storia: () => import('./foundations/history.mjs').then(module => module.figure()),
  // From classical to quantum mechanics
  cavita: () => import('./transition/cavity.mjs').then(module => module.figure()),
  isocromatica: () => import('./transition/isochromatic.mjs').then(module => module.figure()),
  spettro: () => import('./transition/spectrum.mjs').then(module => module.figure()),
  complessioni: () => import('./transition/counting.mjs').then(module => module.figure()),
  risonatori: () => import('./transition/resonators.mjs').then(module => module.figure()),
  // The glossary
  percorsi: () => import('./concepts/computation.mjs').then(module => module.paths()),
  riduzione: () => import('./concepts/computation.mjs').then(module => module.reduction()),
  maggioranza: () => import('./concepts/computation.mjs').then(module => module.majority()),
  potenze: () => import('./concepts/computation.mjs').then(module => module.oneWay()),
  ampiezza: () => import('./concepts/qubits.mjs').then(module => module.amplitude()),
  bit: () => import('./concepts/qubits.mjs').then(module => module.bit()),
  fasi: () => import('./concepts/qubits.mjs').then(module => module.phases()),
  lettura: () => import('./concepts/qubits.mjs').then(module => module.reading()),
  tempi: () => import('./concepts/qubits.mjs').then(module => module.times()),
  impulso: () => import('./concepts/qubits.mjs').then(module => module.pulse()),
  ioni: () => import('./concepts/qubits.mjs').then(module => module.ions()),
  braket: () => import('./concepts/vectors.mjs').then(module => module.product()),
  basi: () => import('./concepts/vectors.mjs').then(module => module.bases()),
  distinguere: () => import('./concepts/vectors.mjs').then(module => module.overlap()),
  autovettori: () => import('./concepts/vectors.mjs').then(module => module.eigenvectors()),
  disuguaglianza: () => import('./concepts/vectors.mjs').then(module => module.inequality()),
  misto: () => import('./concepts/vectors.mjs').then(module => module.mixed()),
  orologio: () => import('./concepts/procedures.mjs').then(module => module.ring()),
  amplifica: () => import('./concepts/procedures.mjs').then(module => module.amplified()),
  vantaggio: () => import('./concepts/procedures.mjs').then(module => module.advantage()),
  copia: () => import('./concepts/protection.mjs').then(module => module.copy()),
  quartetto: () => import('./concepts/protection.mjs').then(module => module.quartet()),
  superficie: () => import('./concepts/protection.mjs').then(module => module.surface()),
  soglia: () => import('./concepts/protection.mjs').then(module => module.threshold()),
  chiavi: () => import('./concepts/protection.mjs').then(module => module.keys()),
  margine: () => import('./concepts/lattices.mjs').then(module => module.margin()),
  accorcia: () => import('./concepts/lattices.mjs').then(module => module.shorter()),
  matrici: () => import('./concepts/lattices.mjs').then(module => module.matrices()),
};
export const NAMES = Object.keys(FIGURES);

/** The node of a figure, with the caption written by the lesson; it opens at the given moment, counted from 0. */
export async function figureNode(name, caption, moment) {
  return new Player(await FIGURES[name](), caption, moment).node;
}
