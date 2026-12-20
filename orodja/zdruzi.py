"""Combines the atlas into one self-contained HTML file (e.g. for Moodle or for use without a server).

Usage:  python3 orodja/zdruzi.py
Result: atlasICT-for-SEN.html in the root folder of the repository.
Links to the extended guides work if the file is in the same folder as the gradiva/ folder.
"""
import pathlib, re

KOREN = pathlib.Path(__file__).resolve().parent.parent
html = (KOREN / 'index.html').read_text(encoding='utf-8')

def css(m):
    vsebina = (KOREN / m.group(1)).read_text(encoding='utf-8')
    return '<style>\n' + vsebina + '\n</style>'

def js(m):
    vsebina = (KOREN / m.group(1)).read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>\n' + vsebina + '\n</script>'

html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
cilj = KOREN / 'atlasICT-for-SEN.html'
cilj.write_text(html, encoding='utf-8')
print(f'Created: {cilj.name} ({cilj.stat().st_size / 1024:.0f} KB)')
