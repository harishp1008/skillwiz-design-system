"""Screenshot Storybook stories for visual comparison.

Usage: python3 tooling/visual/screenshot.py <storybook-static url> <out dir> [--ids a,b,c] [--map-labels]

Each story gets a fresh page, so stories shot earlier can't change how later ones rasterise.
Animations, transitions and the caret are switched off, and fonts are awaited.
--map-labels undoes the renames of the two-system split in visible text only
(--cmp- back to --sw-, campus paths back to the old ones, "Campus/" section prefix removed),
so a remaining pixel difference is a real visual change, not a renamed label.
"""
import argparse, json, urllib.request
from playwright.sync_api import sync_playwright

UNDO_RENAMES = r"""() => {
  const map = [[/--cmp-/g, '--sw-'], [/campus\/components\//g, 'src/components/'],
    [/campus\/tokens\/component\/component\.json/g, 'tokens/component.json'],
    [/Campus\/(Components|Foundations|Icons)\//g, '$1/']];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { let t = n.nodeValue; for (const [r, s] of map) t = t.replace(r, s); if (t !== n.nodeValue) n.nodeValue = t; }
}"""
FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}'

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('url'); ap.add_argument('out'); ap.add_argument('--ids'); ap.add_argument('--map-labels', action='store_true')
    ap.add_argument('--chrome', default='/usr/bin/google-chrome')
    a = ap.parse_args()
    ids = a.ids.split(',') if a.ids else [e['id'] for e in json.load(urllib.request.urlopen(f'{a.url}/index.json'))['entries'].values() if e['type'] == 'story']
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=a.chrome, args=['--no-sandbox', '--font-render-hinting=none'])
        for i in ids:
            pg = b.new_page(viewport={'width': 1280, 'height': 900}, device_scale_factor=1)
            pg.goto(f'{a.url}/iframe.html?id={i}&viewMode=story'); pg.wait_for_load_state('networkidle')
            pg.add_style_tag(content=FREEZE); pg.evaluate('document.fonts.ready')
            if a.map_labels: pg.evaluate(UNDO_RENAMES)
            pg.wait_for_timeout(400)
            pg.screenshot(path=f'{a.out}/{i}.png', full_page=True); pg.close()
        b.close()
    print(len(ids), 'stories')

if __name__ == '__main__':
    main()
