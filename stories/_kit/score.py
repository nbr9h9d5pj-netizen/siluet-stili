# score.py (kit) : a score laid out from the story's own cues, for Reels made with _kit/reel.js (D minor).
# Run by engine/audio/mix.py (a story's audio/score.py execs this file), with mix.py's helpers and cfg in scope.
#   0 -> title: a soft pulse that speeds up | title (first 'hit'): big chord and bells | title -> body: calm pad
#   body (first time the bars open after the title) -> price (last time they close): an arpeggio that gets busier
#   price -> the question (last cut): a low drone and a riser | the question -> end: open chord and bells
C = cfg['cues']
_at = lambda *names: sorted(c['t'] for c in C if c['s'] in names)
title = (_at('hit') or [7.5])[0]
cuts = _at('whoosh', 'hit'); quest = cuts[-1] if cuts else DUR - 6
dar, ac = _at('dar'), _at('ac')
price = max([d for d in dar if title + 8 < d < quest] or [quest - 6])
body = min([a for a in ac if title < a < price] or [title + 8])
T = 60 / 100
tt, step = .15, .5
while tt < title - .1:
    put(mus, tt, piano(hz('D2'), .5, .55)); put(mus, tt, piano(hz('D3'), .4, .25)); tt += step; step = max(.12, step * .9)
rs = int(1.5 * SR); put(mus, max(0, title - 1.5), band(noise(rs), 1500, 9000) * np.linspace(0, 1, rs) ** 3 * .1)
chord(title, ['D2', 'A2', 'F3', 'A3', 'D4'], 3.8, .09, 1600)
for i, n in enumerate(['D5', 'F5', 'A5']): put(mus, title + .2 + i * .6, bell(hz(n), 2.0, .5))
if body - title > 4: chord(title + 3.5, ['D2', 'A2', 'D3', 'F3'], body - title - 3.3, .05, 800)
prog = [(['D3', 'F3', 'A3', 'D4'], 'D2'), (['Bb2', 'D3', 'F3', 'Bb3'], 'Bb1'), (['F3', 'A3', 'C4', 'F4'], 'F2'), (['C3', 'E3', 'G3', 'C4'], 'C2')]
tt, k = body, 0
while tt < price - .3:
    notes, bass = prog[k % 4]; dur = 4 * T; br = 900 + (tt - body) * 45
    chord(tt, notes, dur + .3, .045, br); put(mus, tt, piano(hz(bass), dur + .4, .8))
    sub = 8 if tt < (body + price) / 2 else 16
    for j in range(sub):
        if tt + j * dur / sub < price - .1: put(mus, tt + j * dur / sub, piano(hz(notes[j % 4]) * 2, .4, .35))
    tt += dur; k += 1
chord(price, ['D2', 'Eb3', 'A3'], quest - price + .3, .07, 550)
rs = int(min(2.0, quest - price) * SR); put(mus, quest - rs / SR, band(noise(rs), 800, 7000) * np.linspace(0, 1, rs) ** 2 * .08)
chord(quest, ['Bb2', 'F3', 'A3', 'D4'], DUR - quest, .06, 900)
for i, n in enumerate(['A4', 'D5', 'C5', 'A4', 'E5', 'D5']):
    if quest + .3 + i * .95 < DUR - 1: put(mus, quest + .3 + i * .95, bell(hz(n), 2.2, .45))

def ambience(amb, seg):
    amb += band(noise(len(amb)), 80, 600) * .012
