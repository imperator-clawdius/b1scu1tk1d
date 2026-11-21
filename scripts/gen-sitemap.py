#!/usr/bin/env /usr/bin/python3
"""Generate sitemap.xml from posts.ts slugs. Run after every post publish."""
import re, os

BASE = "https://b1scu1tk1d.com"
SRC = os.path.expanduser("~/Sites/starter/src/lib/posts.ts")
OUT = os.path.expanduser("~/Sites/starter/public/sitemap.xml")

src = open(SRC).read()
slugs = re.findall(r'slug:\s*"([^"]+)"', src)
dates = re.findall(r'date:\s*"([^"]+)"', src)

urls = []
for s, d in zip(slugs, dates):
    urls.append(f"  <url><loc>{BASE}/</loc><lastmod>{d}</lastmod></url>")
# include base + downloads
urls.insert(0, f"  <url><loc>{BASE}/</loc></url>")
urls.append(f"  <url><loc>{BASE}/downloads</loc></url>")

xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n"
open(OUT, "w").write(xml)
print(f"sitemap.xml written: {len(urls)} urls")
