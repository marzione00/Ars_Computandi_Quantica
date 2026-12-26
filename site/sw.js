// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '1.4.1';
const PREFIX = `computandi-quantica ${new URL(self.registration.scope).pathname} `;
const NAME = PREFIX + VERSION;
const SCOPE = self.registration.scope;

/** The name of a file in the table: without query and fragment, the folder standing for its page. */
function nameOf(address) {
  const url = new URL(address);
  return decodeURIComponent((url.origin + url.pathname).slice(SCOPE.length)).replace(
    /(^|\/)$/,
    '$1index.html',
  );
}
async function genuine(name, response) {
  const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
  return btoa(String.fromCharCode(...new Uint8Array(digest))) === SUMS[name];
}
async function keep(cache, name) {
  const address = new URL(name, SCOPE).href;
  const response = await fetch(address, { cache: 'reload' });
  if (!response.ok || !(await genuine(name, response))) throw Error('File inatteso: ' + name);
  await cache.put(address, response.clone());
  return response;
}
/** The copy of a file. One that has been changed, or removed by the browser, is downloaded again. */
async function copyOf(name) {
  const cache = await caches.open(NAME);
  const address = new URL(name, SCOPE).href;
  const stored = await cache.match(address);
  if (stored && (await genuine(name, stored))) return stored;
  return keep(cache, name);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(NAME).then(cache => Promise.all(Object.keys(SUMS).map(name => keep(cache, name)))),
  );
});
self.addEventListener('activate', event => {
  const old = key => key.startsWith(PREFIX) && key !== NAME;
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(old).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  const name = nameOf(request.url);
  if (!Object.hasOwn(SUMS, name)) return;
  event.respondWith(copyOf(name).catch(() => fetch(request)));
});

// SHA-256 of every file of the site, written by tools/verify_release.py. The caches of the browser are shared by all the
// sites of the same origin: a copy is served only if it is still the file of this release.
// prettier-ignore
const SUMS = {
  'assets/circuit/compile.mjs': 'D5ciX/m4kl6mBTCmE4G+Ys/6aRKz5YqriQyd3fC18v0=',
  'assets/circuit/drawing.mjs': '6f/vYA3LF3L5wd/+geJ7cutYySCPpSLNSllqMOlff7k=',
  'assets/circuit/gates.mjs': 'c4Kw05Tro75ePZ+cqeN27h5AOsgUSMUorBI6vSYObmQ=',
  'assets/circuit/lexer.mjs': 'ti/cflWHXLWY6Vqq6vUeTs6yaD05C/2nLzE4VYxq7Ys=',
  'assets/circuit/parts.mjs': 'MGBpcd6w/Lf6FpVRi8htEHpcZxBou2ZEfxojTJKXXpw=',
  'assets/circuit/run.mjs': '8UlgndIk/CgZtM5fYF2LdVM0AD2WyR5/F1G+j2Mga9c=',
  'assets/circuit/state.mjs': 'plufJRcX5BiFK0aBGkVsshC9jE5ERJO3tO6iwShtxg8=',
  'assets/common/background.js': 'vUEj/vSZ83BbDyzN3QIW2kJ1DxssQrIWY1d7bPLxS/A=',
  'assets/common/dom.mjs': 'bkmiuNr26UxugKewVrXncW5o6464cDZhTQGuBWD3+Dg=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': 'I+TWLY75n0GG/asEsXMNFefpHDfIDGwFgG/DY4LRkNU=',
  'assets/common/math.mjs': '5oZlYMYtUlF6jmUe2NdVk/OXTal0exehWgNK5OhI/EU=',
  'assets/common/numbers.mjs': 'wgKP8ajtV5VAiGiDjQ5YQaS6q2/6/p4NmJ/Z7U2YaNo=',
  'assets/common/offline.mjs': 'HizXqCrLSobr7eWkJAS6lfRM1QoQGckIkEanoEvmN54=',
  'assets/common/signature.css': 'A9M4np5/NSGsd9SL9Y+PZmH3b+eWHZ0TTfkJjJiOxeo=',
  'assets/common/texts-en.mjs': 'NXoCvxI3PSWlRte20nk/SoLBT6X+gcqYnLXf7YaQVi0=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'x0/Y5LHOUXmsMPuUGO6FxNnmqzfn8WI+qgp4X3Qa5i0=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/circuits/cleaning.mjs': 'PM5rfUX78z8Dq9XlYSyB2TDs29+9xwFPuQ6jEyzyoVo=',
  'assets/figures/circuits/deutsch.mjs': 'rPqSUZNRPVKZZJwAodv1v9iu7UzzBFGhJvmp1lHEZ+8=',
  'assets/figures/circuits/pair.mjs': '0K6QtlL2LqlEVsBsv4HXewnlnsSfcz/HaSprIXaILnw=',
  'assets/figures/engine/player.mjs': '7OPUFeVQSUdCXI7fKsCqqxh4aCRnLVJ6d66S/tfxERg=',
  'assets/figures/engine/scene.mjs': '6CGP/Ktk8be0CBMlMmvuxTUKjoPVhiFyxw3wZe55kKE=',
  'assets/figures/engine/space.mjs': 'aXB9+jCO4cnGiW1SbDsqxMOQhU4gUH5AxgHnf+mELP4=',
  'assets/figures/figures.css': 'BvgJaLoyZegCg4Mi4JmB7nThqAunUx3kILuLkGLoUyY=',
  'assets/figures/foundations/adder.mjs': 'O9FHMDruPJtmHSZvaGlWBai5W2MCbMhWt2meNVHm3T8=',
  'assets/figures/foundations/automaton.mjs': 'GSvpK1cKq5Og0kzFG+s9/vpkQK1u8UIPHl67i0ldXt4=',
  'assets/figures/foundations/channel.mjs': '+4ylL5Qn92wusWoOXuCxaCKBRBxj2ln9sZo603ohKjo=',
  'assets/figures/foundations/diagonal.mjs': 'KZT3DLhVt3tThlK6XHqIalwEQ+zqYjvJwlIyMsgbs9s=',
  'assets/figures/foundations/entropy.mjs': 'vN+0V2vXjlIXZD93mNdzb/xWhdKW+7Y4b50BTGzmzgw=',
  'assets/figures/foundations/erasure.mjs': 'hw1Vmh6hUnHJ6eYBGfdSsWVaOqLJmtqky09dz37c6/w=',
  'assets/figures/foundations/growth.mjs': 'tGH+NhBrM+/VaE1W20P9hf3W7/hIv78m3tGSAVFRxtE=',
  'assets/figures/foundations/history.mjs': 'aT6Gm6QGE1Ww5A3cRlV7m+BsrjwixrLS3GFtIJyzgIM=',
  'assets/figures/foundations/pad.mjs': 'CP7PttY/FQ8DN00bpwTnerK8Af8ojSCtAfeJasO3wqs=',
  'assets/figures/foundations/terraces.mjs': 'rCgrMvazulwbS+kWBHY5S/sQfe/ajvXP9cw3bmnxxS0=',
  'assets/figures/foundations/turing.mjs': '7/1W8CBb5zhcSr5n3HDl7d8i+EMiqZZgcGmKurDeiSA=',
  'assets/figures/hidden/candidates.mjs': 'L8/93CMTl2GAeYfDakBVcRxVT4T2/WhpegOXFbp5xJQ=',
  'assets/figures/hidden/collisions.mjs': 'pDs1Ys/3mlIv+aoqN4AMC/pVWqolHs9V5RfpMjoDpVQ=',
  'assets/figures/hidden/oracle.mjs': 'wC1f4t+iQi1iD7beNOFPX5lmUeNnwfEZht3l8FZLEWA=',
  'assets/figures/hidden/signs.mjs': 'K9amzc45lN0lTSgsaR1NVsgZKZ2VRe1ti2Cw4vZDjbs=',
  'assets/figures/index.mjs': '55sK2EGw57R50C1j9QIHxdneCjwJReTPf72bVVaSLwY=',
  'assets/figures/lattices/bases.mjs': 'MuOVr1q1syiBHgUGx96wpFIPlQseoUfO/QcKYNs0mG4=',
  'assets/figures/lattices/clock.mjs': 's6t08zpya/zLPUvflG4rwV2kHP6hyusasctLK+6zHEc=',
  'assets/figures/lattices/waiting.mjs': '+zxY96Vxp66pODbX8c+05HRShVA7aIZL9mDLPnDVuB8=',
  'assets/figures/mathematics/averages.mjs': 'KdwYA/nBXe4p+BoO4hJnAoY4V5DvPT/vlE0x1h50Egs=',
  'assets/figures/mathematics/magnets.mjs': 'Cq1x0b36gmEbG5nw38amS+EZLvTJKfC3CnUDnI9xiFg=',
  'assets/figures/mathematics/product.mjs': 'B601a7/dkJPBZ3uGSmN4Sut9cUwPjLZlfMG9wroQI34=',
  'assets/figures/mathematics/squares.mjs': 'rp3H1qLRV2jL+VxzGbSCmIu6saPMIUVpFC+sRW+uS0M=',
  'assets/figures/mathematics/tensor.mjs': 'QnehF9w7Yy7ee9w3np5FOF2uP3OnaOrDtU2BEDBjLGU=',
  'assets/figures/periods/comb.mjs': 'sdDPuF0oYa5zKPp/2f767ytfpBgUev+ud738nfGrsRM=',
  'assets/figures/periods/cycle.mjs': '6cGEz4UQcpBkLp3gm9LOqATLHO0iJllq08Iy4TIsD48=',
  'assets/figures/periods/fractions.mjs': 'c9eDe3m8n+DRjce5Vq61lsDR1V9cgPUlwP0iWrHDZ+I=',
  'assets/figures/periods/phasors.mjs': 'ZIx7HqRDVKaSONL9PMyPMsx3321anx6eXtOPnjCA0P4=',
  'assets/figures/phenomena/bloch.mjs': 'spq+RQw5wjZoaWA5QY7ZpoUDrmr7CN4Fz/7OPxA/SUs=',
  'assets/figures/phenomena/cryostat.mjs': 'KJy22RAduWwF5A+ky2f5Hwd+pHZGvFV53Nyf1NfybDw=',
  'assets/figures/phenomena/environment.mjs': 'bxckDvVss5do8LCWfFf1eYA+n/LV0CuTk7/0gtIO/dY=',
  'assets/figures/phenomena/fringes.mjs': 'xn53aoCLys5ZZyusLJqSw7Xj9/9c0hQ2338l6a71xm8=',
  'assets/figures/phenomena/interferometer.mjs': 'i111AoyXNBTn6jBFnwQi1rzKKSSkKb9GRe8wDtufVzo=',
  'assets/figures/protocols/exchange.mjs': 'GowWmWCw68G6a3YS3QxhgCUS8klITvrBD/6Sdol7QCs=',
  'assets/figures/protocols/photons.mjs': 'jC2Z2047YKNY4ZYxc1Cz9FfTuZyhl8C0f2EsrPaFvhs=',
  'assets/figures/protocols/steane.mjs': '31m4MG6q292KXjwZD1eW27Is++bpoOvxho4RAWSFlBA=',
  'assets/figures/protocols/syndrome.mjs': 'bNOx+WL9l2YMNh/1EpY/7GuPQtlPL74yesQxZXfA1G8=',
  'assets/figures/search/attempts.mjs': 'qdjTVc8gsBK8C841zVOUwAC+OORGUJL70bluMVot4iU=',
  'assets/figures/search/mean.mjs': 'WMXczfDLwb7ra43p0jp8R6oWwYxHNp6vrunncFr9/38=',
  'assets/figures/search/rotation.mjs': '0ulzBvcZzkN1UhmrUi096SamMzzrZGiHGfTHYvKAB2E=',
  'assets/fonts/LICENZA-Chakra-Petch.txt': 'jzLJbqRlxZFkiYRTYSOLMbNlQUIovC5OReOumLodMRo=',
  'assets/fonts/LICENZA-IBM-Plex-Mono.txt': 'I7Cp0MbT8UCgt35IPFz6a7pXQyXvXLGJ7Z8v7EiEUz8=',
  'assets/fonts/LICENZA-IBM-Plex-Sans.txt': '0Cg2I+9X5yL9DraIqAQViWcMYIq3gM02EtBrpvFT0/0=',
  'assets/fonts/chakra-petch-600.woff2': 'pYiGlunrG0u77MjrOSK4Np9J1L3bciY+Azy9F/OZvnY=',
  'assets/fonts/chakra-petch-700.woff2': 'zlCV3ByyAKqpOeOAZ6BncBjRDp8m7DjNzxVXrFJPx3U=',
  'assets/fonts/ibm-plex-mono-400.woff2': 'CJSfco3FLVKOabFmfRXImlaGpO6aKW/5CYOYX5nDgPc=',
  'assets/fonts/ibm-plex-mono-500.woff2': 'AdKFRHQJyKWIaSFiQ5oDi4y9eHEwnuICZ7DS2RxujiI=',
  'assets/fonts/ibm-plex-mono-600.woff2': 'DR8LjQciIk4y6fKCYb3IbHkRW+c0RK5ezrc5dqG834M=',
  'assets/fonts/ibm-plex-sans-400.woff2': 'O2RpkdMAVak6TsxJlxPUNHlTp0qUfsq0NatyBwy9qw4=',
  'assets/fonts/ibm-plex-sans-600.woff2': 'iWCFHWkcBU7TjiWb3PGmGQ0Ve0ID7VuzLGMqhj+47C8=',
  'assets/home/home.css': 'WYLmQdgRfqbvA+KF/sSSqKUYYLrAoGyl3/WoSzZlumY=',
  'assets/home/home.mjs': 'Go5f9rZoBF++IYO/pPixBeHJ+5dVvYHi61Hd8xqZbnY=',
  'assets/images/icon-192.png': '8w9GfiGtBRKqYlbdh7SFXq2mplu9utiuISQPonm2qWQ=',
  'assets/images/icon-512.png': 'THdx+PgfJdSA5IJCiZQmxdy3bo8lR/PS1wNwbawaRY8=',
  'assets/images/mark.svg': 'XfKa7riLf2jtxwxR6MJDzzRHbCVQxoNEgKfJ9hAo6oo=',
  'assets/images/symbols.svg': '1vl17eXcbobkJTXUClPsoIrBOxX+R35tZZyZeRI0r7o=',
  'assets/lab/experiments/bb84.mjs': '6ViPu2jFUdM2Tc9k2JTLKvR6/AzvHPa89l/WmQDgnTU=',
  'assets/lab/experiments/codes.mjs': '4mbWbMzUke2D8Q4Ycp3mDISXpCa+9QJW1LO98ye3eIo=',
  'assets/lab/experiments/controls.mjs': '+6xK7TjfNUWl/h6GKe5NfGx7AxUiy5ExBIKRjg+NOuo=',
  'assets/lab/experiments/experiments.css': 'Amfesld5ef77kk5icKTYY9KE2dJvooBBSO3XqhTds7s=',
  'assets/lab/experiments/index.mjs': '7HF912Wd115uV5YHv+No+Y5DojcXI97epJ2q03Vh6XE=',
  'assets/lab/experiments/lattice.mjs': 'bPC84KHjt/TJuOcGYDEzEPvdiBV//w8OSkQpyX/FQyI=',
  'assets/lab/experiments/lwe.mjs': 'DPB2x/Fx4NbHNPLpOEMsBcbnuX4Sc1cqEV1Z3mi7pJE=',
  'assets/lab/experiments/slits.mjs': 'zBk/ONzhHClxuh19bFNFW2I+OT9T94mx1H5VGTnruvs=',
  'assets/lab/lessons/check.mjs': '3jSyMny6nwHR08trbHnxf0lpE6ubQT5umJWoDRnrRok=',
  'assets/lab/lessons/colours.mjs': 'iF4nUaKn14rwPRJ4QCt9799N5OyJMh26dya4Fhx3KqE=',
  'assets/lab/lessons/lessons.css': 'tPbjur8PBOZRuOUg5WlRD7Vxy7wq1pJt98AtZewq0qs=',
  'assets/lab/lessons/notes.mjs': '9X8p7FTDtuPXTYGQ+SIIol1+zjRuNnh4eYlJ/J9l+aA=',
  'assets/lab/lessons/read.mjs': 'Z/N2JVs3DKVqZnAtcHc68w3LKteH+6Q4PnyxH6sTT1Y=',
  'assets/lab/lessons/study.mjs': 'ugbP0Q9Los8ApRRkoaw2U//kwjkJFivMy7NdM/pa6W8=',
  'assets/lab/modules.mjs': '5hRMCMhSu+nqhAhkF5G0VwVxkrVE5U/CwBrVZwx/OUA=',
  'assets/lab/page/editor.mjs': 'nWKdmFg8jt+VLAy35p3UtGH6eSqOjQhpZWmQ59ZePRE=',
  'assets/lab/page/experiment.mjs': 'sJSK4kjB8yQMV9RkkDj3BptaI2zFCWuDTVCSM9v/CpA=',
  'assets/lab/page/guide.mjs': 'YZeOfrCx5ueYZ3xOMWwBkhhuKtGXK3NZrP0d1/a9QUg=',
  'assets/lab/page/lab.css': 'T6iC0NnEYJ1AySwZcNERgPeKmDwoWSRBj+gJUZpG6LY=',
  'assets/lab/page/layout.mjs': 'ocytxGr62acBesxzQtCKvvAGITd4xoH+UNfkKomsdTI=',
  'assets/lab/page/main.mjs': '0m5zk8jmUxpd7zKGMaCCms902SHovqsNhACtxwKISLY=',
  'assets/lab/page/run.mjs': 'v71bazWgX1g2e9H1eCfq5lPt7zHyW93Bgcz/EkrMWew=',
  'assets/lab/page/sharing.mjs': 'HdiPrWx15xOFnzbAo0SEHb7IJMc+Cq6nP5+75Bj9F+A=',
  'assets/lab/page/state.mjs': 'jc+q451dxA/F0PssN7E4sFdDwg+4tixq6vLVkI5oHK4=',
  'assets/lab/page/steps.mjs': 'BAkUHnxQmFBEsjMV+HFKtiCTUgUxUvePf4zibGpAhtc=',
  'assets/lab/page/story.mjs': 'usTdCe8IKRWwrCPBSahxERGPc1+JJaL5gJC6QC2TZXI=',
  'assets/lab/views/amplitudes.mjs': '+yptPBoR9pluDSno+EsG102JvHcfMBuPaGzPuQEpKWY=',
  'assets/lab/views/bonds.mjs': 'lN/kdTCMdLwBXlnwSaVVJU7sLjPQ4AM3YQQsRu8jSWc=',
  'assets/lab/views/interference.mjs': 'LXXwlkpAN+lCFeXOhCbhrDc5nQRwXMRUwnyL/5jGEFE=',
  'assets/lab/views/matrix.mjs': '4h45NjUPcC3u5Ig28smlZH5Ie3L5XvN+l2QdZhI0MGU=',
  'assets/lab/views/outcomes.mjs': 'eZ/2zaolsGgs5yajqSFuZtKnz0HS/4olYHRWSMvHnDw=',
  'assets/lab/views/shapes.mjs': 'JnUl11u6Dk6QqKr6TqQPnnU7oIYPSbsd156RQ0Hc5Mk=',
  'assets/lab/views/spheres.mjs': 'FQu2SnNsAmzqe7CV/Fv0G4g+TMPvt9m/8V+LMiKmGwY=',
  'assets/lab/views/views.css': '6yb42a/BQcIlB7A48SJrzBGAm2EVyfWD9/8anmFdpsw=',
  'content/en/examples/0.md': 'tO3gBNQqEcZZ1QOwxYQwKYnZf4uzkMon2sNb0a2WwG8=',
  'content/en/examples/1.md': 'tTy3M7UqwgfJWpzQg1wgvzAO2rkqop1hSzvSjQTcKws=',
  'content/en/examples/2.md': 'ESqUHJLFLCGTtgX73Z+05nkiRuEnFoWyv6wIDPbnYcM=',
  'content/en/examples/3.md': 'mqgaH7GnxGDW+xV6eNWQ1JMFV4rwoOf62TQBGoZB1UM=',
  'content/en/examples/4.md': 'GkVsyEQAHNZHbs/fyYackvuam+KtJxBrWvYI/p9WDpo=',
  'content/en/examples/5.md': '2sihkbFB+Zxtt7TID0mlrtzehq/kbSeuuPGzhIOcdNk=',
  'content/en/examples/6.md': 'tVqo6KSeeLrSWVmEQft5w3X3fcDJb12zh0coAuWxfWU=',
  'content/en/examples/7.md': 'smKDLxuVkJzyX36V1yt3p2eOXlqwyer9OzrwiXvULwk=',
  'content/en/examples/8.md': '2a055Sc1Ld97LTkdpcJy55xZrndHkOhZb4zaVBgGloM=',
  'content/en/guida.md': 'YxP0xbibRFKoJ31zgPxoE2YVuUnRVmkhQWOyRpXJb2g=',
  'content/en/lessons/0/01-decisione.md': 'ncntWkMOzTfG9Wv3DlhzKqx9v6f0Cpm5/rNfafhOgTI=',
  'content/en/lessons/0/02-automi.md': 'Byf9k38LJXg5eQmM9WoXxZQAQj4/u8FLpRyYu8wDRgQ=',
  'content/en/lessons/0/03-circuiti.md': 'YenB5y9OjNZ2GfiSlbpa3BasLLleAyXSdfG3NoPYa3U=',
  'content/en/lessons/0/04-complessita.md': 'AXFDCesMsKP4HqJ+KIIpSRyJ+P7bIjekfab+kdVu7HU=',
  'content/en/lessons/0/05-informazione.md': 'FMgoC/0xSqs9+jESl75hffQbx3mKR9yWJOZBdZY8KUU=',
  'content/en/lessons/0/indice.json': '0ZTHc6lL0PZ4CJ2gwCNZqrA8g/5N5SM0V8bM0Zx/OAw=',
  'content/en/lessons/1/01-cammini.md': 'bmG0o0YL2tG1708Ye+F1HYygAzXAQznZqqOJ2FPyhkU=',
  'content/en/lessons/1/02-qubit.md': 'SdhaVjGbpZfrPWAdnWCa2y3apsVNLQfJ0vUaszwk5NI=',
  'content/en/lessons/1/03-realizzazione.md': 'swnRG4Z7G3u3gTbHV1YA0sbsjQPZuNPm4x8CauIXAIc=',
  'content/en/lessons/1/04-ambiente.md': 'zh6dFYaXU3hu9c/TOfihdi0uoGjqkeGeUUxsQXNgfeA=',
  'content/en/lessons/1/indice.json': 'Qo1Nl6FGLddlKXfX2bz6QUOrOP1JC8b81QVS32FFgSM=',
  'content/en/lessons/2/01-vettori.md': 'Jz3SYysBdnyrz1znlATG76zJ2kX5+O1Q03Sg8HM+MIA=',
  'content/en/lessons/2/02-porte.md': '/+mFZjbzGOj8kCfJIi5d2x8nCAzlT2klzHStdHmfpDU=',
  'content/en/lessons/2/03-osservabili.md': '5bi1x8MCQTd4YcMiH2k4TlMoDUYkRIpCjMJAsmMfJHQ=',
  'content/en/lessons/2/04-misura.md': 'MOcfXA9lrjXNVRlqcUhQMptVtPGDreQok7tLTspFjAs=',
  'content/en/lessons/2/05-tensore.md': 'QV4Ezv8NBS4sh8gXPr2USwwxM+izWj8iTu+1rjXj3Dk=',
  'content/en/lessons/2/indice.json': 'am2cOFG5eWAUM4m88jn8vE3KlblPxtQPMfOWPeLygqM=',
  'content/en/lessons/3/01-leggere.md': 'hwifaj91GwdYm676O/YGEM6JLQ7yLJKn9Otd5UWw8ho=',
  'content/en/lessons/3/02-reversibile.md': 'RgzSOqOAf6gCakN2UkezYljSbDZBlt3IQbHLFZVUU6k=',
  'content/en/lessons/3/03-deutsch.md': 'nLkaKjgxGjC8ggXtwNfM5XkTQ6LSfpl6yBXnI3o3a3k=',
  'content/en/lessons/3/indice.json': 'i+tVETybQxZexGo0C9btNRondg6zxAjDVrfgzKfGCOM=',
  'content/en/lessons/4/01-oracoli.md': 'WK7js9g+vn4RB9wZGvh79oOE/9q8jbsuJXUCKylMtNA=',
  'content/en/lessons/4/02-bernstein.md': 'HSQRuz61ucv8dlbdDT3WwxuObz80L1HpT02VXSJEmvM=',
  'content/en/lessons/4/03-simon.md': '1GZUr11ARTwLyVphUltlt86aEvL0+LI38S0xQXgUT8w=',
  'content/en/lessons/4/indice.json': '5gnkcEO18F1q1kE0hR4PQk0V14MLQQ8n9YC5pwsHhvg=',
  'content/en/lessons/5/01-fourier.md': 'ln2ibEzIPoQ12QT4fEsQEISll7NcMtIv/9GumnTzWy8=',
  'content/en/lessons/5/02-periodo.md': 'S9JJ8vSTYgseqigh5lolHs421zTnO+1xJpb3txTZLiI=',
  'content/en/lessons/5/03-frazioni.md': 'XkF2JI7+aJQEr1Q614542ewDsfRbTi0WEeqGTinQAyY=',
  'content/en/lessons/5/04-rsa.md': 'KGyNIrSsrVa1yKfv6FMcSEk88Vo529H8zigh6e083gg=',
  'content/en/lessons/5/indice.json': '8D+JeOoPdfJpqzERfl/zRgBImkbkktOWg3oWK1wPLn0=',
  'content/en/lessons/6/01-quattro.md': '3J1bFvt5b8ZBToctalJW6Oef7BpfZq9bSbZcfQDD6iw=',
  'content/en/lessons/6/02-rotazione.md': 'cVlpEhksILKXdCCv75RwslBEarNBJ20SL2Th0gk3ZxA=',
  'content/en/lessons/6/03-amplificazione.md': 'nm5BFb+zpNxRsdwj8a9We6OuMJqXt92yXBBAELQm+Kk=',
  'content/en/lessons/6/indice.json': 'oAT0xmPYWzsohfDZr1r3s54Y6nsuZfdfLFwpAT/aEag=',
  'content/en/lessons/7/01-bb84.md': 'wvCfR264AfwKzlP4O1LdQe5Uo4qRyLrtkQ0g/kTuNW0=',
  'content/en/lessons/7/02-superdensa.md': 'lClsixBXfwwtielPDpEU5p1LlDswO55QIKjAtzkj8Hc=',
  'content/en/lessons/7/03-teletrasporto.md': 'Tka/3SSjP28A41+UeWGSQ8TYUbxaPQ7X46gOfJcx4Zc=',
  'content/en/lessons/7/04-sindrome.md': 'FRg9n+XWKILu4voI13dCftiVg7Ht5ilxM9G/HXT+2aA=',
  'content/en/lessons/7/05-codici.md': 'DNCJJIPf74ZzT4PNBtJi08SjIb7inVc6VMa8HeaiHjo=',
  'content/en/lessons/7/indice.json': 'UBI8QJRgp04sXmObfYQGNn+hWcu60Yk7feJYinJKypA=',
  'content/en/lessons/8/01-minaccia.md': 'pTgCV7aTxPry8FZVvbtVoLrdVC5aQV3XNYQqIwA4IaA=',
  'content/en/lessons/8/02-reticoli.md': '9KTYs9IwxXVKPcK8QDtiQlmXfqFlQIqd8xPUs2pL8mI=',
  'content/en/lessons/8/03-equazioni.md': 'oSSGq11+wnli34pIEBA+0mgZZK/UFpu8uTRVDMSgJPA=',
  'content/en/lessons/8/04-conclusione.md': 'q+g5cwWu3kTMQYTwVxofSNKRxnFCKF01OmFa8YBCLD0=',
  'content/en/lessons/8/indice.json': 'wxqyhdCJ4rm12/4es30rmjl890S2phHZ+IZLGa8oQAo=',
  'content/it/examples/0.md': 'za9Z0N31u+uIEPyl3SNA/mxQ8lQK319sZfZy1kUXK10=',
  'content/it/examples/1.md': '7Vy3lv21lrQQGG+pgwcPIweF+f1sz18Oh68FS6cDKq4=',
  'content/it/examples/2.md': 'aPG06DrqcXQgQWe0Dgrld6ksDJg6hFScdTZ/QymVgVA=',
  'content/it/examples/3.md': 'Rf+zkJXE+cRAiaW4boh8dZkZLzlG/PpaQGpiQs1j6qU=',
  'content/it/examples/4.md': 'eQPXxvjaO00wkvXvEY9QtEqDpNKFOitaInDGjf5wHEI=',
  'content/it/examples/5.md': 'fSngV7qPNHxktJLDyzABj6VM374JseAlPZZKpq4WZ+w=',
  'content/it/examples/6.md': 'HKf3pP++rvUIXDRXCG6fg571FgwC2clzMqCSpyqCuaE=',
  'content/it/examples/7.md': 'r8gBuwv94ckL6WiLV0hdoommWr3bIrCkykeulyQbStg=',
  'content/it/examples/8.md': 'CwzWlWMqF4mz0Udlx9l2lHR+bF1EABqpTA4voj9NJR8=',
  'content/it/guida.md': 'qrd3CE+47Orb3x5xum1rUTBEUIaClTB+PAKn72qpPz0=',
  'content/it/lessons/0/01-decisione.md': '18P7FVw6utSDzrc0v0AVWlyoZy0spStSoy2rhPsPtXI=',
  'content/it/lessons/0/02-automi.md': '5kQjx9gsUNtDdNDDxU0PXercBlI9IblDL6hxWa8hUag=',
  'content/it/lessons/0/03-circuiti.md': 'HRl8MPlfV0OvWVTMy3jpLm7Uj5mdcnIZAgDHUv+0Uog=',
  'content/it/lessons/0/04-complessita.md': 'yQWYx2NOoiFwWocsW6Dln6xREqVXbohiRKEgv8RCez0=',
  'content/it/lessons/0/05-informazione.md': 'OX7RNSbrmokiP9+odIrxZmsByLerTpYKOKFywzu1fFQ=',
  'content/it/lessons/0/indice.json': 'CoNv5rkTH398ba/yCSkIKyEQfKk0ez50Ssz9Qt7vx2Y=',
  'content/it/lessons/1/01-cammini.md': 'V6LqTIQhVhdSm3hUjk2Byro2C6SeiAAfxI7cxM50EuY=',
  'content/it/lessons/1/02-qubit.md': 'TzGh9Pb7if5R31FrSJZ0FVC7HggpJwsP2s+gcI3vomY=',
  'content/it/lessons/1/03-realizzazione.md': 'WR7pSZPSHnMZ9bVwnlt+vtFV2KGOELUXMkJZy8Qay2w=',
  'content/it/lessons/1/04-ambiente.md': 'RgJ4WQxKC991RbsEAc4Of03SPxbDq5rH90uHI6+bRFk=',
  'content/it/lessons/1/indice.json': '96/Qw2XcNZfIqvLkwpTCgIptQMY/tQQBW2hIOxA8dyk=',
  'content/it/lessons/2/01-vettori.md': 'tQoLWXpxiolpF70O7sdlsktxsQC3k0eY6EiwoYiAWp0=',
  'content/it/lessons/2/02-porte.md': '3v+pX1wZTeRvloyOhg7E1iohIfIjtKOsIEdL3KaUWnk=',
  'content/it/lessons/2/03-osservabili.md': 'Ufb6KpUkvfukUnr8SMWEr7FmLJndeVIilh0g1LHif1E=',
  'content/it/lessons/2/04-misura.md': 't+wLOrLwrrpCfhTmSY9pFJd7YjuviGMRz6DNQfg0nAY=',
  'content/it/lessons/2/05-tensore.md': '9/pEsWnjwYLyrPvQ5iqNZYVONKqxn9FPWYDRyF0RjH4=',
  'content/it/lessons/2/indice.json': 'tPQNpcyuZ0gU5XBTRtL1GD3i059NyVkNNRh/W8HUtSQ=',
  'content/it/lessons/3/01-leggere.md': 'AARVF2PBNzDwgfoLTogXKv8RdjCepWAfEUPoQsf4gYQ=',
  'content/it/lessons/3/02-reversibile.md': 'M/714ZP7tm9u4ceEb8NgK5knI82tsTgZy42t+akR10g=',
  'content/it/lessons/3/03-deutsch.md': 'ZKVkYdQCiUA9iKSN+HBSjNhK2fLdqN7tsQtRhAmWnsA=',
  'content/it/lessons/3/indice.json': '9hW2DEm0usQ3HanqAjztXYvMRUagakw5YUCXLfg81wA=',
  'content/it/lessons/4/01-oracoli.md': 'UZiqBYg1SBfHjgktgyuzo07JXRPTxqE2VVfdhVaCsDk=',
  'content/it/lessons/4/02-bernstein.md': 'Pfg9ZSM+h+CD6AJUISAvSehRqFjROM7b5ELMdXZlKpE=',
  'content/it/lessons/4/03-simon.md': 'qY+1T6MkdW4UPa0p80vIObakZzWwQyo8nIeO18OTrnA=',
  'content/it/lessons/4/indice.json': 'Ee6fSriGLEH7AVzuC1Eq1Yj3TOEHHM0KPigef7//qKk=',
  'content/it/lessons/5/01-fourier.md': 'u6rmHq3eC7eoB/Xx3wrvXkGK7pmnuDmMjoITQLTs7FM=',
  'content/it/lessons/5/02-periodo.md': 'gMBVCHJKGuQiqlGtzNFEJO/KOf6Lflby+S8CVaLPRC0=',
  'content/it/lessons/5/03-frazioni.md': '1zefrMbb3SWpfqlvKcOPOGg848nDP//d6wyEdKfnmVI=',
  'content/it/lessons/5/04-rsa.md': 'SwV1ugQ7i/drk/TwxLB/EmBHje0QnaDgn3T8QdG3JWo=',
  'content/it/lessons/5/indice.json': 'C3soifdm12qy7NKYJMf34FqELlQcHu2EJXNdf1caTO0=',
  'content/it/lessons/6/01-quattro.md': 'hsCAncNcMlaSFRqNVxlUuM1VlbLgou7+NUQ9m8mfKTU=',
  'content/it/lessons/6/02-rotazione.md': 'rO4ZQMfGrsQ4vb81FpE4Flr7ART2VQpN28m0oA+aUKg=',
  'content/it/lessons/6/03-amplificazione.md': 'k8w3I/FsGGkiY6u0JkulOrJ0bj/eN9U9prZz44k6zvo=',
  'content/it/lessons/6/indice.json': 'FhG2yVPT8+PZx6c174muJntpBRBvLqMIFbgjS4Eus9k=',
  'content/it/lessons/7/01-bb84.md': 'oYqf3SBW11xbOpMqyqEWHj99E6AyJ5MfRw5vrGaaloE=',
  'content/it/lessons/7/02-superdensa.md': '49VDgR5dR+eJGFVUVv1vsOWjS1Cdbp2LgGO3MvpqIM8=',
  'content/it/lessons/7/03-teletrasporto.md': '2ZlgLE3YByUoScMshHak0Iyuq9ly3h+Vh8bOd8ucAx8=',
  'content/it/lessons/7/04-sindrome.md': 'jH/rIA8/Zft9Hfa/BGvu2eeaAfQQuOY4ow965SvIEEg=',
  'content/it/lessons/7/05-codici.md': 'F3emI6AxZZDO67zv+fYmc2MZ9z1iTAADR61QcsykHrU=',
  'content/it/lessons/7/indice.json': 'Ds+UUlK6nJA6ShLHNzNZl3ms6liLxIFR2pJYXs36g04=',
  'content/it/lessons/8/01-minaccia.md': 'aDr4Vg6YwXjLL0jPYEkYSjqlJNw043iyx8/T4bwkeZE=',
  'content/it/lessons/8/02-reticoli.md': 'GXbedG+PARqQUzK+6KrLqoxNzpSMirBQyzBhlinWYrI=',
  'content/it/lessons/8/03-equazioni.md': 'yNFJnbxwJGGjCXtuziujaSDY/y3uKBn3WJsp8tvO0T0=',
  'content/it/lessons/8/04-conclusione.md': 'BDM/M0t22sPiLCLtRWbR4XEfrNKjH+UfowVRh9ULGX4=',
  'content/it/lessons/8/indice.json': 'LVVcgbxykd1o/0V0cf0NQ8JKK2/8xbSwUxoEoOYmmYs=',
  'crediti.html': 'I30sIsao9geXGF3gBFgPrhjr4s/HyjIc9ntqsb4wf/s=',
  'en/credits.html': 'WbpSrE0QVtuOD75pL9G2cchmJQ95qhAhqhl8Ry3H+KY=',
  'en/index.html': 'MxMvbHmISD5tYpaTvNr4QElBLJuw3c3BNU+tYnMB6+A=',
  'en/lab.html': 'NJKEAtLvSBP7vF2sVSUKeTDZOWWdDw++l+8COJTsRQw=',
  'en/manifest.webmanifest': 'OS0iuhPsbTabSgHoR1njmjdjoRD9Vo9eSFdE8ETJolg=',
  'index.html': 'IV5LMtFpJxykW0ytGa2tA5Bg6rDivoOvS6tZjJjyTEk=',
  'lab.html': '0N1Hgq6ljY/L63lyTctfE/qQNTF6M/8trrSouJBPy/A=',
  'manifest.webmanifest': '57f8vuG9ts/bE4Ai9Ei0XKSlx3R6TVivIxhBfgk59kQ=',
};
