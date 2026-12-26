"""The English pages: the same laboratory, with no Italian left on the screen."""

import json
import re

from playwright.sync_api import expect
from served import EXPERIMENTS, MODULES, ROOT, SITE, chromium, ready, report, serve, watched

SOURCE = (ROOT / 'tests/support/italian.mjs').read_text()
WORDS = re.search(r'\(\?:il\|gli.*?\)(?=\(\?!)', SOURCE)[0]
ITALIAN = re.compile(r'(?<![\w.{-])' + WORDS + r'(?!\w)', re.I)
ALLOWED = re.compile(
    r'“Quantum e post-quantum computing”|Università degli Studi di Milano|Rolando Somma|Somma, Rolando|R\. D\. Somma'
    r'|Calcolo geometrico secondo l’Ausdehnungslehre di'
)


def read(page, where):
    text = ALLOWED.sub('', page.evaluate("document.body.innerText + ' ' + document.title"))
    names = page.evaluate(
        "[...document.querySelectorAll('[aria-label],[title]')].map(n => n.ariaLabel ?? n.title).join(' · ')"
    ).replace('Italiano', '')
    found = ITALIAN.search(text) or ITALIAN.search(names) or re.search('[«»—]', text)
    assert not found, (where, found[0], text[max(0, found.start() - 60) : found.end() + 60])


def main():
    with serve() as base, chromium(locale='en-GB', reduced_motion='reduce') as context:
        page = watched(context, base)
        for name in ('en/', 'en/credits.html', 'en/bibliography.html'):
            page.goto(base + name)
            read(page, name)
        for place in ('', '#index', '#names'):
            page.goto('about:blank')
            ready(page, base + 'en/glossary.html' + place)
            page.evaluate("document.querySelectorAll('.other').forEach(node => node.remove())")
            read(page, 'en/glossary.html' + place)
        page.goto(base)
        expect(page.locator('#english')).to_be_visible()
        report('pagine: testo in inglese, e quella italiana indica la versione inglese')
        lessons = 0
        for module in MODULES:
            for section in ('examples', 'guide'):
                ready(page, f'{base}en/lab.html?module={module}')
                page.click('#tab-' + section)
                page.wait_for_timeout(150)
                read(page, (module, section))
            for lesson in json.loads((SITE / f'content/en/lessons/{module}/indice.json').read_text()):
                ready(page, f'{base}en/lab.html?module={module}&lesson={lesson["file"][:-3]}')
                expect(page.locator('.lesson-head h2')).to_have_text(lesson['titolo'])
                for view in ('results', 'amplitudes', 'interference', 'spheres', 'matrix', 'bonds'):
                    page.click('#view-' + view)
                    if view != 'results' and page.locator('#step').is_enabled():
                        page.click('#step')
                    read(page, (module, lesson['file'], view))
                for control in page.locator('.exercise .tools button').all():
                    if control.is_enabled():
                        control.click()
                read(page, (module, lesson['file'], 'exercise'))
                lessons += 1
        report(f'lezioni: {lessons} in inglese, con viste, esempi, guida ed esercizi')
        for name, module in EXPERIMENTS.items():
            ready(page, f'{base}en/lab.html?module={module}&experiment={name}')
            for control in page.locator('#panel-experiment button').all():
                control.click()
                read(page, name)
        report('esperimenti: testo in inglese')
        ready(page, f'{base}en/lab.html?module=5&lesson=02-periodo')
        page.click('#tongue')
        expect(page.locator('.lesson-head h2')).to_have_text('La ricerca del periodo')
        page.wait_for_selector('html[data-ready=true]')
        page.click('#tongue')
        expect(page.locator('.lesson-head h2')).to_have_text('Finding the period')
        report('lingua: il collegamento porta alla stessa lezione')
        assert not page.wrong, page.wrong
    print('SUPERATA: english')


if __name__ == '__main__':
    main()
