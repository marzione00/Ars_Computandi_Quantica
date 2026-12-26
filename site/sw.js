// The site without a network. The whole site is small: this worker keeps a copy of every file when it is installed, and
// from then on answers with the copies, so that a page and its modules always belong to the same release.
//
// A new release arrives with a new number: the browser downloads it beside the old one, which goes on serving the open
// pages, and uses it when they have all been closed.
const VERSION = '1.5.1';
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
  'assets/common/background.js': '5a+VpNOcqh0uNfYOyihkeogDGHA66ARK9t+J9Bm6ino=',
  'assets/common/dom.mjs': 'bkmiuNr26UxugKewVrXncW5o6464cDZhTQGuBWD3+Dg=',
  'assets/common/fonts.css': 'KXa/oRDdfMDQxs9zbfwANS9o4ZanEdovZaTrA6Ymb3Y=',
  'assets/common/guard.js': 'tVWfoXbOSURsnwxpm+jHJBrKodiOsyfMBf+CckAT2FI=',
  'assets/common/i18n.mjs': 'tPXgcj8evIgQcjM0IZzOckWo7h9G7vo1SR92VPiZsjY=',
  'assets/common/markdown.mjs': 'I+TWLY75n0GG/asEsXMNFefpHDfIDGwFgG/DY4LRkNU=',
  'assets/common/math.mjs': '5oZlYMYtUlF6jmUe2NdVk/OXTal0exehWgNK5OhI/EU=',
  'assets/common/numbers.mjs': 'wgKP8ajtV5VAiGiDjQ5YQaS6q2/6/p4NmJ/Z7U2YaNo=',
  'assets/common/offline.mjs': 'HizXqCrLSobr7eWkJAS6lfRM1QoQGckIkEanoEvmN54=',
  'assets/common/signature.css': 'uzXp3vlD1K7xhIdoVG53FwPTgDZ+7+zzlaVkLKBLkbA=',
  'assets/common/texts-en.mjs': 'eRk1+a2iTS69sXUCy6U/V2Im1VZlin4uNn0xBq11JTw=',
  'assets/common/theme-button.mjs': 'h/0+v+xLKrMiSu+puNlCN5MP8o4pWf4qrUieYpc4tB0=',
  'assets/common/theme-page.mjs': 'tDp/vFcWiFwBxtNg0E9ZQLo10rl2mYcZFk6RDPN1DAg=',
  'assets/common/theme.css': 'sdKjjEM41Y1CIcZZjo419rOVdwtyYXY4P2vzVN9Og48=',
  'assets/common/theme.js': 'M9Pt259ab4amaIw/JtttGQp9ki4p/J2SklOvoUf9cik=',
  'assets/figures/circuits/cleaning.mjs': 'zwASIk+T8skWJsK7gwlnvVSuLL0u9q/YUudZiGClE2Q=',
  'assets/figures/circuits/deutsch.mjs': '4oBGCfCWEo4s/4KAJD06Hjdayb3ttqk6Pdu0z+Fx2UY=',
  'assets/figures/circuits/pair.mjs': 'I4fyctT5f+1uF0DCzqPJt6vIRQR1hgfKtJi4XqPyLrs=',
  'assets/figures/engine/player.mjs': '7OPUFeVQSUdCXI7fKsCqqxh4aCRnLVJ6d66S/tfxERg=',
  'assets/figures/engine/scene.mjs': 'DKgxM1x8w38GwJsGAlqwv95Q9xew6u3mGIhV9I5oUjk=',
  'assets/figures/engine/space.mjs': 'aXB9+jCO4cnGiW1SbDsqxMOQhU4gUH5AxgHnf+mELP4=',
  'assets/figures/figures.css': 'P0syQSzAs5WjCLvm0FtJhAAEQT9itTwNhlaOyBzFPmg=',
  'assets/figures/foundations/adder.mjs': 'xXtpXny21xIgIJTbb52PpYOhMZ9vNi6yTuNsXlwd1NM=',
  'assets/figures/foundations/automaton.mjs': 'U/DiPstVh/xSSb/rzO4coVr/Y+AH2s+1XMJKhT74Kds=',
  'assets/figures/foundations/channel.mjs': 'Sq90jgkYycfh3v/ULWZFTY0JREFBS726ldvFMNvS6wA=',
  'assets/figures/foundations/diagonal.mjs': 'em5ejq+R1wQp+fM7Z9vBjQQ+dTXCWkDcljTsuUvMJDI=',
  'assets/figures/foundations/entropy.mjs': 'izYOS0+/97AphZsQiZRO1oq76zMos+CKU2aMlnmu/Ro=',
  'assets/figures/foundations/erasure.mjs': 'RjceumW2/jlrxmDSfms0eJB9TZd9/RqYZE9VKy2/Yyg=',
  'assets/figures/foundations/growth.mjs': 'ZHaSjmOxyMXDtcsD2/DelQiCxTkgT8NDZ2f1hbW1N/Y=',
  'assets/figures/foundations/history.mjs': 'Hb5F3lmX+i0RLgp7ZOexJmGTolk4xsq7RmVgfzz5s+s=',
  'assets/figures/foundations/pad.mjs': 'MFpeywSa9Y8Yxr27JGv02wloxHfGhlHyJ5DhOk/yIK4=',
  'assets/figures/foundations/terraces.mjs': 'LHB28vbHE0InxLBQ23dmoRLAwuda3I+Q/3f5HnxpstM=',
  'assets/figures/foundations/turing.mjs': 'zg7X5Aok5lOvdsEo6NJD1NFvvQ6CsKfA0If5Hyi9rqk=',
  'assets/figures/hidden/candidates.mjs': 'YLif4NYy6JzFu7THsrfDH1xQaeHQXLyDzmwYFPDKtpw=',
  'assets/figures/hidden/collisions.mjs': 'kG0rcqn+KgTuRMsAqnqEJKu5TqaYGQ8eHhHqA2oUSZc=',
  'assets/figures/hidden/oracle.mjs': '5lhK6+tTmudD0HAq1d/LDIg/5ABz/VC/nEa9w+vsXpM=',
  'assets/figures/hidden/signs.mjs': 'JZgpCSK2AcmOzYwveF7PhgcBPikFHDFBvRJDYWoAAW4=',
  'assets/figures/index.mjs': '55sK2EGw57R50C1j9QIHxdneCjwJReTPf72bVVaSLwY=',
  'assets/figures/lattices/bases.mjs': '/sY/mDEd+Jb4cQMkTA1ORD0A9PCiT5KaFqV/hBHuol4=',
  'assets/figures/lattices/clock.mjs': 'uk7k2PaBS6zovKUJBIRbF36LepfXE/pT1JJXeXndiMo=',
  'assets/figures/lattices/waiting.mjs': 'JgQfLuL5/MUqVawi4BwaO4QwIE/JfnAkNDBfM6KIAjI=',
  'assets/figures/mathematics/averages.mjs': 'wP8TM1+tvN9+Bn91ux627/qHGMU0okwq5u+SirQSPBI=',
  'assets/figures/mathematics/magnets.mjs': 'Iy2jPSXasguTHegmvWrsD/tdHdyZIJZkO9CO5699WlE=',
  'assets/figures/mathematics/product.mjs': 'bKUIHPAliUIUeNdIXq++UkNZ+QZVqztpanpOFw2RMVY=',
  'assets/figures/mathematics/squares.mjs': '4u3aXxu5WDbPHk6E/XImCoWHoEw6iPw+7e+RfhOrfrQ=',
  'assets/figures/mathematics/tensor.mjs': 'V/6/KZhz9f4H89AsThAnBfdJtpKIFFtjvAht85IVjlA=',
  'assets/figures/periods/comb.mjs': 'v+iMCp5Yr1TBCvLzNQnl84tEZRS8cE3nekr3O6pmb74=',
  'assets/figures/periods/cycle.mjs': 'P2rdtah6lSefCSbN5t5+kXsPim3bHOEUxw1aMUt1GN0=',
  'assets/figures/periods/fractions.mjs': 'O2WvVMjQK+bvRtGhTmzz7s9Y4VZFg3Ei0Yl434GIrHM=',
  'assets/figures/periods/phasors.mjs': 'lytDe7IA4mDZ0vgnZhOhOF/x+EV4ScO6LtK56rLy/M8=',
  'assets/figures/phenomena/bloch.mjs': 'Qeu6FdEOLUA0270uqiSkl0zYoizVGKmSZH3Y79/jg1s=',
  'assets/figures/phenomena/cryostat.mjs': 'I5hyzCj/u2v8H4JsQkbI1ZQa8Lx9E1gv2iXVahXx2sk=',
  'assets/figures/phenomena/environment.mjs': 'GPNuUFC1KrCgsowXU2grXuxZwo+e5nfu1+9pxFfwa+M=',
  'assets/figures/phenomena/fringes.mjs': 'X2KULCft4ApuU8bSkpC8F9mYXKnWGINziHLs8np01As=',
  'assets/figures/phenomena/interferometer.mjs': 'TkLz/dMRmnfb2wn9rGK1LrHrCcr0lU0UZbu8pG6VJBw=',
  'assets/figures/protocols/exchange.mjs': 'pE1FwBd9DnYHDPL10wl4URqgQSHv0MHgx00Ku+ItLNc=',
  'assets/figures/protocols/photons.mjs': 'YxAqoAwr7d7Nu1m19ZOQW68FHfi3lYjVCQpASzHnLFU=',
  'assets/figures/protocols/steane.mjs': 'GQity3wlwBiGK8IiIzKvjs37a+LwJu+RnAv/G/3mEUE=',
  'assets/figures/protocols/syndrome.mjs': 'en9SLDjuiJ1cQJjU6ZTFs1c+MxzMqx0uLZg2P+ApT30=',
  'assets/figures/search/attempts.mjs': 'r9FdAAN6F5jXQu/I/hDez5uFXmhk9iyn63l56OrRlK4=',
  'assets/figures/search/mean.mjs': 'FfIGnyhMe6Z3ndYI4k05fPPc7umk6OGn6J+XaisWwkc=',
  'assets/figures/search/rotation.mjs': '5tf7xHkbuisrKUMTjWAvmuw/ka5K6E4CuCZssOE/Z5M=',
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
  'assets/home/home.css': 'fktzxnOeYjMYWeELENsaN0w3vecwTrdmCg9ouG3nw/Q=',
  'assets/home/home.mjs': 'Go5f9rZoBF++IYO/pPixBeHJ+5dVvYHi61Hd8xqZbnY=',
  'assets/images/icon-192.png': '88NZWXpdTnTCbVV9bXk5I/Yvrg/e3+wqcJx5L0wWq9g=',
  'assets/images/icon-512.png': 'dRXp7DRKbdmINRHSF9Q3ql/7cq/PeYr4Aa+qaUm4qRs=',
  'assets/images/mark.svg': '+m5Ykm36X5aE5l05IBnv6aE4c+q3IytL4kh0s35ZWEU=',
  'assets/images/symbols.svg': '93F7DNLG00H0MclFSpzYsWqDy/y9lD5uLHYepUmCXvg=',
  'assets/lab/experiments/bb84.mjs': 'VLDePwiFVN4o2h4g4vI/mxXWf8z/4qOp5C23+178/fo=',
  'assets/lab/experiments/codes.mjs': '4mbWbMzUke2D8Q4Ycp3mDISXpCa+9QJW1LO98ye3eIo=',
  'assets/lab/experiments/controls.mjs': '+6xK7TjfNUWl/h6GKe5NfGx7AxUiy5ExBIKRjg+NOuo=',
  'assets/lab/experiments/experiments.css': 'XsKvSNBebSeyWM62eIW3sMPwyTiqNpoAH/eKxAPDWCY=',
  'assets/lab/experiments/index.mjs': '7HF912Wd115uV5YHv+No+Y5DojcXI97epJ2q03Vh6XE=',
  'assets/lab/experiments/lattice.mjs': 'HeYY0QB7fbUgf8+4xugACszMDFHawecGxv4IJUKbArE=',
  'assets/lab/experiments/lwe.mjs': 'etrTaHOjMxnX+1CmvuqqKiRT2TivJRcKDGBQV2trTso=',
  'assets/lab/experiments/slits.mjs': 'CEP3BxlcSPx10d0+OeZjelZkHY3n4Q2zCdBMKd0pxbk=',
  'assets/lab/lessons/check.mjs': '3jSyMny6nwHR08trbHnxf0lpE6ubQT5umJWoDRnrRok=',
  'assets/lab/lessons/colours.mjs': 'iF4nUaKn14rwPRJ4QCt9799N5OyJMh26dya4Fhx3KqE=',
  'assets/lab/lessons/lessons.css': 'hJG98jAimAKUfBR9trcnkxBE9q4RGIJRo8Xx49xdJ98=',
  'assets/lab/lessons/notes.mjs': '9X8p7FTDtuPXTYGQ+SIIol1+zjRuNnh4eYlJ/J9l+aA=',
  'assets/lab/lessons/read.mjs': 'Z/N2JVs3DKVqZnAtcHc68w3LKteH+6Q4PnyxH6sTT1Y=',
  'assets/lab/lessons/study.mjs': 'ugbP0Q9Los8ApRRkoaw2U//kwjkJFivMy7NdM/pa6W8=',
  'assets/lab/modules.mjs': '5hRMCMhSu+nqhAhkF5G0VwVxkrVE5U/CwBrVZwx/OUA=',
  'assets/lab/page/editor.mjs': 'nWKdmFg8jt+VLAy35p3UtGH6eSqOjQhpZWmQ59ZePRE=',
  'assets/lab/page/experiment.mjs': 'sJSK4kjB8yQMV9RkkDj3BptaI2zFCWuDTVCSM9v/CpA=',
  'assets/lab/page/guide.mjs': '2xKit9RbpVGC60GdokKV/Bka/WRYzUSIYgV4+zXON4w=',
  'assets/lab/page/lab.css': 'kx+ZMaW7tYE2Oewz3gzhZVseYv++eEWdVERVmxQ2VPE=',
  'assets/lab/page/layout.mjs': 'ocytxGr62acBesxzQtCKvvAGITd4xoH+UNfkKomsdTI=',
  'assets/lab/page/main.mjs': 'ghBi81Jk2KUhs5HIH9tnPr1rSG3kqvnsnhBCK6RCbQM=',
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
  'assets/lab/views/shapes.mjs': 'clOVCPLq9B/uH2wmuBeXnYP2vT+6s8Fx+9IUUKrM8VM=',
  'assets/lab/views/spheres.mjs': 'FQu2SnNsAmzqe7CV/Fv0G4g+TMPvt9m/8V+LMiKmGwY=',
  'assets/lab/views/views.css': '6GmBUaPZeGBKy+dc9Eu3wC5/U894F44Hl/UA8CToXNc=',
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
  'content/en/lessons/0/01-decisione.md': 'fC4XESjRvMYbTbXroP0vxUiP5KY9Rgm2bUCypiKzQVo=',
  'content/en/lessons/0/02-automi.md': 'w6f1wojC31I7TaEAbuXvrTRc1MIAhUVKKKKEjxdabF0=',
  'content/en/lessons/0/03-circuiti.md': 'aVcSGZoRq8y2zJXKclLVPnGYrLXpu0GTV24QmBQ19XA=',
  'content/en/lessons/0/04-complessita.md': 'Ajc/GQR4vhefU3FyUUW5U0OYbgsib58pS4l2dmDoiYg=',
  'content/en/lessons/0/05-informazione.md': 'Qlbb4J9cAg0OtRZmFRlrsNuVEpDhXlr7S1ujaeihyXc=',
  'content/en/lessons/0/indice.json': '0ZTHc6lL0PZ4CJ2gwCNZqrA8g/5N5SM0V8bM0Zx/OAw=',
  'content/en/lessons/1/01-cammini.md': 'bmG0o0YL2tG1708Ye+F1HYygAzXAQznZqqOJ2FPyhkU=',
  'content/en/lessons/1/02-qubit.md': 'SdhaVjGbpZfrPWAdnWCa2y3apsVNLQfJ0vUaszwk5NI=',
  'content/en/lessons/1/03-realizzazione.md': 'swnRG4Z7G3u3gTbHV1YA0sbsjQPZuNPm4x8CauIXAIc=',
  'content/en/lessons/1/04-ambiente.md': 'zh6dFYaXU3hu9c/TOfihdi0uoGjqkeGeUUxsQXNgfeA=',
  'content/en/lessons/1/indice.json': 'Qo1Nl6FGLddlKXfX2bz6QUOrOP1JC8b81QVS32FFgSM=',
  'content/en/lessons/2/01-vettori.md': 'Jz3SYysBdnyrz1znlATG76zJ2kX5+O1Q03Sg8HM+MIA=',
  'content/en/lessons/2/02-porte.md': '/+mFZjbzGOj8kCfJIi5d2x8nCAzlT2klzHStdHmfpDU=',
  'content/en/lessons/2/03-osservabili.md': '5bi1x8MCQTd4YcMiH2k4TlMoDUYkRIpCjMJAsmMfJHQ=',
  'content/en/lessons/2/04-misura.md': 'uRVFO78iheJOzLMxzx1DZMWEdga3SEgeOlJkxBEDOMs=',
  'content/en/lessons/2/05-tensore.md': 'L1XSJI461IU5XhF5LCfgmk2+e6MSVDw44+be4VsKvyY=',
  'content/en/lessons/2/indice.json': 'am2cOFG5eWAUM4m88jn8vE3KlblPxtQPMfOWPeLygqM=',
  'content/en/lessons/3/01-leggere.md': '+SqSYmGizQQFa7eTu76Ni6PQrNOzd544DZ0v7hTqjoc=',
  'content/en/lessons/3/02-reversibile.md': 'RgzSOqOAf6gCakN2UkezYljSbDZBlt3IQbHLFZVUU6k=',
  'content/en/lessons/3/03-deutsch.md': 'weNvaVNqJ6EYVJmTTAKZoA22TbTMowPylPt5dK21Je0=',
  'content/en/lessons/3/indice.json': 'i+tVETybQxZexGo0C9btNRondg6zxAjDVrfgzKfGCOM=',
  'content/en/lessons/4/01-oracoli.md': 'WK7js9g+vn4RB9wZGvh79oOE/9q8jbsuJXUCKylMtNA=',
  'content/en/lessons/4/02-bernstein.md': 'JOMyiHaFisSuQycCcuM3yr5jeTprXLb5VnWGf2UhIY8=',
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
  'content/en/lessons/7/01-bb84.md': 'owhpC2oJwSBABhK7glJn+BEwk3mQoekI7kzehyKce0M=',
  'content/en/lessons/7/02-superdensa.md': 'HbrlAbGfU7MtGSoXXJSEtD6jL49jIOlx7SHtP4HX8g0=',
  'content/en/lessons/7/03-teletrasporto.md': 'Ogwp9k/Z8nHDsGYXOHnat+pnKuIQVqkvEmK+KKstGPY=',
  'content/en/lessons/7/04-sindrome.md': 'SzBnavluXtL0/gl2x+kAB0ZLIn6WNyaSAn2Hk0xNrZc=',
  'content/en/lessons/7/05-codici.md': 'BD7v0zOMwg6cZei2jvXUdLSaAKPFGr33t1burQNTQu0=',
  'content/en/lessons/7/indice.json': 'UBI8QJRgp04sXmObfYQGNn+hWcu60Yk7feJYinJKypA=',
  'content/en/lessons/8/01-minaccia.md': 'pTgCV7aTxPry8FZVvbtVoLrdVC5aQV3XNYQqIwA4IaA=',
  'content/en/lessons/8/02-reticoli.md': '9KTYs9IwxXVKPcK8QDtiQlmXfqFlQIqd8xPUs2pL8mI=',
  'content/en/lessons/8/03-equazioni.md': 'oSSGq11+wnli34pIEBA+0mgZZK/UFpu8uTRVDMSgJPA=',
  'content/en/lessons/8/04-conclusione.md': '+Q+luF+SM110Ia3fcUb7AqyUEbJbrTHagIEth2C39TA=',
  'content/en/lessons/8/indice.json': 'wxqyhdCJ4rm12/4es30rmjl890S2phHZ+IZLGa8oQAo=',
  'content/it/examples/0.md': 'za9Z0N31u+uIEPyl3SNA/mxQ8lQK319sZfZy1kUXK10=',
  'content/it/examples/1.md': '7Vy3lv21lrQQGG+pgwcPIweF+f1sz18Oh68FS6cDKq4=',
  'content/it/examples/2.md': 'aPG06DrqcXQgQWe0Dgrld6ksDJg6hFScdTZ/QymVgVA=',
  'content/it/examples/3.md': 'Rf+zkJXE+cRAiaW4boh8dZkZLzlG/PpaQGpiQs1j6qU=',
  'content/it/examples/4.md': '1VIEDh5RngXFk/RHLW1tKJXBr5t+ErX0iblPgefoej4=',
  'content/it/examples/5.md': 'fSngV7qPNHxktJLDyzABj6VM374JseAlPZZKpq4WZ+w=',
  'content/it/examples/6.md': 'HKf3pP++rvUIXDRXCG6fg571FgwC2clzMqCSpyqCuaE=',
  'content/it/examples/7.md': 'r8gBuwv94ckL6WiLV0hdoommWr3bIrCkykeulyQbStg=',
  'content/it/examples/8.md': 'CwzWlWMqF4mz0Udlx9l2lHR+bF1EABqpTA4voj9NJR8=',
  'content/it/guida.md': 'qrd3CE+47Orb3x5xum1rUTBEUIaClTB+PAKn72qpPz0=',
  'content/it/lessons/0/01-decisione.md': 'lWwAxvqEd1vJZqxRrFf0Utxd17hxWUSE4bQ3BSPzXas=',
  'content/it/lessons/0/02-automi.md': 'DHp/khBs59pYAgee2YqHVJnXUhZ9oKBeflzsmaNVGo0=',
  'content/it/lessons/0/03-circuiti.md': 'MISS4kH5Cw/zLaRFbfUoFKEok92wqYy+2M4SVGdtoYY=',
  'content/it/lessons/0/04-complessita.md': 'bCx/rE7nw3Dhdylx9sIn95W71d+ApQfZ4X2wqVfS4Tk=',
  'content/it/lessons/0/05-informazione.md': 'NWaYuuPn+QVJBqMOaiGWipigZwBEBccu1qlAJd5Pvi8=',
  'content/it/lessons/0/indice.json': 'CoNv5rkTH398ba/yCSkIKyEQfKk0ez50Ssz9Qt7vx2Y=',
  'content/it/lessons/1/01-cammini.md': 'V6LqTIQhVhdSm3hUjk2Byro2C6SeiAAfxI7cxM50EuY=',
  'content/it/lessons/1/02-qubit.md': 'TzGh9Pb7if5R31FrSJZ0FVC7HggpJwsP2s+gcI3vomY=',
  'content/it/lessons/1/03-realizzazione.md': 'WR7pSZPSHnMZ9bVwnlt+vtFV2KGOELUXMkJZy8Qay2w=',
  'content/it/lessons/1/04-ambiente.md': 'RgJ4WQxKC991RbsEAc4Of03SPxbDq5rH90uHI6+bRFk=',
  'content/it/lessons/1/indice.json': '96/Qw2XcNZfIqvLkwpTCgIptQMY/tQQBW2hIOxA8dyk=',
  'content/it/lessons/2/01-vettori.md': 'tQoLWXpxiolpF70O7sdlsktxsQC3k0eY6EiwoYiAWp0=',
  'content/it/lessons/2/02-porte.md': '3v+pX1wZTeRvloyOhg7E1iohIfIjtKOsIEdL3KaUWnk=',
  'content/it/lessons/2/03-osservabili.md': 'Ufb6KpUkvfukUnr8SMWEr7FmLJndeVIilh0g1LHif1E=',
  'content/it/lessons/2/04-misura.md': 'M8yOldLj9HGUm3+9VwHhmXpPXCuW5Ya7xZN4FrIJYNA=',
  'content/it/lessons/2/05-tensore.md': 'WBSV9sSrSneKcWXeghzLYLAMEzaOnFbWckXY80ro3XI=',
  'content/it/lessons/2/indice.json': 'tPQNpcyuZ0gU5XBTRtL1GD3i059NyVkNNRh/W8HUtSQ=',
  'content/it/lessons/3/01-leggere.md': '/iZRzQlzBETO6ghDmQ/EdEJdsj6HcRCDZZJUkO1+XPU=',
  'content/it/lessons/3/02-reversibile.md': 'M/714ZP7tm9u4ceEb8NgK5knI82tsTgZy42t+akR10g=',
  'content/it/lessons/3/03-deutsch.md': 'fj6NADIAIr35lgPuKcphbGxDYohyhgNXxUXkJwDsErI=',
  'content/it/lessons/3/indice.json': '9hW2DEm0usQ3HanqAjztXYvMRUagakw5YUCXLfg81wA=',
  'content/it/lessons/4/01-oracoli.md': 'UZiqBYg1SBfHjgktgyuzo07JXRPTxqE2VVfdhVaCsDk=',
  'content/it/lessons/4/02-bernstein.md': 'dcMX2rGNJJTjv/PZQ3TREkakLmgbYZnNpzy3AauPFDo=',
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
  'content/it/lessons/7/01-bb84.md': 'mleXihApgQGy6ZysYsdWGvlY0Gtsa45I8ovkBUDa0Zg=',
  'content/it/lessons/7/02-superdensa.md': 'mfFxvFiGWHrTxxpFWOHlDf4PVFX30Q6nJhTrxbBsILg=',
  'content/it/lessons/7/03-teletrasporto.md': 'blBm4gOvoCYy1E+E06i6GJXbLXydHgiZCvP464PoUWw=',
  'content/it/lessons/7/04-sindrome.md': 'qPiHZ5RVnMDdFHRGwUWjiflItgK+yxPp4JwOeei8H2k=',
  'content/it/lessons/7/05-codici.md': '5QXtDDRY/nfoavx6l/TI+7/XzF6jpJdrYAbPXsWMldc=',
  'content/it/lessons/7/indice.json': 'Ds+UUlK6nJA6ShLHNzNZl3ms6liLxIFR2pJYXs36g04=',
  'content/it/lessons/8/01-minaccia.md': 'aDr4Vg6YwXjLL0jPYEkYSjqlJNw043iyx8/T4bwkeZE=',
  'content/it/lessons/8/02-reticoli.md': 'GXbedG+PARqQUzK+6KrLqoxNzpSMirBQyzBhlinWYrI=',
  'content/it/lessons/8/03-equazioni.md': 'yNFJnbxwJGGjCXtuziujaSDY/y3uKBn3WJsp8tvO0T0=',
  'content/it/lessons/8/04-conclusione.md': 'p4ZOSHcX/9WDulvyStQwoDKiqXXymmfd/OJCCGNwYMw=',
  'content/it/lessons/8/indice.json': 'LVVcgbxykd1o/0V0cf0NQ8JKK2/8xbSwUxoEoOYmmYs=',
  'crediti.html': '7EDdrv7hZbfEewL8CPvbFaXUVwejP0TPC2Y23RjnFCU=',
  'en/credits.html': '3j7TiGzt2C+8EN0MmgjJrJbFaK1GY4FhQOe01oq2qWw=',
  'en/index.html': 'kjHz180R8KaLiTbqq55VFr72QT/nMy7qfd3Mf+g5s6I=',
  'en/lab.html': 'yeeqWl2svNNoZmhUXA8UAbRaIbTvx8ljsIrldnzEI0A=',
  'en/manifest.webmanifest': 'SzR6x5jvh0UmvrfwPlJmE9Fm3dTFXGtENOtq1eIOrtc=',
  'index.html': 'xe8aLX2+t3pikKRguA8X80Vx12WjYAVowT9Y6n1ydfY=',
  'lab.html': 'Be2F/07Yq9zS6n02Q9gnCdI4S5Zp/IJcMgZ2p4kuEA4=',
  'manifest.webmanifest': 'uct4RDRTaiRoM8H1si8yBE2hcUZPpcoUmKKkcEvVM9U=',
};
