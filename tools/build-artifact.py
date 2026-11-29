import sys
import os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
out = sys.argv[1]
css = open(R + 'assets/css/style.css').read()
js = '\n'.join(open(R + 'assets/js/' + f).read() for f in ['content.js'] + ['modules/m%d.js' % i for i in range(1, 8)] + ['art.js', 'app.js'])
html = '''<title>SCA·AI</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Source+Serif+4:opsz,wght@8..60,400;8..60,700&display=swap" rel="stylesheet">
<style>
''' + css + '''
body::before { content: ""; position: fixed; inset: 0 0 auto; height: env(safe-area-inset-top, 0px); z-index: 60; background: var(--hue); }
</style>
<div id="app"></div>
<script>document.documentElement.setAttribute("data-spa", "");</script>
<script>
''' + js + '''
</script>
'''
open(out, 'w').write(html)
print(len(html))
