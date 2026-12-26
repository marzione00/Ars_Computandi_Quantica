"""Accessibility: the rules of WCAG 2.2 that axe-core can decide, in both themes, and the keyboard."""

from playwright.sync_api import expect
from served import ROOT, chromium, ready, report, serve, watched

AXE = (ROOT / 'node_modules/axe-core/axe.min.js').read_text()
RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
LAB = 'lab.html?modulo='
PLACES = [
    ('', None),
    ('crediti.html', None),
    ('bibliografia.html', None),
    ('glossario.html', None),
    ('glossario.html#stima-fase', None),
    ('glossario.html#indice', None),
    ('glossario.html#nomi', None),
    ('en/', None),
    ('en/credits.html', None),
    ('en/bibliography.html', None),
    ('en/glossary.html', None),
    (LAB + '0&lezione=01-decisione', None),
    (LAB + '0&lezione=05-informazione', None),
    (LAB + '1', None),
    (LAB + '1&lezione=03-realizzazione', None),
    (LAB + '2&lezione=04-misura', None),
    (LAB + '3&lezione=01-leggere', None),
    (LAB + '5&lezione=02-periodo', '#run'),
    (LAB + '7&lezione=04-sindrome', '#view-amplitudes'),
    (LAB + '7&lezione=04-sindrome', '#view-interference'),
    (LAB + '7&lezione=04-sindrome', '#view-spheres'),
    (LAB + '7&lezione=04-sindrome', '#view-matrix'),
    (LAB + '7&lezione=04-sindrome', '#view-bonds'),
    (LAB + '2&sezione=esempi', None),
    (LAB + '2&sezione=guida', None),
    (LAB + 'fisica', None),
    (LAB + 'fisica&lezione=04-corpo-nero', None),
    (LAB + 'fisica&lezione=08-realta', None),
    (LAB + 'fisica&esperimento=pendoli', None),
    (LAB + 'fisica&esperimento=radiazione', None),
    (LAB + 'algebra', None),
    (LAB + 'algebra&lezione=07-autovalori', None),
    (LAB + 'algebra&lezione=10-densita', None),
    (LAB + 'algebra&esperimento=disturbo', None),
    (LAB + 'algebra&esperimento=congruenze', None),
    (LAB + 'meccanica&lezione=07-buca', None),
    (LAB + 'meccanica&lezione=10-spin', None),
    (LAB + 'meccanica&esperimento=barriera', None),
    (LAB + 'meccanica&esperimento=risonanza', None),
    (LAB + '1&esperimento=fenditure', None),
    (LAB + '7&esperimento=bb84', None),
    (LAB + '7&esperimento=codici', None),
    (LAB + '8&esperimento=reticolo', None),
    (LAB + '8&esperimento=equazioni', None),
]


def judge(page, where):
    page.evaluate(AXE)
    found = page.evaluate(
        'rules => axe.run({ runOnly: rules }).then(r => r.violations.map(v => '
        '[v.id, v.nodes.length, v.nodes[0].target.join(" "), v.nodes[0].failureSummary]))',
        RULES,
    )
    return [(where, *one) for one in found]


def keyboard(page, base):
    ready(page, base + LAB + '1&lezione=01-cammini')
    page.focus('#view-results')
    for name in ('amplitudes', 'interference', 'spheres'):
        page.keyboard.press('ArrowRight')
        expect(page.locator('#view-' + name)).to_be_focused()
        expect(page.locator('#panel-' + name)).to_be_visible()
    page.focus('#step')
    page.keyboard.press('Enter')
    expect(page.locator('#status')).to_contain_text('Passo 1')
    # The editor does not hold who moves with Tab.
    page.focus('textarea')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    assert page.evaluate("document.activeElement.tagName !== 'TEXTAREA'")
    page.goto(base)
    page.keyboard.press('Tab')
    expect(page.locator('.skip')).to_be_focused()
    report('tastiera: schede con le frecce, passi, uscita dall’editor, salto al contenuto')


def main():
    with serve() as base:
        for theme in ('scuro', 'chiaro'):
            for size in ((1440, 900), (390, 844)):
                with chromium(
                    viewport={'width': size[0], 'height': size[1]}, reduced_motion='reduce'
                ) as context:
                    context.add_init_script(f"localStorage.setItem('lab-tema', '{theme}')")
                    page = watched(context, base)
                    found = []
                    for address, control in PLACES:
                        page.goto(base + address)
                        if 'lab.html' in address or 'gloss' in address:
                            page.wait_for_selector('html[data-ready=true]')
                        if control:
                            page.evaluate('s => document.querySelector(s).click()', control)
                        page.wait_for_timeout(150)
                        found += judge(page, (theme, size, address, control))
                    assert not found, '\n'.join(map(str, found))
                    if size[0] > 1000:
                        keyboard(page, base)
                    assert not page.wrong, page.wrong
            report(f'axe-core: {len(PLACES)} situazioni per due larghezze, tema {theme}, nessuna violazione')
    print('SUPERATA: accessibility')


if __name__ == '__main__':
    main()
