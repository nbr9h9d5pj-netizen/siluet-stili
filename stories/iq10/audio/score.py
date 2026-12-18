# score.py : the iq10 score (22 s, D minor). Run by engine/audio/mix.py with its helpers in scope.
# 0-2.6 quiet room: pad + music box | 2.6-5.0 the brain speeds up: pulse that doubles | 5.0 hit + title
# 8.0-14.0 the montage: driving arpeggio | 14.0-17.2 tension: low drone + riser | 17.2-22 question: soft bells
T = 60 / 96
chord(0, ['D2', 'A2', 'D3', 'F3'], 5.2, .06, 700)
for i, n in enumerate(['A4', 'F4', 'D5', 'C5']): put(mus, .3 + i * .6, bell(hz(n), 1.8, .55))
# pulse that speeds up into the hit
tt, step = 2.6, .5
while tt < 4.95:
    put(mus, tt, piano(hz('D2'), .5, .7)); put(mus, tt, piano(hz('D3'), .4, .35)); tt += step; step = max(.09, step * .8)
rs = int(1.2 * SR); put(mus, 3.8, band(noise(rs), 1500, 9000) * np.linspace(0, 1, rs) ** 3 * .14)
# title (5.0 - 8.0): big low chord
chord(5.0, ['D2', 'A2', 'F3', 'A3', 'D4'], 3.2, .09, 1600)
for i, n in enumerate(['D5', 'F5', 'A5']): put(mus, 5.2 + i * .45, bell(hz(n), 2.0, .5))
# montage (8.0 - 14.0): arpeggio in sixteenths over a four-chord loop
prog = [(['D3', 'F3', 'A3', 'D4'], 'D2'), (['Bb2', 'D3', 'F3', 'Bb3'], 'Bb1'), (['F3', 'A3', 'C4', 'F4'], 'F2'), (['C3', 'E3', 'G3', 'C4'], 'C2')]
tt, k = 8.0, 0
while tt < 13.9:
    notes, bass = prog[k % 4]; dur = 4 * T
    chord(tt, notes, dur + .3, .05, 1000); put(mus, tt, piano(hz(bass), dur + .4, .8))
    for j in range(16):
        if tt + j * T / 4 < 13.95: put(mus, tt + j * T / 4, piano(hz(notes[j % 4]) * 2, .4, .4))
    tt += dur * .75; k += 1
# tension (14.0 - 17.2): drone and a rising noise, nothing else
chord(14.0, ['D2', 'Eb3', 'A3'], 3.4, .07, 600)
rs = int(3.0 * SR); put(mus, 14.1, band(noise(rs), 800, 7000) * np.linspace(0, 1, rs) ** 2 * .1)
# question (17.2 - 22): soft, open, unresolved
chord(17.2, ['Bb2', 'F3', 'A3', 'D4'], 4.6, .06, 900)
for i, n in enumerate(['A4', 'D5', 'C5', 'A4', 'E5']): put(mus, 17.4 + i * .8, bell(hz(n), 2.2, .5))

def ambience(amb, seg):
    # a quiet room tone under everything; no birds, no city
    amb += band(noise(len(amb)), 80, 600) * .012
