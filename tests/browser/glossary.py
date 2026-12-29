"""The glossary: every picture in both languages, the search, the two indexes, and the way to the lessons and back."""

import json

from figures import FAULTS, moments
from playwright.sync_api import expect
from served import SITE, chromium, ready, report, serve, watched


def pictures(page, base, language):
    """Every entry has its picture, and every moment of a figure is drawn inside its frame."""
    ready(page, base + ('en/glossary.html' if language == 'en' else 'glossario.html'))
    figures = circuits = steps = 0
    for term in json.loads((SITE / f'content/{language}/glossario.json').read_text())['terms']:
        entry = page.locator('#' + term['id'])
        # Drawings are loaded on demand, after their placeholder enters the viewport.
        entry.locator('figure').scroll_into_view_if_needed()
        expect(entry.locator('.stage svg')).to_be_visible(timeout=18000)
        expect(entry.locator('figcaption')).not_to_be_empty()
        figure = entry.locator('.figure')
        if entry.locator('.count').count():
            assert not (found := figure.evaluate(FAULTS)), (language, term['id'], found)
            while entry.locator('.tools button').nth(1).is_enabled():
                entry.locator('.tools button').nth(1).click()
            steps += moments(figure, (language, term['id']))
            figures += 1
        else:
            circuits += 1
    report(f'{language}: {figures} figure con {steps} momenti, {circuits} circuiti')


def search(page, base):
    ready(page, base + 'glossario.html')
    page.fill('#search', 'perio')
    expect(page.locator('#periodo')).to_be_visible()
    expect(page.locator('#cifrario')).to_have_count(0)
    # Accents and capital letters make no difference, and the name in the other language is found as well.
    page.fill('#search', 'PROFONDITA')
    expect(page.locator('#profondita')).to_be_visible()
    page.fill('#search', 'entanglement swapping')
    expect(page.locator('.entry')).to_have_count(1)
    expect(page.locator('#count')).to_have_text('1 voce')
    # A reference opens an entry that the search had hidden.
    page.click('#scambio a[href="#teletrasporto"]')
    expect(page.locator('#teletrasporto')).to_be_focused()
    expect(page.locator('#search')).to_have_value('')
    page.fill('#search', 'zzz')
    expect(page.locator('.empty')).to_be_visible()
    page.fill('#search', '')
    page.select_option('#module', '6')
    expect(page.locator('#grover')).to_be_visible()
    expect(page.locator('#bb84')).to_have_count(0)
    report('ricerca: nel testo, nei due nomi, per modulo; un rinvio riapre le voci nascoste')


def indexes(page, base):
    ready(page, base + 'glossario.html#indice')
    expect(page.locator('#subjects')).to_have_attribute('aria-selected', 'true')
    expect(page.locator('#tongue')).to_have_attribute('href', base + 'en/glossary.html#index')
    row = page.locator('.rows li', has_text='Grover, algoritmo di')
    expect(row.locator('.main')).to_have_text(['6.1', '6.2'])
    row.locator('a').first.click()
    expect(page.locator('#grover')).to_be_focused()
    page.click('#people')
    page.fill('#search', 'godel')
    expect(page.locator('.rows li')).to_have_count(1)
    page.locator('.rows li a').first.click()
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('.lesson-head h2')).to_have_text('Il calcolo come problema matematico')
    report('indici: i titoli rovesciati portano alle voci, i numeri alle lezioni')


def onward(page, base):
    """A reference opens the section of the lesson; the lesson leads back to its terms; a circuit opens as a program."""
    ready(page, base + 'glossario.html#bloch')
    page.click('#bloch dd a >> nth=1')
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('h3#atteso')).to_be_focused()
    expect(page.locator('h3#atteso')).to_be_in_viewport()
    terms = page.locator('.terms a')
    assert 'Valore atteso' in terms.all_inner_texts()
    terms.filter(has_text='Valore atteso').click()
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('#valore-atteso')).to_be_focused()
    page.goto('about:blank')
    ready(page, base + 'glossario.html#swap-test')
    page.click('#swap-test .tools a')
    page.wait_for_selector('html[data-ready=true]')
    assert 'cswap e, a, b;' in page.locator('textarea').input_value()
    ready(page, base + 'en/lab.html?module=2&lesson=04-misura&part=precisione')
    expect(page.locator('h3#precisione')).to_be_in_viewport()
    report('rinvii: al paragrafo della lezione, dalla lezione alla voce, dal circuito al laboratorio')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            for language in ('it', 'en'):
                pictures(page, base, language)
            for part in (search, indexes, onward):
                part(page, base)
            assert not page.wrong, page.wrong
        with chromium(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True) as context:
            page = watched(context, base)
            for place in ('', '#stima-fase', '#indice', '#nomi'):
                page.goto('about:blank')
                ready(page, base + 'glossario.html' + place)
                page.wait_for_timeout(300)
                wide = page.evaluate('document.documentElement.scrollWidth')
                assert wide <= 360, (place, wide)
            assert not page.wrong, page.wrong
            report('telefono: nessuno scorrimento laterale')
    print('SUPERATA: glossary')


if __name__ == '__main__':
    main()
