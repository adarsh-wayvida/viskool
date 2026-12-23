import re
lines = open(r'src/app/courses/ai-integrated-digital-marketing/page.jsx', encoding='utf-8').read().splitlines()
for i,l in enumerate(lines,1):
    if '<section' in l and 'id="' in l:
        m=re.search(r'id="([^"]+)"', l)
        if m:
            print(i, m.group(1))
