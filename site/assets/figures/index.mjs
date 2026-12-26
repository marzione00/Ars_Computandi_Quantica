// The figures by name, as the lessons call them. Each one is loaded when a page shows it, and returns
// { scene, steps, show }: see player.mjs.
import { Player } from './player.mjs';

const FIGURES = {
  // The classical foundations
  macchina: () => import('./turing.mjs').then(module => module.figure()),
  diagonale: () => import('./diagonal.mjs').then(module => module.figure()),
  automa: () => import('./automaton.mjs').then(module => module.figure()),
  linguaggi: () => import('./terraces.mjs').then(module => module.languages()),
  sommatore: () => import('./adder.mjs').then(module => module.figure()),
  cancellazione: () => import('./erasure.mjs').then(module => module.figure()),
  crescita: () => import('./growth.mjs').then(module => module.figure()),
  classi: () => import('./terraces.mjs').then(module => module.classes()),
  entropia: () => import('./entropy.mjs').then(module => module.figure()),
  canale: () => import('./channel.mjs').then(module => module.figure()),
  cifrario: () => import('./pad.mjs').then(module => module.figure()),
  // Hidden strings
  quantistiche: () => import('./terraces.mjs').then(module => module.quantum()),
  oracolo: () => import('./oracle.mjs').then(module => module.figure()),
  segni: () => import('./signs.mjs').then(module => module.figure()),
  collisioni: () => import('./collisions.mjs').then(module => module.figure()),
  candidati: () => import('./candidates.mjs').then(module => module.figure()),
};
export const NAMES = Object.keys(FIGURES);

/** The node of a figure, with the caption written by the lesson. */
export async function figureNode(name, caption) {
  return new Player(await FIGURES[name](), caption).node;
}
