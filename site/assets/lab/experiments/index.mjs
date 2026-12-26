// The experiments by name. Each module exports title and mount(host), which may return a function that stops it.
export const EXPERIMENTS = {
  fenditure: () => import('./slits.mjs'),
  pendoli: () => import('./pendulums.mjs'),
  radiazione: () => import('./radiation.mjs'),
  forme: () => import('./harmonics.mjs'),
  pacchetto: () => import('./packets.mjs'),
  barriera: () => import('./barrier.mjs'),
  parabola: () => import('./parabola.mjs'),
  autovettori: () => import('./eigenvectors.mjs'),
  passi: () => import('./steps.mjs'),
  risonanza: () => import('./resonance.mjs'),
  buche: () => import('./wells.mjs'),
  bb84: () => import('./bb84.mjs'),
  codici: () => import('./codes.mjs'),
  reticolo: () => import('./lattice.mjs'),
  equazioni: () => import('./lwe.mjs'),
};
