# score.py : the iq10v3 score (50.5 s, D minor). Run by engine/audio/mix.py with its helpers in scope.
# 0-3.3 hook pulse into the first jump | 3.3-7.4 room + witness, music box | 7.4 hit + title | 11.2-18.8 number and rule
# 18.8-36.8 the climb: arpeggio that gets busier | 36.8-45 the price: drone | 45-50.5 the question: soft bells
T = 60 / 100
tt, step = .15, .45
while tt < 2.55:
    put(mus, tt, piano(hz('D2'), .5, .7)); put(mus, tt, piano(hz('D3'), .4, .35)); tt += step; step = max(.09, step * .8)
rs = int(1.5 * SR); put(mus, 1.0, band(noise(rs), 1500, 9000) * np.linspace(0, 1, rs) ** 3 * .12)
chord(2.6, ['D2', 'A2', 'D3', 'F3'], 5.0, .06, 700)
for i, n in enumerate(['A4', 'F4', 'D5', 'C5', 'A4']): put(mus, 3.4 + i * .8, bell(hz(n), 1.8, .5))
chord(7.4, ['D2', 'A2', 'F3', 'A3', 'D4'], 4.0, .09, 1600)
for i, n in enumerate(['D5', 'F5', 'A5']): put(mus, 7.6 + i * .6, bell(hz(n), 2.0, .5))
chord(11.2, ['D2', 'A2', 'D3', 'F3'], 4.4, .055, 800)
tt, step = 15.4, .4
while tt < 18.7: put(mus, tt, piano(hz('A2'), .4, .5)); tt += step
prog = [(['D3', 'F3', 'A3', 'D4'], 'D2'), (['Bb2', 'D3', 'F3', 'Bb3'], 'Bb1'), (['F3', 'A3', 'C4', 'F4'], 'F2'), (['C3', 'E3', 'G3', 'C4'], 'C2')]
tt, k = 18.8, 0
while tt < 36.6:
    notes, bass = prog[k % 4]; dur = 4 * T; br = 900 + (tt - 18.8) * 45
    chord(tt, notes, dur + .3, .045, br); put(mus, tt, piano(hz(bass), dur + .4, .8))
    sub = 8 if tt < 27.8 else 16
    for j in range(sub):
        if tt + j * dur / sub < 36.7: put(mus, tt + j * dur / sub, piano(hz(notes[j % 4]) * 2, .4, .35))
    tt += dur; k += 1
chord(36.8, ['D2', 'A2', 'D3'], 1.6, .05, 700)
chord(38.2, ['D2', 'Eb3', 'A3'], 7.0, .07, 550)
rs = int(2.0 * SR); put(mus, 43.0, band(noise(rs), 800, 7000) * np.linspace(0, 1, rs) ** 2 * .08)
chord(45.0, ['Bb2', 'F3', 'A3', 'D4'], 5.5, .06, 900)
for i, n in enumerate(['A4', 'D5', 'C5', 'A4', 'E5']): put(mus, 45.3 + i * .95, bell(hz(n), 2.2, .45))

def ambience(amb, seg):
    amb += band(noise(len(amb)), 80, 600) * .012
