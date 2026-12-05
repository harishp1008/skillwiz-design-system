"""Compare two screenshot folders story by story.

Usage: python3 tooling/visual/compare.py <baseline dir> <candidate dir> [--prefix campus-]
A baseline story <id> is matched to <prefix><id> in the candidate. Exits 1 on any pixel difference or missing story.
"""
import argparse, os, sys
from PIL import Image, ImageChops

ap = argparse.ArgumentParser(); ap.add_argument('base'); ap.add_argument('cand'); ap.add_argument('--prefix', default='')
a = ap.parse_args()
ids = sorted(f[:-4] for f in os.listdir(a.base) if f.endswith('.png'))
bad = []
for i in ids:
    c = os.path.join(a.cand, a.prefix + i + '.png')
    if not os.path.exists(c): bad.append(f'{i}: missing'); continue
    x = Image.open(os.path.join(a.base, i + '.png')).convert('RGB'); y = Image.open(c).convert('RGB')
    if x.size != y.size: bad.append(f'{i}: size {x.size} -> {y.size}'); continue
    d = ImageChops.difference(x, y); box = d.getbbox()
    if box: bad.append(f'{i}: differs in {box}, max {max(e[1] for e in d.getextrema())}/255')
print(f'{len(ids)} stories: {len(ids) - len(bad)} identical, {len(bad)} different')
for b in bad: print('  ' + b)
sys.exit(1 if bad else 0)
