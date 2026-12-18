# score.py : the iq10en score (59 s, D minor). Run by engine/audio/mix.py with its helpers in scope.
# 0-3.4 hook: a pulse that speeds up into the first jump | 3.4-14.3 calm room, music box | 14.3 hit + title
# 18.6-42.2 the climb: an arpeggio loop that gets brighter each day | 42.2-52.2 the price: drone, almost nothing
# 52.2-59 the question: soft, open bells
T = 60 / 100
tt, step = .2, .45
while tt < 2.65:
    put(mus, tt, piano(hz('D2'), .5, .7)); put(mus, tt, piano(hz('D3'), .4, .35)); tt += step; step = max(.09, step * .8)
rs = int(1.6 * SR); put(mus, 1.1, band(noise(rs), 1500, 9000) * np.linspace(0, 1, rs) ** 3 * .12)
chord(2.7, ['D2', 'A2', 'D3', 'F3'], 11.8, .06, 700)
for i, n in enumerate(['A4', 'F4', 'D5', 'C5', 'A4', 'F4', 'E4', 'D4', 'A4', 'F4', 'D5', 'C5']): put(mus, 3.6 + i * .85, bell(hz(n), 1.8, .5))
chord(14.3, ['D2', 'A2', 'F3', 'A3', 'D4'], 4.4, .09, 1600)
for i, n in enumerate(['D5', 'F5', 'A5']): put(mus, 14.6 + i * .6, bell(hz(n), 2.0, .5))
prog = [(['D3', 'F3', 'A3', 'D4'], 'D2'), (['Bb2', 'D3', 'F3', 'Bb3'], 'Bb1'), (['F3', 'A3', 'C4', 'F4'], 'F2'), (['C3', 'E3', 'G3', 'C4'], 'C2')]
tt, k = 18.6, 0
while tt < 42.0:
    notes, bass = prog[k % 4]; dur = 4 * T; br = 900 + (tt - 18.6) * 40
    chord(tt, notes, dur + .3, .045, br); put(mus, tt, piano(hz(bass), dur + .4, .8))
    sub = 8 if tt < 31 else 16
    for j in range(sub):
        if tt + j * dur / sub < 42.1: put(mus, tt + j * dur / sub, piano(hz(notes[j % 4]) * 2, .4, .35))
    tt += dur; k += 1
chord(42.2, ['D2', 'A2', 'D3'], 2.6, .05, 700)
chord(44.6, ['D2', 'Eb3', 'A3'], 7.8, .07, 550)
rs = int(2.4 * SR); put(mus, 49.6, band(noise(rs), 800, 7000) * np.linspace(0, 1, rs) ** 2 * .08)
chord(52.2, ['Bb2', 'F3', 'A3', 'D4'], 6.8, .06, 900)
for i, n in enumerate(['A4', 'D5', 'C5', 'A4', 'E5', 'D5']): put(mus, 52.5 + i * .95, bell(hz(n), 2.2, .45))

def ambience(amb, seg):
    amb += band(noise(len(amb)), 80, 600) * .012
