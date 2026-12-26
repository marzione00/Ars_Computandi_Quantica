// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '1.1.0';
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
  'assets/common/dom.mjs': '85UN8Q0lI9gI7YpHHhTJR/osY+55xwrQ12r0ZauV9fo=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': 'I+TWLY75n0GG/asEsXMNFefpHDfIDGwFgG/DY4LRkNU=',
  'assets/common/math.mjs': 'WhJEn67NMgQ/l5dO9OQYC6V/4bHV30idk9c2tNj/vHc=',
  'assets/common/numbers.mjs': 'wgKP8ajtV5VAiGiDjQ5YQaS6q2/6/p4NmJ/Z7U2YaNo=',
  'assets/common/offline.mjs': 'HizXqCrLSobr7eWkJAS6lfRM1QoQGckIkEanoEvmN54=',
  'assets/common/signature.css': 'A9M4np5/NSGsd9SL9Y+PZmH3b+eWHZ0TTfkJjJiOxeo=',
  'assets/common/texts-en.mjs': 'oHydM40ZwR0oQuIqYa9XQZxXo4lZAq51uugwVrDo4UI=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'iPJWTUrMR6y5J2yS42/SwiR0jBVOxrtNmLeP9IdgJoc=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/adder.mjs': 'EfxBDSxQ61gL3Ts0Y6hlKf2Y9DM/ppDJwUhlnIXYGnw=',
  'assets/figures/automaton.mjs': 'FdEtvmWbwy5JVKx0PLIFJnAtggQJoUZ+J7UPCljHfxk=',
  'assets/figures/candidates.mjs': 'Y0fiFobHEZWkrc5c0KtbA6whslYI5W4RLhKzPt4OgQQ=',
  'assets/figures/channel.mjs': 'jJp0DYglKbRVUyfbfXEaKx6ZmQGBlx38XkKiDolBS/s=',
  'assets/figures/collisions.mjs': 'BJ5DXfUIN8DQrkk6uHwe9AdFaOAW6tJ2hw9KwCA2Nzg=',
  'assets/figures/diagonal.mjs': 'BuciZPhdcJnp5b8NJDgxGTepHxCOqAuy42LMOox0mds=',
  'assets/figures/entropy.mjs': 'Je4+I/N5Rk88qafXGpznYAMTB2Hznk266AIzpdeHpeQ=',
  'assets/figures/erasure.mjs': 'bSd6otqTs170BaSjzLb2/w7HJssilWX+t+WpMDrVuwA=',
  'assets/figures/figures.css': 'pk8NrGuCXuCqwP19gcEVikd3LfIRk3wS4YXqGN46sgE=',
  'assets/figures/growth.mjs': 'Ba2fI73LDY1YH9zd5nJmQMPnVr0nOAEnIKaZRApGaZI=',
  'assets/figures/index.mjs': 'OxcXHxnf+sPbge0w3Tg/ChQ1nc+zDzBRQkN15zhf7Gk=',
  'assets/figures/oracle.mjs': 'aEnbCN+FEOhRxUpFTBeDrL5ZtoKYI+25LTCjadrr18U=',
  'assets/figures/pad.mjs': 'wbuId1J/QY5hQGP8RXaKvxwq5D5UlQJTlLwd6UGG3NU=',
  'assets/figures/player.mjs': 'JReKN+K4vLDzfCsZhoERTBdQTW6MtAQ2nkfWIBdr08g=',
  'assets/figures/scene.mjs': '2EN7RcOPqMjiIQHrnn2VKn5JkESGyhqsRkfJeL6ysxs=',
  'assets/figures/signs.mjs': 'dYl6IXqACWQdOrRU8WMz3LVxi4QvmaZVVsURc8L8KHM=',
  'assets/figures/space.mjs': 'aXB9+jCO4cnGiW1SbDsqxMOQhU4gUH5AxgHnf+mELP4=',
  'assets/figures/terraces.mjs': '7+tMcWGATULaLBuTG/DTQe7MUBjnIdeg0VVfvEMTXtU=',
  'assets/figures/turing.mjs': 'l4D85wCS/C72QOvFa+bPwAt2S0dqhYR7zWMYbl8uKMA=',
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
  'assets/images/symbols.svg': 'IkKpy9wdZrTIOYwqISSfwvaTjw+o827MN/VHA0GV5wU=',
  'assets/lab/experiments/bb84.mjs': 'bzQoRC2LVSdl8NUPweNROBVL7Jje43KNs7FJ/KQ3XdU=',
  'assets/lab/experiments/codes.mjs': 'CHNEzG+mfkpsx4RqXBIDWxFkpIdsnOdTsOdxknOQimE=',
  'assets/lab/experiments/controls.mjs': '+6xK7TjfNUWl/h6GKe5NfGx7AxUiy5ExBIKRjg+NOuo=',
  'assets/lab/experiments/experiments.css': 'Amfesld5ef77kk5icKTYY9KE2dJvooBBSO3XqhTds7s=',
  'assets/lab/experiments/index.mjs': '7HF912Wd115uV5YHv+No+Y5DojcXI97epJ2q03Vh6XE=',
  'assets/lab/experiments/lattice.mjs': 'MnAsFmfKtlTv9HlwLRZuOYU+BGxeUuKcVFU5yMVqW9s=',
  'assets/lab/experiments/lwe.mjs': 'kjzQljeltF/J7AUU53WSFggMXLhT1WfEBqc4I7STzi0=',
  'assets/lab/experiments/slits.mjs': 'U6pOMdntoLywa0JCsZpci5cSut6rjdi0XasePuptKmI=',
  'assets/lab/lessons/check.mjs': '9QWTFRWfK46iQEU72K9T6SQKm9Nbv5zIEJD4qxbNcdw=',
  'assets/lab/lessons/colours.mjs': 'iF4nUaKn14rwPRJ4QCt9799N5OyJMh26dya4Fhx3KqE=',
  'assets/lab/lessons/lessons.css': 'CYrQcx2t5bx3ALCydsHyw2Si3te9rmOPksyKOadQeI8=',
  'assets/lab/lessons/notes.mjs': '9X8p7FTDtuPXTYGQ+SIIol1+zjRuNnh4eYlJ/J9l+aA=',
  'assets/lab/lessons/read.mjs': 'Z/N2JVs3DKVqZnAtcHc68w3LKteH+6Q4PnyxH6sTT1Y=',
  'assets/lab/lessons/study.mjs': '1cYLZiIn5v1lUq2pJJ/+klx7JM4OAuWBj1SUEhOBPVk=',
  'assets/lab/modules.mjs': 'pr8vickcD0tjbwc6hlAsdr861h8J0XTnHUXlbLMof0M=',
  'assets/lab/page/editor.mjs': 'nWKdmFg8jt+VLAy35p3UtGH6eSqOjQhpZWmQ59ZePRE=',
  'assets/lab/page/experiment.mjs': 'sJSK4kjB8yQMV9RkkDj3BptaI2zFCWuDTVCSM9v/CpA=',
  'assets/lab/page/guide.mjs': 'XrKz5Zoljmteo1cflAP8fj+Ypt9UiQxIhIJafzVV3V4=',
  'assets/lab/page/lab.css': 'T6iC0NnEYJ1AySwZcNERgPeKmDwoWSRBj+gJUZpG6LY=',
  'assets/lab/page/layout.mjs': 'ocytxGr62acBesxzQtCKvvAGITd4xoH+UNfkKomsdTI=',
  'assets/lab/page/main.mjs': 'Odsp+dHFm8XqGBvQrXLj/a7lFjfDsOyq80asEUs4cQ8=',
  'assets/lab/page/run.mjs': 'v71bazWgX1g2e9H1eCfq5lPt7zHyW93Bgcz/EkrMWew=',
  'assets/lab/page/sharing.mjs': 'HdiPrWx15xOFnzbAo0SEHb7IJMc+Cq6nP5+75Bj9F+A=',
  'assets/lab/page/state.mjs': 'jc+q451dxA/F0PssN7E4sFdDwg+4tixq6vLVkI5oHK4=',
  'assets/lab/page/steps.mjs': 'BAkUHnxQmFBEsjMV+HFKtiCTUgUxUvePf4zibGpAhtc=',
  'assets/lab/page/story.mjs': 'rQWEoh2rVytsLNcsA/bDERQ89w045hbMgTddoZYBRSE=',
  'assets/lab/views/amplitudes.mjs': 'TvcKuxxsW4sPVYY8zD0GD9vEQ/xVe/ABiG0W58mNcSU=',
  'assets/lab/views/bonds.mjs': '7bOQ8jRKxmOYaWJ48lfss8/qaiyoLWgunKeSzDQfUPg=',
  'assets/lab/views/interference.mjs': 'SYOWZ/M3YpDjcd4Gkuy29ljyVf1A52QNRZE3y4TYueI=',
  'assets/lab/views/matrix.mjs': 'LAu1uadtUsnEFlNybRydAn9o/L0cYz726JiYQ0AuZnY=',
  'assets/lab/views/outcomes.mjs': 'MQcgjLZSHdf+bYdP6MMMoRg7RNELtjxUO38xK5uvRuc=',
  'assets/lab/views/shapes.mjs': 'JnUl11u6Dk6QqKr6TqQPnnU7oIYPSbsd156RQ0Hc5Mk=',
  'assets/lab/views/spheres.mjs': 'tQ8JskoynZsP1aAB0BWFFwHx36wQWcxnjuOjuEdxmR0=',
  'assets/lab/views/views.css': '6yb42a/BQcIlB7A48SJrzBGAm2EVyfWD9/8anmFdpsw=',
  'content/en/examples/0.md': '69eyrzgNvYYl0jPqEpY9JCiVbXZeWUT883KR6I5bEu8=',
  'content/en/examples/1.md': 'j0v1cBICMxvFlO8VwmZ7X2/PWcfjdqxaftKiIBJq4pY=',
  'content/en/examples/2.md': 'U7cHXD/wxnFPeCY0m57Xk8OaKS2+4lyNkfEuWnkXPt4=',
  'content/en/examples/3.md': 'OxyZNDBHQ9zeL89lOwmvW5TDHq7ZmZHBn8Exdr2rPVA=',
  'content/en/examples/4.md': 'SduGBdXasK/7pKFJm1Sh0zpboW6iqtcWHp+6Zwn1NYw=',
  'content/en/examples/5.md': 'gSnkfpLzqgx+RSUbArG6j0xWgw7hNejzLVz6SMuNzLU=',
  'content/en/examples/6.md': 'xGH2lx1M8v7BBQGY5acdB/Bu55t8znNatwPT1vvuaKg=',
  'content/en/examples/7.md': 'dHh8F/PpUha7FBcaTU0PqMcBjV0kGtkqmKhQAWEa02k=',
  'content/en/examples/8.md': '2c/4nTrA0GyZJyzKzIC/AgV7SAZJRMQpHG98dkEOP5Q=',
  'content/en/guida.md': 'C0Xri3C04IRciz4LweU2MgoV/vvFRruAhoxYyY46Dz0=',
  'content/en/lessons/0/01-decisione.md': 'ZWw5k5lw0V7lca3h5ycCnEvlXq9+CSvlJHGCGSvZ2ak=',
  'content/en/lessons/0/02-automi.md': 'Byf9k38LJXg5eQmM9WoXxZQAQj4/u8FLpRyYu8wDRgQ=',
  'content/en/lessons/0/03-circuiti.md': 'QI4IAPd+qMvw9+p+VVgA06VUsviEHx7AnpwCsBpTbuo=',
  'content/en/lessons/0/04-complessita.md': 'AXFDCesMsKP4HqJ+KIIpSRyJ+P7bIjekfab+kdVu7HU=',
  'content/en/lessons/0/05-informazione.md': 'mcg/B6XjFID1B7Y9uGB9Iq4wP4rmK4uiHdyZ9v0MvwA=',
  'content/en/lessons/0/indice.json': 'ubgYBLrpCSFoR0LyswikGAd4rcEK4seTr9ytwYaXl8o=',
  'content/en/lessons/1/01-cammini.md': 'wIk7MojQ6YjEeF12pW1071wXkEfBhN+vMf0ACEbBXDY=',
  'content/en/lessons/1/02-qubit.md': '1QjfMHPicuGpd6uPoGV3vs1wRG0ZhiUbVmwQnlA9KBw=',
  'content/en/lessons/1/03-ambiente.md': 'HxzZhNhuIGBvfkeTnQoZZ35+2CVM1G80wXHchvqjY5A=',
  'content/en/lessons/1/indice.json': 'Amy9pkEQdDmUFe5qBJ5+TxnWD1xTnIULRZbf3AOGFxo=',
  'content/en/lessons/2/01-vettori.md': 'BQR+ZCgt1QcqfsiWE7KI6MRMUYSeVAseJErn6guq0GY=',
  'content/en/lessons/2/02-porte.md': 'G42i1ikQNNWir2ASwS0x6oyzpDTYosTjUGm87LeFHik=',
  'content/en/lessons/2/03-tensore.md': 'ZJSxaRIL84hPW6d3gng0CYXuaR86bsbaHDMFGW2PV/c=',
  'content/en/lessons/2/indice.json': '2C70EOCfbp0OtYSOal6V6qtt2iknFzJc+fNCeDAOYvE=',
  'content/en/lessons/3/01-leggere.md': '/BEd1RX7/2/CvITG8CIqrItf/IwaQU4ivWOjOGAXye0=',
  'content/en/lessons/3/02-reversibile.md': 'FzJghIuChEhf3aZvg6sdhOnIihc/KykMV280GEfGFjY=',
  'content/en/lessons/3/03-deutsch.md': '1jD3Etrf2itjnXCw/pYUzTpPXXEF5f1H88dvAyIRRt8=',
  'content/en/lessons/3/indice.json': 'p7pKWbM1KW8QwUnAIIlr5SE4R8/Dx1vCgxUfksM+kX4=',
  'content/en/lessons/4/01-oracoli.md': 'WK7js9g+vn4RB9wZGvh79oOE/9q8jbsuJXUCKylMtNA=',
  'content/en/lessons/4/02-bernstein.md': 'HSQRuz61ucv8dlbdDT3WwxuObz80L1HpT02VXSJEmvM=',
  'content/en/lessons/4/03-simon.md': '1GZUr11ARTwLyVphUltlt86aEvL0+LI38S0xQXgUT8w=',
  'content/en/lessons/4/indice.json': '5gnkcEO18F1q1kE0hR4PQk0V14MLQQ8n9YC5pwsHhvg=',
  'content/en/lessons/5/01-fourier.md': 'x3N0j+dxMyzZDmNdYtd/IuhhzBC7/uflxOmwUQU9Xec=',
  'content/en/lessons/5/02-periodo.md': 'fBdWEmMLACe1QWM4yii2Ly4Hqp7fhUQJ8wGHH2SXqnI=',
  'content/en/lessons/5/03-rsa.md': 'dhpRAhAoYeosHUckapiVC3VlCMHnu5uPAyYzzG5vjEo=',
  'content/en/lessons/5/indice.json': '9Bob/O5PPyjDa2bX7DmYuuLY4iCGpi4TnGSrlfdttxg=',
  'content/en/lessons/6/01-quattro.md': 'fBVdF2jYuBmyNFgAQHvnR3S2YibjV7AI41WPIRxzsHQ=',
  'content/en/lessons/6/02-rotazione.md': 'W2gpXNh2GdBELOJlUpVtPy5klfOiciHUfaHLqF1EDLY=',
  'content/en/lessons/6/indice.json': 'aqhCQngFpBFghgqrXU9zFKSO8A23Z2iVyqZkEXwGpQE=',
  'content/en/lessons/7/01-bb84.md': '7NsWtO5CNH1sV9SI5pu+mP+cqS1Ih91oevkzd67Jsxo=',
  'content/en/lessons/7/02-superdensa.md': 'IlaXRiVT1Y3Vo5t6O80W5IfRlM6wDUsubaOGzAJMRjU=',
  'content/en/lessons/7/03-teletrasporto.md': 'hB08LOB/PZcxG3/Gdw1LdJPxznFsF3pSKjuErOMyqTE=',
  'content/en/lessons/7/04-sindrome.md': 'UozKYWa9YtZl38BrXAhH2/HHXalgnWiu5bO1ktvzuWs=',
  'content/en/lessons/7/05-codici.md': 'M6mzKRj17Fg/jkknrAJSW9wNI6yqOc7UbZtKsZc8ITw=',
  'content/en/lessons/7/indice.json': 'V0bKPp4vqOOxCtmUUrWaFbbmRupwqYJhz6ruCmw72Lw=',
  'content/en/lessons/8/01-minaccia.md': 'CSvdCf93LPZLrtqAUsB8lOsM5z6Y1N9txL6g3v2vHSE=',
  'content/en/lessons/8/02-reticoli.md': '99mDeI7UMcBt7+RvYO2zuLako4bSAq1xL8SzPf1u4LE=',
  'content/en/lessons/8/03-equazioni.md': 'F8c+zYKP6pRR4aV9mfJtRMJBi36Ag0rKzyM9RCKBuFY=',
  'content/en/lessons/8/indice.json': 'Ngg3WjHyMobGWJtQd7Vxt3JXmLLMmdwU88IWgfp1s1o=',
  'content/it/examples/0.md': 'Fx2DQNhFaBKavZrGYtZ2uHrkajVaVGZl5tvwYCN7VP8=',
  'content/it/examples/1.md': 'fOe/1qdl3shuoUw4u2YtLkNsynk4VmlH0yGJ+XGAmbw=',
  'content/it/examples/2.md': 'uYuJmlTqWvbpcZJqvHqUFtGW54A+zZoy2iYyDMG8CtE=',
  'content/it/examples/3.md': 'RvkK2DvkBD4XlaTwtiyURF/RJmnFwcKEhU9lC16yWpw=',
  'content/it/examples/4.md': '9pJ5uw22YsKX7zEFgDHTNyPhc1RGa79gV+pmJ6Xj+Rs=',
  'content/it/examples/5.md': 'vCnb4YAvSQfnR6nmQ0MRh0XB19cjt0e9ec3cv1y+yek=',
  'content/it/examples/6.md': 'gzyZk3bi+zxdIPj3vBlUFV9cIMKq0+3xnd9FmzRFzoU=',
  'content/it/examples/7.md': 'vBM3oDxiPJS6LfvKbJudnMMTcLihvbxiQK5ZK7XM+00=',
  'content/it/examples/8.md': 'AnUlfsOAe2IaEVBA/TNm7RajBBQdfFsDKmpr8hiKIAs=',
  'content/it/guida.md': 'pJvNFvTEdVFWl7IfEJa/rn1gT+hABgvsmuDa+vECmko=',
  'content/it/lessons/0/01-decisione.md': 'WLPCwl1YTXiI4dy3ZrG76SqLPUT/rpENo2K8S4aoknE=',
  'content/it/lessons/0/02-automi.md': '5kQjx9gsUNtDdNDDxU0PXercBlI9IblDL6hxWa8hUag=',
  'content/it/lessons/0/03-circuiti.md': 'Rz0TPv3SSPJr62Ix2yJIByUmj1ZYfD1En5h+p2r0m5E=',
  'content/it/lessons/0/04-complessita.md': 'yQWYx2NOoiFwWocsW6Dln6xREqVXbohiRKEgv8RCez0=',
  'content/it/lessons/0/05-informazione.md': 'ts13fOz3GYhIOu8w7OfSYUM/UqMXcawngrTIjC2AguA=',
  'content/it/lessons/0/indice.json': 'lEvtZtBZhMEcCNSCJizeSQieVGe1p/UAObUD7ZrGZBw=',
  'content/it/lessons/1/01-cammini.md': '3Qu82z9D+jhnk9js43Evx8cEU00d/EZjiBZ5tY4hCRQ=',
  'content/it/lessons/1/02-qubit.md': '2deKzAR4XDRRCDfQkIpQJmlx4WgtNv3TGknYGw/s2cA=',
  'content/it/lessons/1/03-ambiente.md': '/uyWdBsuu9HCquDm4G/Vn9Sg44weirsyNZfOv+p67H0=',
  'content/it/lessons/1/indice.json': 'jxHY/Jq+ecMvnMsfptjSjz21xMGu4VC2Jfqz1XKWmJM=',
  'content/it/lessons/2/01-vettori.md': 'mgiyWG+khBhgxdr75dbyGngUDNMrq1Q9u2lO3NWZbIg=',
  'content/it/lessons/2/02-porte.md': 'GFidl5b60GQlIZYLlGALli0dZVMPyhdFpWr6uYrakbI=',
  'content/it/lessons/2/03-tensore.md': 'yrYwxqUUe9HmdxCgv15IdrwnfbnZsOrDpoEdI/uFdC4=',
  'content/it/lessons/2/indice.json': 'W/GSeIIZJEZEfg+DDWniafUa71h7ACcv218Gx8B55lk=',
  'content/it/lessons/3/01-leggere.md': 'uxybtfHTGP0oTk+b4JusporTKZUzaXqf0E1aFgIlC0I=',
  'content/it/lessons/3/02-reversibile.md': 'W0t7AgFKqkDuHCvyQgyLQQpGQTkH7p0kyf+PWFIaOtE=',
  'content/it/lessons/3/03-deutsch.md': '+gxEgqL17uk5gXi5zHHBYo5+2JnQsD+h1m0vajbZ3Y8=',
  'content/it/lessons/3/indice.json': 'xFjHNd8LtMOSMYhvLT0HJJlC4pOO7yyYcJMTfWGBRQc=',
  'content/it/lessons/4/01-oracoli.md': 'UZiqBYg1SBfHjgktgyuzo07JXRPTxqE2VVfdhVaCsDk=',
  'content/it/lessons/4/02-bernstein.md': 'Pfg9ZSM+h+CD6AJUISAvSehRqFjROM7b5ELMdXZlKpE=',
  'content/it/lessons/4/03-simon.md': 'qY+1T6MkdW4UPa0p80vIObakZzWwQyo8nIeO18OTrnA=',
  'content/it/lessons/4/indice.json': 'Ee6fSriGLEH7AVzuC1Eq1Yj3TOEHHM0KPigef7//qKk=',
  'content/it/lessons/5/01-fourier.md': 'EdY+Lr2vbL7FQs53x+dkJ8B0yroBMBX5ASI15MR+Z2o=',
  'content/it/lessons/5/02-periodo.md': 'IKM1BctosXeRaztfLETqLs8XB5j3pLYmhQJPKjFRzdM=',
  'content/it/lessons/5/03-rsa.md': 'rHpS4thFEBgdeOdcP2YkwW3lNYhbFc3GAicacXCbu/w=',
  'content/it/lessons/5/indice.json': 'mD6vjnNkFnS6BY2WPba/KU0RcL6qzVyr3+SLi/4qG2Q=',
  'content/it/lessons/6/01-quattro.md': 'kc3zPltTSTWbIrm8JwuCxzIj3NBBgsEpeFSOf7KaOpM=',
  'content/it/lessons/6/02-rotazione.md': 'zK7b2dqvL0MevtYclPLdtbRvZrzNliUMUATG031I92Q=',
  'content/it/lessons/6/indice.json': 'gGIv/5A0XhvWA5E8hO05uW+E+i86l2f+QRFABOHiAQo=',
  'content/it/lessons/7/01-bb84.md': '3uwCneZtx++2NYxyRrMPfCiI+01UXBhj+1WZmf+lzbQ=',
  'content/it/lessons/7/02-superdensa.md': 'no40vrkheg8DxGhBcI5rdZL0v784gfzWNNa7aa8m0C4=',
  'content/it/lessons/7/03-teletrasporto.md': 'Mo9pMB5bpNQUcf5YoXnLsjjNuND1AaveK2dSugtewKc=',
  'content/it/lessons/7/04-sindrome.md': 'bAyM0VRCX+095K8xyEnojLVzD9pAIYm57UzOwQHGx54=',
  'content/it/lessons/7/05-codici.md': '26FryiMAp2BlFmnyM/BUkL2LdWxAc0JPVz9+mFYvC14=',
  'content/it/lessons/7/indice.json': 'j2Ap/fkpiN9rHaeuE8NH+d39+/9O7MPf1Sa4uBsfXZw=',
  'content/it/lessons/8/01-minaccia.md': 'A0LkT/61v0rjVP3hATeGxFgup/8apqCKY4CoNOqyf+A=',
  'content/it/lessons/8/02-reticoli.md': 'vpEX/ScOHVsfgVEXfY7Qq2DYwRS3Xct3cMAjypqnl+o=',
  'content/it/lessons/8/03-equazioni.md': 'xRwBSMqk6HEud2x3KzKNRbeeXotoa6eHsZZoLmlynYQ=',
  'content/it/lessons/8/indice.json': 'FJMQ5yHuG5mPALbAFCb41QbUjKlx/APuw03ieVy8+AU=',
  'crediti.html': 'SxmwcJ0SMWz56NFN30GZeDf3KP7uMy0fyQsqLAPvk68=',
  'en/credits.html': 'J/v+4Zg3KWSqAE1hsIFshfA/Kg6le6X8c4evNGqj5H4=',
  'en/index.html': 'xWRnHnNwXBfIQJmmwdcuIPhcTKbbBAdmTTgttU+DEfc=',
  'en/lab.html': 'tlVgJMs9iAn2DoszHWCerDxJFq6vzeECAKGH+ketQ4w=',
  'en/manifest.webmanifest': 'OS0iuhPsbTabSgHoR1njmjdjoRD9Vo9eSFdE8ETJolg=',
  'index.html': 'SRAF2v7A4L+R64yylgbt6rycP2QmbHZdqdOuM14WVSU=',
  'lab.html': 'U3CJ6ZI9/Scn0+D9MZldIwZOvChLDJ2fjPQ4pKdNqxc=',
  'manifest.webmanifest': '57f8vuG9ts/bE4Ai9Ei0XKSlx3R6TVivIxhBfgk59kQ=',
};
