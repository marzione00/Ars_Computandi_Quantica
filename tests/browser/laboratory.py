"""The laboratory as a user works in it: lessons, editor, results, steps, views, exercises, experiments, links."""

import json
import re

from playwright.sync_api import expect
from served import EXPERIMENTS, MODULES, SITE, chromium, ready, report, serve, watched

VIEWS = ['amplitudes', 'interference', 'spheres', 'matrix', 'bonds']


def entry(page, base):
    for path in ('en/', ''):
        page.goto(base + path)
        choices = page.locator('.choices')
        expect(page.locator('.choices > li')).to_have_count(12)
        expect(choices.locator('figure > svg')).to_have_count(12)
        # Circuit diagrams describe their operations. Each of the four other plots names its figure.
        named = re.compile(r'\S')
        expect(choices.get_by_role('img', name=named)).to_have_count(8)
        plots = choices.get_by_role('figure', name=named)
        expect(plots).to_have_count(4)
        assert len(set(plots.evaluate_all('nodes => nodes.map(n => n.ariaLabel)'))) == 4, path
    expect(page.locator('.part')).to_have_text(['Premesse', 'Teoria', 'Calcolo quantistico'])
    page.click('.choices a[href$="modulo=3"]')
    expect(page.locator('#title')).to_have_text('Circuiti quantistici e calcolo reversibile')
    report(
        'pagina di ingresso: nove moduli e le tre parti introduttive, un disegno per ciascuno, il collegamento apre il laboratorio'
    )


def lessons(page, base):
    """Every lesson opens, every drawing appears, every example runs and can be followed to its end."""
    count = 0
    for module in MODULES:
        for lesson in json.loads((SITE / f'content/it/lessons/{module}/indice.json').read_text()):
            name = lesson['file'].removesuffix('.md')
            ready(page, f'{base}lab.html?modulo={module}&lezione={name}')
            expect(page.locator('.lesson-head h2')).to_have_text(lesson['titolo'])
            assert not page.locator('#panel-path .prose code', has_text='\\').count(), name
            for example in page.locator('#panel-path .example').all():
                expect(example.locator('.strip svg').first).to_be_visible()
                example.get_by_role('button', name='Esegui').click()
                expect(page.locator('#status')).to_contain_text('Eseguito')
                assert page.locator('#panel-results').inner_text().strip(), name
                count += 1
    report(f'lezioni: tutte aperte, {count} programmi eseguiti dalla pagina')


def examples(page, base):
    count = 0
    for module in MODULES:
        ready(page, f'{base}lab.html?modulo={module}&sezione=esempi')
        for example in page.locator('#panel-examples .example').all():
            example.get_by_role('button', name='Esegui').click()
            expect(page.locator('#status')).to_contain_text('Eseguito')
            count += 1
    report(f'esempi: {count} programmi eseguiti dalla raccolta')


def steps(page, base):
    ready(page, f'{base}lab.html?modulo=7&lezione=03-teletrasporto')
    total = int(re.search(r'di (\d+)', page.locator('#status').inner_text())[1])
    for view in VIEWS:
        page.click('#view-' + view)
        if page.locator('#first').is_enabled():
            page.click('#first')
        for step in range(1, total + 1):
            page.click('#step')
            expect(page.locator('#status')).to_contain_text(f'Passo {step} di {total}')
            assert page.locator('#panel-' + view).inner_text().strip(), (view, step)
        expect(page.locator('#step')).to_be_disabled()
        page.click('#back')
        expect(page.locator('#status')).to_contain_text(f'Passo {total - 1} di {total}')
    report(f'passi: {total} operazioni seguite in {len(VIEWS)} viste')
    # The other outcome of a measurement.
    page.click('#first')
    while not page.locator('#status button').count():
        page.click('#step')
    follow = page.locator('#status button')
    wanted = follow.inner_text()[-1]
    follow.click()
    expect(page.locator('#status')).to_contain_text(f'ha dato {wanted}, esito che aveva probabilità 50%')
    report('misure: si può seguire l’esito che non è uscito')
    page.click('#watch')
    expect(page.locator('#watch')).to_have_text('Pausa')
    page.wait_for_timeout(3000)
    page.click('#watch')
    assert re.search(r'Passo [1-9]', page.locator('#status').inner_text())
    report('rallentatore: avanza da solo e si ferma')


def editor(page, base):
    ready(page, base + 'lab.html?modulo=1')
    typed = page.locator('textarea')
    typed.fill('qubit[2] q;\nbit[2] c;\nh q[1];\ncx q[1], q[0]\nc = measure q;\n')
    page.click('#run')
    expect(page.locator('#status')).to_contain_text('Riga 4')
    expect(page.locator('.mark.error')).to_be_visible()
    typed.fill('qubit[2] q;\nbit[2] c;\nh q[1];\ncx q[1], q[0];\nc = measure q;\n')
    typed.press('Control+Enter')
    expect(page.locator('#panel-results tbody tr')).to_have_count(2)
    expect(page.locator('#panel-results tbody')).to_contain_text('50%')
    with page.expect_download() as download:
        page.click('#download')
    text = download.value.path().read_text()
    assert text.startswith('OPENQASM 3.0;\ninclude "stdgates.inc";\n') and 'cx q[1], q[0];' in text
    page.click('#share')
    link = page.evaluate('navigator.clipboard.readText()')
    ready(page, link)
    assert typed.input_value().startswith('qubit[2] q;')
    typed.fill('')
    page.click('#run')
    expect(page.locator('#status')).to_have_attribute('data-error', 'true')
    page.click('#step')
    report('editor: errori sulla riga, tastiera, file, collegamento, testo vuoto')
    page.click('#tab-guide')
    page.locator('#panel-guide .gates button').first.click()
    assert typed.input_value().strip()
    report('guida: le porte entrano nel programma')


def guide_samples(page, base):
    """Run the program printed in each guide and reproduce its two samples from the initial seed."""
    for path in ('lab.html?modulo=3&sezione=guida', 'en/lab.html?module=3&section=guida'):
        ready(page, base + path)
        guide = page.locator('#panel-guide .guide')
        example = guide.locator('p code', has_text='measure q;')
        expect(example).to_be_visible()
        page.locator('textarea').fill(example.inner_text())
        page.click('#run')
        results = page.locator('#panel-results')
        results.locator('select').select_option('100')
        rows = results.locator('tbody tr')
        expect(rows.locator('th')).to_have_text(['0', '1'])
        expect(rows.locator('td:first-of-type')).to_have_text(['50%', '50%'])
        for index, count in enumerate(('47', '51')):
            if index:
                results.locator('button').click()
            expect(rows.last.locator('td:last-child')).to_have_text(count)
            expect(guide).to_contain_text(count)
    report('guida: il programma in entrambe le lingue riproduce i due campioni di 100 misure')


def messages(page, base):
    """The counts, error location and hints must agree with the program in both languages."""
    for en in (False, True):
        ready(page, base + ('en/lab.html?module=2' if en else 'lab.html?modulo=2'))
        status = page.locator('#status')
        for source, italian, english in (
            ('qubit q; h q;', 'un qubit in una sola operazione', 'one qubit in one operation'),
            ('qubit[2] q; h q;', '2 qubit in 2 operazioni', '2 qubits in 2 operations'),
            ('qubit q; h q\nx q;', 'Manca «;» prima di «x»', 'Expected “;” before “x”'),
            ('qubit q; h q', 'termina prima di «;»', 'ends before “;”'),
            ('qubit q; gate g a { h q; } g q;', 'fra i parametri', 'not a parameter'),
            (
                'const a = 1; qubit q;',
                'tipi ammessi (int, uint, float, angle)',
                'supported types (int, uint, float, angle)',
            ),
            ('qubit q; rx q;', 'un angolo e ne riceve 0', 'one angle and received 0'),
            ('qubit q; swap q, q;', 'nomi e gli indici', 'names and indices'),
            (
                'qubit[5] q; cx q[0:1], q[2:4];',
                'devono avere tutti la stessa lunghezza',
                'must select the same number of qubits',
            ),
        ):
            page.fill('#editor', source)
            page.click('#run')
            expect(status).to_contain_text(english if en else italian)
        for angle, rows, choices in [('0.000001', 1, 0), ('0.00002', 2, 0), ('0.0002', 2, 1)]:
            page.fill('#editor', f'qubit q; bit c; ry({angle}) q; c = measure q;')
            page.click('#run')
            expect(page.locator('#panel-results tbody tr')).to_have_count(rows)
            if rows == 2:
                values = ['>99.99%', '<0.01%'] if en else ['>99,99%', '<0,01%']
                expect(page.locator('#panel-results tbody td:first-of-type')).to_have_text(values)
            page.click('#step')
            page.click('#step')
            expect(status).to_contain_text('at most 0.05%' if en else 'non superava lo 0,05%')
            expect(status.locator('button')).to_have_count(choices)
        ready(
            page,
            base
            + (
                'en/lab.html?module=algebra&experiment=autovettori'
                if en
                else 'lab.html?modulo=algebra&esperimento=autovettori'
            ),
        )
        panel = page.locator('#panel-experiment')
        for slider in panel.locator('input[type=range]').all():
            slider.fill('0')
        expect(panel).to_contain_text('zero vector' if en else 'vettore nullo')
        expect(panel).to_contain_text('eigenvalue 0' if en else 'autovalore 0')
    report('messaggi: conteggi, errori del programma e autovalore nullo nelle due lingue')


def regressions(page, base):
    """Check the actual results, step narrative, matrix and visible rows."""
    ready(page, base + 'lab.html?modulo=2&lezione=02-porte')
    typed = page.locator('#editor')
    typed.fill('qubit q; bit c; x q; if (c == 0) { c = measure q; x q; } c = measure q;')
    page.click('#run')
    expect(page.locator('#panel-results tbody th')).to_have_text('0')
    expect(page.locator('#panel-results tbody td.number').first).to_have_text('100%')
    for _ in range(4):
        page.click('#step')
    expect(page.locator('#status')).to_contain_text('dà 0 con certezza')

    typed.fill('qubit q; h q; inv @ s q;')
    page.click('#run')
    page.click('#step')
    page.click('#step')
    expect(page.locator('#status')).to_contain_text('−90°')
    page.click('#view-matrix')
    expect(page.locator('#panel-matrix h3')).to_have_text('sdg q')
    expect(page.locator('#panel-matrix')).to_contain_text('−90°')

    typed.fill('qubit[8] q; h q[0:6]; x q[7];')
    page.click('#run')
    for _ in range(8):
        page.click('#step')
    cells = page.locator('#panel-amplitudes li')
    expect(cells).to_have_count(128)
    expect(cells.locator('.ket').first).to_have_text('|10000000⟩')
    expect(cells.locator('.ket').last).to_have_text('|11111111⟩')
    expect(cells.locator('.share')).to_have_text(['0,8%'] * 128)
    typed.fill('qubit[8] q; h q;')
    page.click('#run')
    page.click('#view-amplitudes')
    expect(cells).to_have_count(128)
    summary = page.locator('#panel-amplitudes .aside').first
    expect(summary).to_contain_text('256 su 256')
    expect(summary).to_contain_text('128 stati di base')
    expect(summary).to_contain_text('La probabilità complessiva degli stati omessi è 50%')
    report('regressioni: condizione, porta inversa e stati finali nella vista Ampiezze')

    def cancel(dialog):
        assert 'modifiche' in dialog.message
        dialog.dismiss()

    page.once('dialog', cancel)
    page.click('#tongue')
    expect(typed).to_have_value('qubit[8] q; h q;')
    page.locator('.lesson-nav').get_by_role('button', name='Successiva').click()
    expect(page.locator('.lesson-head .eyebrow')).to_contain_text('Lezione 3')
    expect(typed).to_have_value('qubit[8] q; h q;')
    report('editor: cambio di lingua annullato e nuova lezione senza perdita del programma')


def constraints(page, base):
    cases = [
        ('2', '02-porte', 'qubit q; sdg q; sdg q;'),
        ('3', '01-leggere', 'qubit a; qubit b; h b; cz a,b; h b; cx b,a; cx a,b;'),
        ('7', '02-superdensa', 'qubit a; qubit b; bit[2] c; x a; c[1] = measure a; c[0] = measure b;'),
        ('7', '03-teletrasporto', 'qubit m; qubit a; qubit b; bit r; r = measure b;'),
        ('8', '04-conclusione', 'qubit[4] q; h q[3]; cx q[3],q[2]; cx q[2],q[1]; cx q[1],q[0];'),
    ]
    for lang, begin in [('', 'Comincia'), ('en/', 'Begin')]:
        for module, name, wrong in cases:
            ready(page, f'{base}{lang}lab.html?modulo={module}&lezione={name}')
            exercise = page.locator('.exercise:not(.question)')
            exercise.get_by_role('button', name=begin).click()
            page.locator('#editor').fill(wrong)
            page.click('#check')
            expect(exercise.locator('.failed')).to_be_visible()
    report('vincoli: cinque risultati corretti con procedimenti non ammessi, respinti nelle due lingue')


def reading(page, base):
    """The text alone, and the return to the laboratory when a program is run."""
    ready(page, f'{base}lab.html?modulo=4&lezione=03-simon')
    page.click('#reading')
    expect(page.locator('#code')).to_be_hidden()
    assert page.locator('#panel-path .prose').bounding_box()['width'] > 700
    page.locator('#panel-path .example').first.get_by_role('button', name='Esegui').click()
    expect(page.locator('#code')).to_be_visible()
    expect(page.locator('#reading')).to_have_text('Modalità di lettura')
    report('lettura: il testo a tutta pagina, e il ritorno al laboratorio')


def exercises(page, base):
    """A wrong start is refused; the solution, copied from the page, is accepted."""
    count = 0
    for module in MODULES:
        for lesson in json.loads((SITE / f'content/it/lessons/{module}/indice.json').read_text()):
            ready(page, f'{base}lab.html?modulo={module}&lezione={lesson["file"][:-3]}')
            for exercise in page.locator('.exercise:not(.question)').all():
                exercise.get_by_role('button', name='Comincia').click()
                page.click('#check')
                expect(exercise.locator('.failed')).to_be_visible()
                exercise.get_by_role('button', name='Suggerimento').click()
                assert exercise.locator('.hints li').count() == 1
                exercise.get_by_role('button', name='Mostra la soluzione').click()
                page.locator('textarea').fill('\n'.join(exercise.locator('.explained pre').all_inner_texts()))
                exercise.get_by_role('button', name='Verifica').click()
                expect(exercise.locator('.passed')).to_be_visible()
                count += 1
    report(f'esercizi: {count} respinti all’inizio e accettati con la soluzione')


def questions(page, base):
    """The answer to a question, and the solution of a problem, appear when asked for, and go away again."""
    for modules, show, hide, said in (
        (
            ['fisica'],
            'Mostra una risposta',
            'Nascondi la risposta',
            'domande: {} con una risposta commentata',
        ),
        (
            ['algebra', 'meccanica'],
            'Mostra lo svolgimento',
            'Nascondi lo svolgimento',
            'esercizi teorici: {} con lo svolgimento',
        ),
    ):
        count = 0
        for module in modules:
            for lesson in json.loads((SITE / f'content/it/lessons/{module}/indice.json').read_text()):
                ready(page, f'{base}lab.html?modulo={module}&lezione={lesson["file"][:-3]}')
                for question in page.locator('.question').all():
                    answer = question.locator('[role=status]')
                    expect(answer).to_be_empty()
                    question.get_by_role('button', name=show).click()
                    assert len(answer.inner_text().split()) > 60, lesson['file']
                    question.get_by_role('button', name=hide).click()
                    expect(answer).to_be_empty()
                    count += 1
        report(said.format(count))


def experiments(page, base):
    for name, module in EXPERIMENTS.items():
        ready(page, f'{base}lab.html?modulo={module}&esperimento={name}')
        place = page.locator('#panel-experiment')
        expect(place.locator('.experiment')).to_be_visible()
        before = place.inner_html()
        for control in place.locator('input[type=range]').all():
            control.focus()
            control.press('ArrowRight')
        for control in place.locator('button').all():
            control.click()
        page.wait_for_timeout(200)
        assert place.inner_html() != before, name
        assert not re.search(r'NaN|undefined|Infinity', place.inner_text()), name
    report(f'esperimenti: {len(EXPERIMENTS)}, con ogni comando')


def phone(base):
    with chromium(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True) as context:
        page = watched(context, base)
        for address in (
            '',
            'crediti.html',
            'bibliografia.html',
            'glossario.html',
            'lab.html?modulo=5&lezione=02-periodo',
            'lab.html?modulo=7&esperimento=bb84',
        ):
            page.goto(base + address)
            page.wait_for_timeout(600)
            # A page wider than the phone widens innerWidth as well: the comparison is with the width of the device.
            wide = page.evaluate('document.documentElement.scrollWidth')
            assert wide <= 360, (address, wide)
            for control in ('.modules', '#theme', '#tongue'):
                expect(page.locator(control).first).to_be_in_viewport()
        for module in MODULES:
            ready(page, f'{base}lab.html?modulo={module}')
            expect(page.locator('.modules [aria-current]')).to_be_in_viewport(ratio=0.99)
            for lesson in json.loads((SITE / f'content/it/lessons/{module}/indice.json').read_text()):
                ready(page, f'{base}lab.html?modulo={module}&lezione={lesson["file"][:-3]}')
                wide = page.evaluate(
                    "(p => p.scrollWidth - p.clientWidth)(document.querySelector('#panel-path'))"
                )
                assert wide <= 0, (lesson['file'], wide)
        # If the longest word does not fit beside the symbol, let the heading use the full row.
        page.set_viewport_size({'width': 320, 'height': 740})
        for lesson in ('meccanica&lezione=05-indeterminazione', 'algebra&lezione=03-proiezioni'):
            ready(page, base + 'lab.html?modulo=' + lesson)
            page.evaluate('document.fonts.ready')
            for area in ('.lesson-head', '#panel-path'):
                assert page.locator(area).evaluate('el => el.scrollWidth <= el.clientWidth'), (lesson, area)
        page.set_viewport_size({'width': 360, 'height': 740})
        # A long inline expression can exceed the width of an expanded answer.
        ready(page, base + 'lab.html?modulo=algebra&lezione=11-gruppi')
        panel = page.locator('#panel-path')
        questions = panel.locator('.question')
        expect(questions).to_have_count(3)
        for question in questions.all():
            question.get_by_role('button', name='Mostra lo svolgimento').click()
            expect(question.locator('[role=status]')).not_to_be_empty()
            assert panel.evaluate('p => p.scrollWidth <= p.clientWidth')
            question.get_by_role('button', name='Nascondi lo svolgimento').click()
        ready(page, base + 'lab.html?modulo=3&lezione=01-leggere')
        for area in ('code', 'result', 'study'):
            page.click(f'.areas-bar [data-area={area}]')
            expect(page.locator('#' + area)).to_be_visible()
        page.locator('#panel-path .example').first.get_by_role('button', name='Al rallentatore').click()
        expect(page.locator('#result')).to_be_visible()
        assert not page.wrong, page.wrong
    report('telefono: una parte alla volta, nessuno scorrimento laterale della pagina e delle lezioni')


def main():
    with serve() as base:
        with chromium(permissions=['clipboard-read', 'clipboard-write'], reduced_motion='reduce') as context:
            page = watched(context, base)
            for part in (
                entry,
                lessons,
                examples,
                steps,
                editor,
                guide_samples,
                messages,
                regressions,
                reading,
                exercises,
                constraints,
                questions,
                experiments,
            ):
                part(page, base)
                assert not page.wrong, (part.__name__, page.wrong)
        phone(base)
    print('SUPERATA: laboratory')


if __name__ == '__main__':
    main()
