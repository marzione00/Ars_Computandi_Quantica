import re,base64,subprocess,pathlib
A=pathlib.Path('/home/claude/acq/site/assets')
subprocess.run(['node_modules/.bin/esbuild','entry.mjs','--bundle','--format=esm','--loader:.md=text','--outfile=out.js','--charset=utf8','--log-level=warning','--supported:top-level-await=true'],cwd='/tmp/build',check=True)
js=open('/tmp/build/out.js').read().replace('</script','<\\/script')
css=''
for f in ['common/fonts.css','common/theme.css','lab/lessons/lessons.css','figures/figures.css','lab/views/views.css','lab/experiments/experiments.css']:
    t=(A/f).read_text()
    t=re.sub(r"url\((['\"]?)([^)'\"]+\.woff2)\1\)",lambda m:'url(data:font/woff2;base64,'+base64.b64encode(((A/f).parent/m[2]).read_bytes()).decode()+')',t)
    css+=t+'\n'
css+='''
.sheet{max-width:820px;margin:0 auto;padding:22px 18px 70px}
.sheet .prose{max-width:none}
.draft{padding:9px 18px;text-align:center;font-size:.92rem;background:var(--second-bg);color:var(--ink);border-bottom:1px solid var(--second)}
.top{padding-bottom:0}#language{margin-left:auto}#theme{margin-left:8px}
#choice{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:26px}
#choice button{display:block;text-align:left;height:auto;padding:10px 16px}#choice strong{display:block;margin-top:2px}
#choice [aria-pressed=true]{border-color:var(--accent);background:var(--accent-bg)}
#contents{display:flex;flex-wrap:wrap;gap:2px 18px;margin:0 0 22px}
#contents .link{min-height:0;padding:4px 0;border:0;background:none;clip-path:none;color:var(--accent);font:inherit;text-align:left}
.prose h3,section.exercise{scroll-margin-top:14px}
.trial{margin:26px 0;padding:18px 20px;border:1px solid var(--line-2);border-left:3px solid var(--accent);background:var(--surface)}
.trial h3{margin-top:2px!important}
.example .tools{display:none}
#title{outline:0}
.exercise{margin-top:34px;padding:18px 20px;border:1px solid var(--line-2);border-left:3px solid var(--second);background:var(--surface)}
.exercise h3{margin-top:2px!important}.exercise p+p{margin-top:12px}.exercise .prose{margin-top:16px}/*.question{*/
.eyebrow+h3{margin-top:2px!important}.trial .experiment{margin-top:10px}
'''
sy=(A/'images/symbols.svg').read_text(); syms=''.join(re.search(r'<symbol id="%s".*?</symbol>'%n,sy,re.S)[0] for n in('matrice','onda','rotazione','vettori','misura','periodo','moto','bivio','circuito','spettro','campo','crescita','orologio','magnete','legami','ambiente','codici'))
theme=(A/'common/theme.js').read_text()
html=f'''<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Algebra e Meccanica, bozza</title>
<meta name="description" content="Ventidue lezioni in bozza di Ars Computandi Quantica: algebra e meccanica, dai numeri complessi alla buca di potenziale. Figure animate, dodici esperimenti, sessantasei esercizi svolti, in italiano e in inglese.">
<style>{css}.lesson-head h1{{font-size:clamp(1.45rem,6vw,2rem)}}</style><script>{theme}</script><script>if(/^#en\\b/.test(location.hash))document.documentElement.lang='en'</script></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">{syms}</svg>
<p class="draft" id="draft">Lezioni in bozza, in attesa di approvazione. Non fanno ancora parte del sito.</p>
<header class="top"><span class="brand"><span>Ars <strong>Computandi Quantica</strong></span></span><button type="button" id="language" class="quiet">English</button><button type="button" id="theme" class="quiet">Tema chiaro</button></header>
<main class="sheet"><nav id="choice" aria-label="Lezioni in bozza"></nav>
<header class="lesson-head"><span class="stand" id="stand"></span><div><p class="eyebrow" id="place"></p><h1 id="title" tabindex="-1"></h1><p id="aim"></p></div></header>
<nav id="contents" aria-label="In questa lezione"></nav><div class="prose" id="lesson"></div>
<section class="sources"><h3 id="from">Fonti</h3><ul id="sources"></ul></section></main>
<script type="text/plain" id="code">{js}</script>
<script>globalThis.start=lang=>{{document.documentElement.lang=lang;document.getElementById('running')?.remove();const s=document.createElement('script');s.type='module';s.id='running';s.textContent=document.getElementById('code').textContent;document.body.append(s)}};start(document.documentElement.lang)</script></body></html>'''
out=pathlib.Path('/home/claude/anteprima/algebra-meccanica'); out.mkdir(exist_ok=True); (out/'index.html').write_text(html); print(len(html))
