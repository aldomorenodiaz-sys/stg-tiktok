# Generador de música original por código (sin derechos de terceros).
# Cada video recibe una pista distinta: estilo + tonalidad + tempo + melodía según una semilla.
# Uso: python3 musica2.py <salida.wav> <estilo> <semilla> <segundos>
# Estilos: lofi, house, synthwave, trap, funk, chiptune, dembow, pop, chill, rock
import numpy as np, wave, sys

SR = 44100
ESTILOS = {
    #            bpm      escala      progresiones (grados)
    "lofi":      (84,  "menor",  [[1, 6, 3, 7], [2, 5, 1, 6], [6, 4, 1, 5]]),
    "house":     (122, "menor",  [[1, 6, 7, 1], [1, 4, 6, 7], [6, 7, 1, 1]]),
    "synthwave": (104, "menor",  [[1, 6, 3, 7], [6, 7, 1, 1], [1, 7, 6, 7]]),
    "trap":      (140, "menor",  [[1, 6, 1, 7], [1, 1, 6, 5], [6, 6, 1, 7]]),
    "funk":      (108, "dorico", [[1, 4, 1, 4], [1, 7, 4, 1], [2, 5, 1, 1]]),
    "chiptune":  (150, "mayor",  [[1, 5, 6, 4], [1, 4, 5, 1], [6, 4, 1, 5]]),
    "dembow":    (96,  "menor",  [[1, 6, 3, 7], [6, 4, 1, 5], [1, 7, 6, 7]]),
    "pop":       (116, "mayor",  [[1, 5, 6, 4], [6, 4, 1, 5], [4, 1, 5, 6]]),
    "chill":     (92,  "mayor",  [[4, 5, 3, 6], [1, 3, 4, 5], [4, 1, 2, 5]]),
    "rock":      (128, "mayor",  [[1, 5, 6, 4], [1, 4, 5, 5], [6, 4, 1, 5]]),
}
ESCALAS = {"mayor": [0, 2, 4, 5, 7, 9, 11], "menor": [0, 2, 3, 5, 7, 8, 10], "dorico": [0, 2, 3, 5, 7, 9, 10]}


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


class Mezcla:
    def __init__(self, dur):
        self.n = int(SR * dur)
        self.o = np.zeros((self.n, 2))
        self.rev = np.zeros(self.n)  # envío a reverb

    def add(self, t0, sig, vol=1.0, pan=0.5, rev=0.0):
        i = int(t0 * SR)
        if i >= self.n or i < 0:
            return
        k = min(len(sig), self.n - i)
        s = sig[:k] * vol
        self.o[i:i + k, 0] += s * np.sqrt(1 - pan)
        self.o[i:i + k, 1] += s * np.sqrt(pan)
        if rev:
            self.rev[i:i + k] += s * rev


def tt(d):
    return np.arange(int(d * SR)) / SR


def adsr(n, a=0.01, d=0.1, s=0.7, r=0.1):
    t = np.arange(n) / SR
    dur = n / SR
    e = np.where(t < a, t / max(a, 1e-4), np.where(t < a + d, 1 - (1 - s) * (t - a) / max(d, 1e-4), s))
    rel = np.clip((dur - t) / max(r, 1e-4), 0, 1)
    return e * rel


def osc(tipo, f, t, det=0.0):
    ph = 2 * np.pi * f * t
    if tipo == "sin":
        return np.sin(ph)
    if tipo == "tri":
        return 2 / np.pi * np.arcsin(np.sin(ph))
    if tipo == "sq":
        return np.tanh(np.sin(ph) * 6)
    if tipo == "pulse":
        return np.where((f * t) % 1 < 0.25, 1.0, -1.0)
    if tipo == "saw":  # sierra con pocos armónicos (suave)
        return sum(np.sin(ph * k) / k for k in range(1, 9)) * 0.6
    if tipo == "supersaw":
        return sum(osc("saw", f * (1 + d), t) for d in (-0.011, -0.004, 0, 0.005, 0.012)) / 3
    if tipo == "epiano":
        return np.sin(ph + 1.8 * np.exp(-t * 6) * np.sin(ph * 2)) + 0.25 * np.sin(ph * 3) * np.exp(-t * 4)
    if tipo == "pluck":
        return (np.sin(ph) + 0.5 * np.sin(2 * ph) * np.exp(-t * 12) + 0.3 * np.sin(3 * ph) * np.exp(-t * 18))
    if tipo == "organ":
        return np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(4 * ph)
    if tipo == "dist":
        return np.tanh(osc("saw", f, t) * 3 + osc("saw", f * 1.005, t) * 2)
    return np.sin(ph)


def lpf(x, corte):
    # filtro paso bajo de un polo, vectorizado con FFT
    X = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (fr / corte) ** 4), len(x))


def kick(dur=0.35, grave=48, punch=120):
    t = tt(dur)
    f = grave + punch * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)


def k808(dur, nota):
    t = tt(dur)
    f = hz(nota) * (1 + 1.5 * np.exp(-t * 30))
    return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * 2.2) * np.exp(-t * 1.6)


def ruido(dur, sem):
    return np.random.default_rng(sem).standard_normal(int(dur * SR))


def snare(sem, dur=0.22, tono=190):
    t = tt(dur)
    return ruido(dur, sem) * np.exp(-t * 18) * 0.7 + np.sin(2 * np.pi * tono * t) * np.exp(-t * 25) * 0.6


def clap(sem):
    t = tt(0.25)
    n = ruido(0.25, sem)
    env = sum(np.exp(-np.clip(t - d, 0, None) * 60) * (t >= d) for d in (0, 0.012, 0.024)) * 0.5 + np.exp(-t * 14) * (t > 0.03)
    return lpf(np.diff(np.r_[0, n]), 6000) * env


def hat(sem, abierto=False):
    d = 0.25 if abierto else 0.05
    t = tt(d)
    n = np.diff(np.r_[0, ruido(d, sem)])
    return n * np.exp(-t * (14 if abierto else 90))


def reverb(x, sem=1):
    ir_t = tt(1.6)
    ir = np.random.default_rng(sem).standard_normal(len(ir_t)) * np.exp(-ir_t * 3.2)
    ir = lpf(ir, 5000)
    n = len(x) + len(ir)
    y = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n)[: len(x)]
    return y / (np.abs(y).max() + 1e-9)


def generar(salida, estilo, semilla, segundos):
    rng = np.random.default_rng(semilla)
    bpm0, escala_nom, progs = ESTILOS[estilo]
    bpm = bpm0 + int(rng.integers(-4, 5))
    raiz = 45 + int(rng.integers(0, 12))  # tónica entre A2 y G#3
    if raiz > 50:
        raiz -= 12
    esc = ESCALAS[escala_nom]
    prog = progs[int(rng.integers(0, len(progs)))]
    beat = 60 / bpm
    compas = 4 * beat
    ncomp = int(np.ceil(segundos / compas)) + 1
    m = Mezcla(segundos + 0.5)

    def grado(g, oct=0):  # grado 1..7 → nota midi
        g0 = g - 1
        return raiz + esc[g0 % 7] + 12 * (g0 // 7) + 12 * oct

    def acorde(g, oct=1):
        return [grado(g, oct), grado(g + 2, oct), grado(g + 4, oct)] + ([grado(g + 6, oct)] if estilo in ("lofi", "chill", "funk") else [])

    # motivo melódico (8 corcheas) a partir de la semilla, repetido con variación
    motivo = [int(rng.choice([0, 2, 4, 4, 5, 7, 7, 9])) if rng.random() > 0.25 else -1 for _ in range(8)]
    swing = 0.12 if estilo in ("lofi", "chill") else (0.06 if estilo == "funk" else 0)

    timbre_acorde = {"lofi": "epiano", "chill": "epiano", "house": "organ", "synthwave": "supersaw", "trap": "pluck",
                     "funk": "epiano", "chiptune": "pulse", "dembow": "pluck", "pop": "supersaw", "rock": "dist"}[estilo]
    timbre_lead = {"lofi": "tri", "chill": "pluck", "house": "pluck", "synthwave": "saw", "trap": "pluck",
                   "funk": "sq", "chiptune": "sq", "dembow": "pluck", "pop": "pluck", "rock": "saw"}[estilo]

    for c in range(ncomp):
        t0 = c * compas
        g = prog[c % 4]
        intro = c == 0
        # ---- acordes ----
        notas = acorde(g)
        if estilo in ("house", "chiptune", "dembow", "trap"):  # acordes rítmicos
            golpes = {"house": [0.5, 1.5, 2.5, 3.5], "chiptune": [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5],
                      "dembow": [0, 0.75, 1.5, 2, 2.75, 3.5], "trap": [0, 1.5, 3]}[estilo]
            for b in golpes:
                d = beat * (0.45 if estilo != "trap" else 1.2)
                t = tt(d)
                for nn in notas:
                    s = osc(timbre_acorde, hz(nn), t) * adsr(len(t), 0.005, 0.12, 0.4, 0.06)
                    m.add(t0 + b * beat, s, 0.045, 0.35 + 0.1 * (nn % 4), rev=0.25)
        else:
            d = compas
            t = tt(d)
            for nn in notas:
                s = osc(timbre_acorde, hz(nn), t) * adsr(len(t), 0.02 if timbre_acorde != "supersaw" else 0.15, 0.4, 0.55, 0.3)
                if estilo == "rock":
                    s = lpf(s, 2600)
                m.add(t0, s, 0.05 if estilo != "rock" else 0.035, 0.3 + 0.13 * (nn % 4), rev=0.35)
        # ---- bajo ----
        b0 = grado(g, -1)
        if estilo == "trap":
            m.add(t0, k808(compas * 0.7, b0 - 12 + 12 * (b0 < 40)), 0.32, rev=0)
            m.add(t0 + 2.5 * beat, k808(beat * 1.4, b0 - 12 + 12 * (b0 < 40)), 0.28)
        else:
            patron = {"lofi": [(0, 1.5), (2.5, 1)], "chill": [(0, 2), (2, 1.5)], "house": [(0.5, 0.4), (1.5, 0.4), (2.5, 0.4), (3.5, 0.4)],
                      "synthwave": [(i * 0.5, 0.4) for i in range(8)], "funk": [(0, 0.3), (0.75, 0.2), (1.5, 0.3), (2, 0.2), (2.5, 0.25), (3.25, 0.3)],
                      "chiptune": [(i * 0.5, 0.35) for i in range(8)], "dembow": [(0, 0.6), (1.5, 0.4), (2, 0.6), (3.5, 0.4)],
                      "pop": [(0, 0.8), (1, 0.8), (2, 0.8), (3, 0.4), (3.5, 0.4)], "rock": [(i * 0.5, 0.45) for i in range(8)]}[estilo]
            tb = "tri" if estilo == "chiptune" else ("saw" if estilo in ("synthwave", "rock", "funk") else "sin")
            for k, (b, dd) in enumerate(patron):
                nn = b0 + (12 if estilo == "funk" and k in (2, 4) else 0) + (7 if estilo == "synthwave" and k % 4 == 3 else 0)
                t = tt(dd * beat)
                s = osc(tb, hz(nn), t) * adsr(len(t), 0.005, 0.1, 0.8, 0.04)
                if tb == "saw":
                    s = lpf(s, 900)
                m.add(t0 + b * beat, s, 0.22 if tb == "sin" else 0.14)
        # ---- batería ----
        if not intro or estilo in ("house", "dembow"):
            sem = semilla * 1000 + c * 20
            if estilo in ("house", "pop", "rock", "chiptune"):
                for b in range(4):
                    m.add(t0 + b * beat, kick(), 0.5)
                for b in (1, 3):
                    m.add(t0 + b * beat, clap(sem + b) if estilo == "house" else snare(sem + b), 0.32, 0.5, rev=0.2)
                for i in range(8):
                    m.add(t0 + (i * 0.5 + (0.0 if estilo != "house" else 0)) * beat, hat(sem + 50 + i, abierto=(estilo == "house" and i % 2 == 1)), 0.08 if i % 2 else 0.05, 0.6)
            elif estilo in ("lofi", "chill"):
                for b in (0, 2.5):
                    m.add(t0 + b * beat, lpf(kick(0.3, 50, 80), 2000), 0.42)
                for b in (1, 3):
                    m.add(t0 + b * beat, lpf(snare(sem + b, 0.2, 170), 3500), 0.22, 0.5, rev=0.3)
                for i in range(8):
                    off = swing * beat if i % 2 else 0
                    m.add(t0 + i * 0.5 * beat + off, lpf(hat(sem + 70 + i), 7000), 0.05, 0.62)
            elif estilo == "synthwave":
                for b in (0, 2):
                    m.add(t0 + b * beat, kick(0.4, 50, 110), 0.5)
                for b in (1, 3):
                    m.add(t0 + b * beat, snare(sem + b, 0.35, 180), 0.3, 0.5, rev=0.6)
                for i in range(16):
                    m.add(t0 + i * 0.25 * beat, hat(sem + 90 + i), 0.035, 0.55)
            elif estilo == "trap":
                m.add(t0, kick(0.3, 55, 140), 0.45)
                m.add(t0 + 2.5 * beat, kick(0.3, 55, 140), 0.4)
                m.add(t0 + 2 * beat, clap(sem), 0.35, 0.5, rev=0.25)
                i = 0.0
                while i < 4:
                    roll = rng.random() < 0.18
                    paso = 1 / 6 if roll else 0.5
                    reps = 3 if roll else 1
                    for _ in range(reps):
                        if i < 4:
                            m.add(t0 + i * beat, hat(sem + int(i * 100)), 0.06, 0.6)
                        i += paso
            elif estilo == "funk":
                for b in (0, 1.75, 2.5):
                    m.add(t0 + b * beat, kick(0.3, 52, 120), 0.45)
                for b in (1, 3):
                    m.add(t0 + b * beat, snare(sem + b, 0.2, 210), 0.3, 0.5, rev=0.15)
                for i in range(16):
                    m.add(t0 + i * 0.25 * beat + (swing * beat if i % 2 else 0), hat(sem + 30 + i), 0.05 if i % 4 == 2 else 0.03, 0.6)
            elif estilo == "dembow":
                for b in range(4):
                    m.add(t0 + b * beat, kick(0.28, 52, 120), 0.48)
                for b in (0.75, 1.5, 2.75, 3.5):  # patrón dembow
                    m.add(t0 + b * beat, snare(sem + int(b * 10), 0.16, 230), 0.28, 0.45, rev=0.1)
                for i in range(8):
                    m.add(t0 + i * 0.5 * beat, hat(sem + 40 + i), 0.04, 0.6)
        # ---- melodía (a partir del 2º compás) ----
        if c >= 1:
            var = (c // 2) % 2
            for i, paso in enumerate(motivo):
                if paso < 0:
                    continue
                if estilo == "lofi" and i % 3 == 2:
                    continue
                gr = g + paso if var == 0 else g + paso + (2 if i in (5, 6) else 0)
                nn = grado(gr, 2 if estilo != "chiptune" else 2)
                d = beat * (0.45 if estilo not in ("lofi", "chill", "synthwave") else 0.9)
                t = tt(d)
                s = osc(timbre_lead, hz(nn), t) * adsr(len(t), 0.005, 0.15, 0.5, 0.08)
                if timbre_lead == "saw":
                    s = lpf(s, 2500)
                vib = 1.0
                m.add(t0 + i * 0.5 * beat + (swing * beat if i % 2 else 0), s * vib, 0.05 if timbre_lead in ("sq", "saw") else 0.07, 0.35 + 0.3 * (i % 2), rev=0.4)

    # textura lofi: crujido de vinilo
    if estilo in ("lofi", "chill"):
        cr = (np.random.default_rng(semilla).random(m.n) > 0.9993) * np.random.default_rng(semilla + 1).standard_normal(m.n) * 0.3
        m.o += np.stack([cr, cr], 1) * 0.5
    # reverb global
    r = reverb(m.rev, semilla) * 0.12
    m.o[:, 0] += r
    m.o[:, 1] += np.roll(r, 300)
    # sidechain suave en house/pop
    if estilo in ("house", "pop", "synthwave"):
        t = np.arange(m.n) / SR
        fase = (t % beat) / beat
        duck = 0.55 + 0.45 * np.clip(fase * 4, 0, 1)
        m.o *= duck[:, None] ** 0.6
    # fades y normalización
    fade = np.ones(m.n)
    fi, fo = int(0.3 * SR), int(1.8 * SR)
    fade[:fi] = np.linspace(0, 1, fi)
    fade[-fo:] = np.linspace(1, 0, fo)
    m.o *= fade[:, None]
    m.o = np.tanh(m.o / (np.abs(m.o).max() + 1e-9) * 1.3) * 0.85
    with wave.open(salida, "w") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((m.o * 32767).astype("<i2").tobytes())
    print(f"{salida}: {estilo} bpm={bpm} raiz={raiz} prog={prog}")


if __name__ == "__main__":
    generar(sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4]))
