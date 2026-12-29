"""The figures of the lessons: every one appears, and every moment is drawn inside its frame, forwards and backwards."""

import json
import re

from playwright.sync_api import expect
from served import MODULES, SITE, chromium, ready, report, serve, watched

# What is wrong in the drawing: a number that is not one, or a visible part out of the frame.
FAULTS = """figure => {
  const found = [];
  if (/NaN|undefined|Infinity/.test(figure.outerHTML)) found.push('valore mancante');
  const frame = figure.querySelector('.scene').getBoundingClientRect();
  for (const part of figure.querySelectorAll('.scene path, .scene text, .scene rect, .scene circle')) {
    if (!part.checkVisibility({ visibilityProperty: true })) continue;
    const box = part.getBoundingClientRect();
    if (!box.width && !box.height) continue;
    const out = Math.max(frame.left - box.left, frame.top - box.top, box.right - frame.right,
      box.bottom - frame.bottom);
    if (out > 1.5) found.push(`fuori di ${Math.round(out)}: ${part.textContent || part.getAttribute('class')}`);
  }
  return found;
}"""


def moments(figure, where):
    """Goes to the end one step at a time and comes back; every moment has its sentence."""
    total = int(figure.locator('.count').inner_text().split('/')[1])
    for moment in range(1, total + 1):
        expect(figure.locator('.count')).to_have_text(f'{moment} / {total}')
        assert figure.locator('.moment').inner_text(), (where, moment)
        assert not (found := figure.evaluate(FAULTS)), (where, moment, found)
        if moment < total:
            figure.locator('.tools button').nth(2).click()
    expect(figure.locator('.tools button').nth(2)).to_be_disabled()
    for _ in range(total - 1):
        figure.locator('.tools button').nth(1).click()
    expect(figure.locator('.tools button').nth(1)).to_be_disabled()
    return total


def every(page, base, language):
    figures = steps = 0
    english = language == 'en'
    for module in MODULES:
        folder = SITE / f'content/{language}/lessons/{module}'
        for lesson in json.loads((folder / 'indice.json').read_text()):
            place = 'en/lab.html?module={}&lesson={}' if english else 'lab.html?modulo={}&lezione={}'
            count = (folder / lesson['file']).read_text().count('```figura')
            ready(page, base + place.format(module, lesson['file'][:-3]))
            expect(page.locator('.figure .scene')).to_have_count(count)
            for figure in page.locator('.figure').all():
                steps += moments(figure, (language, lesson['file'], figures))
                figures += 1
    report(f'{language}: {figures} figure, {steps} momenti disegnati nella loro cornice')


def captions(page, base):
    """Compare the dates and signed areas in lesson captions with the figures they describe."""
    for place, separator in [
        ('lab.html?modulo={}&lezione={}', ','),
        ('en/lab.html?module={}&lesson={}', '.'),
    ]:
        ready(page, base + place.format('fisica', '10-ritorno'))
        timeline = page.locator('.figure').filter(has=page.locator('figcaption', has_text='1687'))
        expect(timeline).to_have_count(1)
        years = sorted(
            int(year) for year in timeline.locator('.scene text').all_text_contents() if year.isdigit()
        )
        assert len(years) == 8
        caption = timeline.locator('figcaption').inner_text()
        assert re.findall(r'\b\d{4}\b', caption) == [str(years[0]), str(years[-1])], caption

        ready(page, base + place.format('algebra', '05-applicazioni'))
        values = [f'1{separator}5', f'−1{separator}36']
        area = page.locator('.figure').filter(has=page.locator('figcaption', has_text=values[1]))
        expect(area.locator('figcaption')).to_contain_text(values[0])
        expect(area.locator('.moment')).to_contain_text(values[0])
        area.locator('.tools button').nth(2).click()
        expect(area.locator('.moment')).to_contain_text(values[1])
    report('didascalie: date della cronologia e determinanti nelle due lingue')


def zeno(page, base):
    """The curve counts all-zero sequences. The worked problem also gives the final population."""
    for path, separator in [
        ('lab.html?modulo=meccanica&lezione=09-postulati', ','),
        ('en/lab.html?module=meccanica&lesson=09-postulati', '.'),
    ]:
        ready(page, base + path)
        figure = page.locator('.figure').filter(has=page.locator('figcaption', has_text='16'))
        for value in ('25%', f'53{separator}1%', f'85{separator}7%'):
            figure.locator('.tools button').nth(2).click()
            expect(figure.locator('.moment')).to_contain_text(value)
        expect(figure.locator('.moment')).to_contain_text(f'86{separator}7%')
        problem = page.locator('.question').filter(has_text=f'0{separator}99')
        problem.locator('button').click()
        answer = problem.locator('[role=status]')
        for value in ('246', f'0{separator}990020', f'0{separator}8666', f'0{separator}8569'):
            expect(answer).to_contain_text(value)
    report('Zenone, probabilità congiunta e popolazione finale nelle due lingue')


def moving(page, base):
    """The animation goes on by itself, stops when asked and never leaves a moment half drawn."""
    ready(page, base + 'lab.html?modulo=0&lezione=01-decisione')
    figure = page.locator('.figure').first
    start, _, step = figure.locator('.tools button').all()
    start.click()
    expect(start).to_have_text('Pausa')
    expect(figure.locator('.count')).to_have_text('2 / 9', timeout=9000)
    start.click()
    expect(start).to_have_text('Avvia')
    for _ in range(3):
        step.click()
    expect(figure.locator('.count')).to_have_text('5 / 9')
    page.wait_for_timeout(1600)
    assert not figure.evaluate(FAULTS)
    report('animazione: avanza, si ferma, riparte dalla mano di chi legge')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            captions(page, base)
            zeno(page, base)
            every(page, base, 'it')
            every(page, base, 'en')
            assert not page.wrong, page.wrong
        with chromium() as context:
            page = watched(context, base)
            moving(page, base)
            assert not page.wrong, page.wrong
    print('SUPERATA: figures')


if __name__ == '__main__':
    main()
