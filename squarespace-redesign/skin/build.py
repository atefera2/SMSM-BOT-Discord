#!/usr/bin/env python3
"""Build the Squarespace page skin from the design preview.

preview/index.html is the single source of truth for the design. This script
takes its CSS, its header/menu/footer markup and its page templates, scopes
the CSS under #smsm so it can't clash with Squarespace, swaps the preview's
local photos for the same photos in the site's own Squarespace image library,
and writes the two Code Injection files:

  ../smsm-header-injection.html   Code Injection > HEADER (hides the old layout while the new one loads)
  ../smsm-footer-injection.html   Code Injection > FOOTER (the skin itself, plus the original motion script)

Run:  python3 squarespace-redesign/skin/build.py
"""
import base64
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
KIT = HERE.parent
PREVIEW = KIT / 'preview' / 'index.html'
CONTENT = KIT / 'preview' / 'content.json'
QR_SVG = KIT / 'preview' / 'files' / 'zelle-guide-qr.svg'
LEGACY = HERE / 'legacy-motion.html'

CDN = 'https://images.squarespace-cdn.com/content/v1/6749b9d9d7004928894ef854/'
# preview photo -> the same photo in the site's Squarespace image library (matched by image fingerprint)
IMAGES = {
    'aerial.webp': '609f3c3e-9900-4419-a2b9-28851bf07c6c/DJI_20240920185452_0046_D.jpg',
    'altar.webp': '1732884966755-TDKZ65VIBB5HV4CFHX2O/IMG_5581.jpg',
    'announcements.webp': 'db5d4dd5-87ad-41a8-8cca-28779e76afb0/Note+Nov+21%2C+2026.png',
    'bishop.webp': '1732884962785-ORE37JKG0PM8U9641OSL/18300870_10155543840149271_2404870800318170464_n.jpg',
    'blessing.webp': '43a320fb-0599-44b3-a0ae-905a47cc4a4b/smsmmiddleschoolretreat-625.jpg',
    'candles.webp': '1732884968980-2D8XEW8ME2RKUYNVALRS/DSC02110.JPG',
    'censers.webp': '1732884970443-OQ4L6FO782YYQ7VLV0B7/shoryas',
    'congregation.webp': '60bf30dc-a4d3-4b01-b76e-c3991885d72f/smsmmiddleschoolretreat-607.jpg',
    'coptic-cross.webp': '1732884972037-TMFWVW0MO998O1C8U9AL/2000px-Coptic_cross.svg.png',
    'coptic-reader.gif': '5b88b15a-e89b-4e1d-8eb0-85ce0df32c20/applogo+%281%29.gif',
    'diocese-logo.webp': '1732884962789-C14VA23M15J0XX7JEP7W/NYNE-Logo-Final-w-MAP.png',
    'festival.webp': '1732884957404-7JPHB6U4AJ8MMC7ZJOWD/12493397_10101689855188704_1015650285117185126_o.jpg',
    'fr-mark.webp': '76a56c08-3e92-4d97-951c-17af0d2bcc2c/smsmmiddleschoolretreat-039.jpg',
    'hero-sanctuary.webp': 'f3a5d319-dbed-43ef-a604-e198f838d258/P1000415.jpg',
    'holy-family.webp': '4d3cb427-5b40-42aa-9111-f94218497f17/P1000403.jpg',
    'icon-christ.webp': '11b9b87f-f101-4a4c-9469-25d5103d507f/273143418_10166673670140019_8196868112208882798_n.jpg',
    'iconostasis.webp': 'add91e71-dd7b-4e86-9c6e-9f297e6b17fe/smsmmiddleschoolretreat-616.jpg',
    'interior-wide.webp': '1732884968250-ZVGY0FB4HL33DOIIQD8Q/20171208_193519.jpg',
    'liturgy.webp': '3626f763-0c81-4747-b9f4-62a64f7c8af0/smsmmiddleschoolretreat-614.jpg',
    'logo.webp': '6b90fd89-bc8c-4266-90e9-65c8e58b78cb/StMary_StMoses_Logo_1000x1000.webp',
    'pews.webp': '6c11a46d-86ce-456d-b423-841f75eee87c/EDE8EC0E-5A34-4E2B-AC6B-536A4BE284EA.JPG',
    'pope.webp': '1732884962076-848164J41MIBBZ7WKM61/42704322_10157140300379271_7829146943002509312_o.jpg',
    'saints-icons.webp': 'b894e965-a3c7-4afc-8fd1-36d685b8aadf/P1040287-2.jpg',
    'storm.webp': '1732884955933-VH3NLSSR4Y9G80HLR5S7/artworks-000072423471-2bl9pp-t500x500.jpg',
    'sunday-school.webp': 'abfada98-25e4-41be-9b74-e0bf962b28ae/P1000466.jpg',
    'youth.webp': 'bc0f0228-7be8-4b97-886f-fa86b4437a26/smsmmiddleschoolretreat-017.jpg',
}

# Rules the skin needs on top of the preview's CSS: beat Squarespace's !important rules,
# hide the old layout, and style the live pieces (form, calendar) that the skin adopts.
EXTRA_CSS = r"""
html.smsm-on #siteWrapper{display:none!important}
html.smsm-on,html.smsm-on body{background:light-dark(#fbfbfd,#000);color-scheme:light dark}
#smsm{color-scheme:light dark;background:var(--bg);color:var(--ink);font:17px/1.55 var(--sans);text-align:left;overflow-x:clip}
#smsm [hidden]{display:none!important}
#smsm h1,#smsm h2,#smsm h3,#smsm h4{font-family:var(--sans)!important;font-weight:500!important;color:inherit;text-transform:none;border:0!important;padding-bottom:0!important}
#smsm h3{letter-spacing:-.015em!important;line-height:1.18!important}
#smsm .tile h3{color:#fff}
#smsm blockquote{font-family:var(--serif)!important;font-size:clamp(24px,2.8vw,32px)!important;line-height:1.32!important}
#smsm .ways blockquote{font-size:20px!important}
#smsm p,#smsm li{font-family:inherit!important}
#smsm a:hover{color:inherit}
#smsm a.more:hover,#smsm .article a:hover{color:var(--link)}
#smsm .btn.red:hover,#smsm .btn.ghost:hover{color:#fff}
#smsm .btn.gold:hover{color:#2b1500}
#smsm .btn.line:hover{color:var(--ink)}
#smsm .howto.solo{grid-template-columns:minmax(0,1fr)}
#smsm .calframe{margin-top:34px;border-radius:24px;overflow:hidden;background:var(--card);box-shadow:0 1px 3px rgba(0,0,0,.04),0 22px 50px -26px rgba(60,0,0,.22)}
#smsm .calframe iframe{display:block;width:100%;height:min(78vh,720px);border:0}
#smsm .smsm-form .sqs-block{padding:0!important}
#smsm .smsm-form .form-title,#smsm .smsm-form .form-wrapper{font-family:var(--sans)}
#smsm .smsm-form input,#smsm .smsm-form textarea,#smsm .smsm-form select{border-radius:14px!important;border:1px solid var(--line)!important;background:var(--card)!important;color:var(--ink)!important;font:16px var(--sans)!important;padding:13px 15px!important}
#smsm .smsm-form input:focus,#smsm .smsm-form textarea:focus{border-color:var(--gold)!important;box-shadow:0 0 0 4px color-mix(in srgb,var(--gold) 22%,transparent)!important;outline:none}
#smsm .smsm-form label,#smsm .smsm-form legend,#smsm .smsm-form .title,#smsm .smsm-form .description{font:14px var(--sans)!important;color:var(--muted)!important}
#smsm .smsm-form button[type=submit],#smsm .smsm-form .form-submit-button{border-radius:980px!important;background:var(--red)!important;color:#fff!important;font:500 17px var(--sans)!important;min-height:44px;padding:0 22px!important;border:0!important}
@view-transition{navigation:auto}
"""

HEADER = """<!--
  St. Mary & St. Moses page skin, part 1 of 2.
  Paste into: Website > Pages > Custom Code > Code Injection > HEADER.
  Hides the old layout for a moment while the new one draws, so visitors never see it flash.
  If the footer part is missing or fails, the normal page shows again after 2.5 seconds.
  Add ?noskin to any address (stmarystmoses.com/?noskin) to see the plain Squarespace page.
-->
<script>
(function(){if(window.top!==window.self||/[?&]noskin\\b/.test(location.search))return;
var h=document.documentElement;h.classList.add('smsm-pending');
setTimeout(function(){h.classList.remove('smsm-pending')},2500);})();
</script>
<style>html.smsm-pending body{visibility:hidden}</style>
"""


def between(text, start, end):
    i = text.index(start)
    j = text.index(end, i)
    return text[i:j]


def split_top(css):
    """Split CSS into top-level (prelude, body) items; body None for statements."""
    out, i, n = [], 0, len(css)
    while i < n:
        j = i
        while j < n and css[j] not in '{;':
            j += 1
        if j >= n:
            break
        prelude = css[i:j].strip()
        if css[j] == ';':
            out.append((prelude, None)); i = j + 1; continue
        depth, k = 1, j + 1
        while depth:
            depth += {'{': 1, '}': -1}.get(css[k], 0)
            k += 1
        out.append((prelude, css[j + 1:k - 1]))
        i = k
    return out


def scope_selector(sel):
    sel = sel.strip()
    if sel.startswith('::view-transition') or sel.startswith('from') or sel.startswith('to'):
        return sel
    if sel.startswith(':root[data-theme'):
        return None
    sel = sel.replace(':root:not([data-theme=light])', ':root')
    sel = re.sub(r'^\.js\s+', '', sel)
    if sel == 'html':
        return 'html.smsm-on'
    if sel in (':root', 'body'):
        return '#smsm'
    for pre in (':root ', 'body '):
        if sel.startswith(pre):
            sel = sel[len(pre):]
    if sel.startswith('.menu-open '):
        return '#smsm.menu-open ' + sel[len('.menu-open '):]
    return '#smsm ' + sel


def scope(css):
    out = []
    for prelude, body in split_top(css):
        if body is None:
            out.append(prelude + ';'); continue
        if prelude.startswith('@keyframes'):
            out.append(prelude.replace('@keyframes ', '@keyframes smsm-') + '{' + body + '}')
        elif prelude.startswith('@'):
            out.append(prelude + '{' + scope(body) + '}')
        else:
            sels = [s for s in (scope_selector(x) for x in prelude.split(',')) if s]
            if sels:
                out.append(','.join(sels) + '{' + body.strip() + '}')
    text = '\n'.join(out)
    return re.sub(r'animation:\s*(cue|vt-out|vt-in)\b', r'animation:smsm-\1', text)


def main():
    page = PREVIEW.read_text()
    css = between(page, '<style>', '</style>')[len('<style>'):]
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = scope(css) + EXTRA_CSS

    chrome = between(page, '<header class="nav"', '<script>')
    chrome = re.sub(r'<main id="main">.*?</main>', '<main id="main"></main>', chrome, flags=re.S)
    chrome = re.sub(r'<p class="fine">.*?</p>',
                    '<p class="fine">© St. Mary &amp; St. Moses Coptic Orthodox Church, North Tonawanda, NY</p>', chrome)
    chrome = chrome.replace('<a class="brand" href="#home">', '<a class="brand" href="#home" data-r="home">')

    js = between(page, 'const esc =', 'const nav = $(')
    js = js.replace('let C = {};\n', '')
    assert 'const PAGES' in js and 'let C' not in js

    images = {k: CDN + v for k, v in IMAGES.items()}
    qr = 'data:image/svg+xml;base64,' + base64.b64encode(QR_SVG.read_bytes()).decode()
    content = json.dumps(json.loads(CONTENT.read_text()), ensure_ascii=False, separators=(',', ':'))

    runtime = (HERE / 'runtime.js').read_text()
    for key, val in {
        '__TEMPLATES__': js,
        '__CONTENT__': content,
        '__IMAGES__': json.dumps(images, separators=(',', ':')),
        '__QR_SVG__': json.dumps(qr),
        '__CHROME__': json.dumps(chrome),
        '__CSS__': json.dumps(css),
    }.items():
        assert runtime.count(key) >= 1, key
        runtime = runtime.replace(key, val.replace('\\', '\\\\') if False else val)
    runtime = runtime.replace('</script', '<\\/script')

    footer = ('<!--\n  St. Mary & St. Moses page skin, part 2 of 2. Built by squarespace-redesign/skin/build.py from preview/index.html.\n'
              '  Paste into: Website > Pages > Custom Code > Code Injection > FOOTER, replacing what is there.\n'
              '  It redraws the main pages in the new design, using the site\'s own photos and text.\n'
              '  It never runs inside the Squarespace editor, and pages it doesn\'t know keep their normal layout.\n-->\n'
              '<script>\n' + runtime + '</script>\n' + LEGACY.read_text())
    (KIT / 'smsm-skin.js').write_text(runtime)
    loader = ('<!--\n  St. Mary & St. Moses page skin, part 2 of 2, SMALL VERSION.\n'
              '  Use this INSTEAD of smsm-footer-injection.html only if Squarespace refuses the big one.\n'
              '  It loads smsm-skin.js from the repository through jsDelivr (a free public CDN).\n'
              '  Replace REF with a branch name (main) or a commit id. jsDelivr can take up to 12 hours to notice a change on a branch;\n'
              '  a commit id is instant.\n-->\n'
              '<script src="https://cdn.jsdelivr.net/gh/atefera2/SMSM-BOT-Discord@REF/squarespace-redesign/smsm-skin.js" defer></script>\n'
              + LEGACY.read_text())
    (KIT / 'smsm-footer-loader.html').write_text(loader)
    (KIT / 'smsm-header-injection.html').write_text(HEADER)
    (KIT / 'smsm-footer-injection.html').write_text(footer)
    print('header %d bytes, footer %d bytes' % (len(HEADER.encode()), len(footer.encode())))


if __name__ == '__main__':
    main()
