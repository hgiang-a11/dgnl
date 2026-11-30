"""Vẽ biểu tượng app và màn hình chào cho Android.
Chạy: python3 scripts/make-icons.py  → tạo ảnh trong resources/android/res/
Quy trình build trên GitHub chép thư mục này vào android/app/src/main/res/.
"""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', 'resources', 'android', 'res')
FONT_PATHS = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf']
BG1, BG2 = (139, 92, 246), (61, 139, 255)
DARK = (10, 10, 20)


def font(size):
    for p in FONT_PATHS:
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def gradient(size, c1=BG1, c2=BG2):
    w, h = size
    g = Image.new('RGB', (w, h))
    px = g.load()
    for y in range(h):
        for x in range(w):
            t = (x + y) / (w + h - 2)
            px[x, y] = tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))
    return g


def mark(s):
    """Bong bóng chat chữ "Aa" + ngôi sao, nền trong suốt, cỡ s×s."""
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # Bóng mờ
    sh = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    ds = ImageDraw.Draw(sh)
    ds.rounded_rectangle([s * .14, s * .2, s * .86, s * .74], radius=s * .16, fill=(20, 10, 60, 110))
    sh = sh.filter(ImageFilter.GaussianBlur(s * .03))
    im.alpha_composite(sh, (0, int(s * .03)))
    # Bong bóng
    d.rounded_rectangle([s * .14, s * .18, s * .86, s * .72], radius=s * .16, fill=(255, 255, 255, 255))
    d.polygon([(s * .30, s * .70), (s * .26, s * .86), (s * .44, s * .71)], fill=(255, 255, 255, 255))
    # Chữ Aa
    f = font(int(s * .30))
    text = 'Aa'
    box = d.textbbox((0, 0), text, font=f)
    tw, th = box[2] - box[0], box[3] - box[1]
    d.text((s * .5 - tw / 2 - box[0], s * .45 - th / 2 - box[1]), text, font=f, fill=(108, 77, 246, 255))
    # Ngôi sao
    import math
    cx, cy, r1, r2 = s * .80, s * .20, s * .12, s * .05
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        r = r1 if i % 2 == 0 else r2
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    glow = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    ImageDraw.Draw(glow).polygon(pts, fill=(255, 213, 74, 200))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(s * .02)))
    d.polygon(pts, fill=(255, 213, 74, 255))
    return im


def rounded(size, radius):
    m = Image.new('L', (size, size), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=255)
    return m


def full_icon(size, circle=False):
    big = 512
    bg = gradient((big, big)).convert('RGBA')
    bg.alpha_composite(mark(big))
    mask = Image.new('L', (big, big), 0)
    if circle:
        ImageDraw.Draw(mask).ellipse([0, 0, big - 1, big - 1], fill=255)
    else:
        mask = rounded(big, int(big * .22))
    out = Image.new('RGBA', (big, big), (0, 0, 0, 0))
    out.paste(bg, (0, 0), mask)
    return out.resize((size, size), Image.LANCZOS)


def save(img, rel):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, optimize=True)


DENS = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
for name, k in DENS.items():
    save(full_icon(int(48 * k)), f'mipmap-{name}/ic_launcher.png')
    save(full_icon(int(48 * k), circle=True), f'mipmap-{name}/ic_launcher_round.png')
    fg_size = int(108 * k)
    fg = Image.new('RGBA', (fg_size, fg_size), (0, 0, 0, 0))
    m = mark(int(fg_size * .62)).resize((int(fg_size * .62),) * 2, Image.LANCZOS)
    fg.alpha_composite(m, (int(fg_size * .19), int(fg_size * .19)))
    save(fg, f'mipmap-{name}/ic_launcher_foreground.png')

os.makedirs(os.path.join(ROOT, 'values'), exist_ok=True)
with open(os.path.join(ROOT, 'values', 'ic_launcher_background.xml'), 'w', encoding='utf-8') as fh:
    fh.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#6C4DF6</color>\n</resources>\n')

SPLASH = {'drawable': (480, 320)}
for name, (w, h) in {'mdpi': (320, 480), 'hdpi': (480, 800), 'xhdpi': (720, 1280), 'xxhdpi': (960, 1600), 'xxxhdpi': (1280, 1920)}.items():
    SPLASH['drawable-port-' + name] = (w, h)
    SPLASH['drawable-land-' + name] = (h, w)
for folder, (w, h) in SPLASH.items():
    img = Image.new('RGBA', (w, h), DARK + (255,))
    glow = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    gs = int(min(w, h) * .7)
    ImageDraw.Draw(glow).ellipse([w / 2 - gs / 2, h / 2 - gs / 2, w / 2 + gs / 2, h / 2 + gs / 2], fill=(91, 72, 220, 90))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(gs * .18)))
    isz = int(min(w, h) * .3)
    img.alpha_composite(full_icon(isz), (int(w / 2 - isz / 2), int(h / 2 - isz / 2 - min(w, h) * .05)))
    f = font(max(12, int(min(w, h) * .06)))
    d = ImageDraw.Draw(img)
    t = 'Học Tiếng Anh'
    b = d.textbbox((0, 0), t, font=f)
    d.text((w / 2 - (b[2] - b[0]) / 2, h / 2 + isz / 2 + min(w, h) * .02), t, font=f, fill=(235, 235, 250, 255))
    save(img.convert('RGB'), folder + '/splash.png')

save(full_icon(512), '../../icon-512.png')
print('Đã tạo biểu tượng và màn hình chào trong', os.path.normpath(ROOT))
