"""One full turn of the backyard's view: flat LA (left), downtown (behind Mira), Mount San Antonio (right)."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d, gaussian_filter
S, H, OUT = 1536, 651, sys.argv[1]
lap = round(.2 * S)
def load(f): return np.asarray(Image.open(f).convert('RGB').resize((S, H), Image.LANCZOS), 'f4') / 255
def lum(a):
    g = a.mean(2); return g - gaussian_filter(g, 8)
def shift(strip, ref):
    F = np.fft.fft2(lum(ref)) * np.conj(np.fft.fft2(lum(strip))); c = np.fft.ifft2(F / (abs(F) + 1e-3)).real
    r = range(-10, 11); return max(((c[y, x], y, x) for y in r for x in r))
def rows(a): return gaussian_filter1d(a.mean(1), 14, axis=0) + .01
def settle(a, keep=.64, horizon=.585):
    """the mountain a little lower, so its summit fits in the picture; the edge that joins downtown stays as it is"""
    out = a.copy(); y0 = horizon * H; y = np.arange(H)
    for x in range(S):
        t = np.clip((x / S - .2) / .2, 0, 1); k = 1 - (1 - keep) * t * t * (3 - 2 * t)
        src = np.where(y < y0, np.maximum(0, y0 - (y0 - y) / k), y)
        i = np.floor(src).astype(int); f = (src - i)[:, None]; out[:, x] = a[i, x] * (1 - f) + a[np.minimum(i + 1, H - 1), x] * f
    return out
def smooth(n): x = np.linspace(0, 1, n); return (x * x * (3 - 2 * x))[None, :, None]
for w in ('day', 'morning', 'twilight', 'night'):
    city = load(f'img/city-{w}.jpg'); pano = np.zeros((H, 4 * S, 3), 'f4'); at = round(1.5 * S); pano[:, at:at + S] = city
    sides = {}
    for s in ('left', 'right'):
        a = load(f'pano/{s}-{w}.jpg')
        if s == 'right': a = settle(a)[:, ::-1]; ref = city[:, ::-1][:, :lap]      # work with the join on the right
        else: ref = city[:, :lap]
        score, y, x = shift(a[:, -lap:], ref); a = np.roll(a, (y, x), (0, 1))
        if x > 0: a[:, :x] = a[:, x:x + 1]
        if y > 0: a[:y] = a[y:y + 1]
        if y < 0: a[y:] = a[y - 1:y]
        gain = np.clip(rows(ref) / rows(a[:, -lap:]), .4, 2.5)[:, None]
        fall = np.clip((np.arange(S) - .1 * S) / (.75 * S), 0, 1); fall = (fall * fall * (3 - 2 * fall))[None, :, None]
        a = np.clip(a * gain ** fall, 0, 1); print(w, s, 'shift', y, x, 'score %.2f' % score, 'gain %.2f-%.2f' % (gain.min(), gain.max()))
        sides[s] = a
    L, R = sides['left'], sides['right'][:, ::-1]; k = smooth(lap)
    x = at - (S - lap); pano[:, x:at] = L[:, :-lap]; pano[:, at:at + lap] = L[:, -lap:] * (1 - k) + city[:, :lap] * k
    e = at + S; pano[:, e - lap:e] = city[:, -lap:] * (1 - k) + R[:, :lap] * k; pano[:, e:e + S - lap] = R[:, lap:]
    # the last stretch, mostly behind the house: both sides mirrored, fading into each other
    a0, a1 = e + S - lap, 4 * S + x; n = a1 - a0; mr = R[:, ::-1][:, :n]; ml = L[:, ::-1][:, -n:]
    if mr.shape[1] < n: mr = np.concatenate([mr, R[:, :n - S]], 1)
    if ml.shape[1] < n: ml = np.concatenate([L[:, -(n - S):], ml], 1)
    k = np.clip((np.linspace(0, 1, n) - .02) / .18, 0, 1); k = (k * k * (3 - 2 * k))[None, :, None]; f = mr * (1 - k) + ml * k
    pano[:, a0:4 * S] = f[:, :4 * S - a0]; pano[:, :x] = f[:, 4 * S - a0:]
    # one even sky across the joins, down to just above the summit (lower beside it, where the join is)
    low = np.full(4 * S, .33); low[round(2.3 * S):round(2.6 * S)] = .42; low = gaussian_filter1d(low, 25, mode='wrap')
    m = np.clip((low[None] - np.arange(H)[:, None] / H) / .05, 0, 1)[..., None]
    pano = pano * (1 - m) + gaussian_filter1d(pano, 170, axis=1, mode='wrap') * m
    pano = np.clip(pano + (np.random.default_rng(1).random(pano.shape[:2])[..., None] - .5) / 255 * m, 0, 1)
    Image.fromarray((pano * 255).round().astype('u1')).save(f'{OUT}/view-patio-{w}.jpg', quality=84, optimize=True, progressive=True)
    a = Image.open(f'pano/forest-{w}.jpg').convert('RGB').resize((2048, 868), Image.LANCZOS)
    a = 255 * (np.asarray(a, 'f4') / 255) ** {'day': .8, 'morning': .85, 'twilight': .8, 'night': 1}[w]
    a = Image.fromarray((a * ([.5, .62, .78] if w == 'night' else 1)).round().astype('u1'))
    a.save(f'{OUT}/view-forest-{w}.jpg', quality=80, optimize=True, progressive=True)
