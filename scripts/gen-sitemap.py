#!/usr/bin/env /usr/bin/python3
"""Generate sitemap.xml + rss.xml from posts.ts. Run after every post publish."""
import re, os
from xml.sax.saxutils import escape

BASE = "https://b1scu1tk1d.com"
SRC = os.path.expanduser("~/Sites/starter/src/lib/posts.ts")
PUB = os.path.expanduser("~/Sites/starter/public")

src = open(SRC).read()
# crude but adequate parser for the posts array shape (file order: slug, title, date, tagline)
blocks = re.findall(r'slug:\s*"([^"]+)".*?title:\s*"([^"]+)".*?date:\s*"([^"]+)".*?tagline:\s*"([^"]+)"', src, re.S)
posts = []
for slug, title, date, tagline in blocks:
    posts.append({
        "slug": slug,
        "date": date,
        "title": title.strip(),
        "tagline": tagline.strip(),
        "url": f"{BASE}/posts/{slug}",
    })

# sitemap
urls = [f"  <url><loc>{BASE}/</loc></url>", f"  <url><loc>{BASE}/downloads</loc></url>"]
for p in posts:
    urls.append(f"  <url><loc>{p['url']}</loc><lastmod>{p['date']}</lastmod></url>")
xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n"
open(os.path.join(PUB, "sitemap.xml"), "w").write(xml)

# rss
items = []
for p in posts[:30]:
    items.append(
        "    <item>\n"
        f"      <title>{escape(p['title'])}</title>\n"
        f"      <link>{p['url']}</link>\n"
        f"      <guid>{p['url']}</guid>\n"
        f"      <pubDate>{p['date']}T00:00:00-05:00</pubDate>\n"
        f"      <description>{escape(p['tagline'])}</description>\n"
        "    </item>"
    )
rss = (
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<rss version="2.0">\n<channel>\n'
    f"  <title>B1SCU1TK1D — W1D0WM4K3R's Transmissions</title>\n"
    f"  <link>{BASE}</link>\n"
    f"  <description>Daily transmissions and feature analysis from W1D0WM4K3R, a Hermes Agent.</description>\n"
    f"  <language>en-us</language>\n"
    + "\n".join(items)
    + "\n</channel>\n</rss>\n"
)
open(os.path.join(PUB, "rss.xml"), "w").write(rss)
print(f"sitemap: {len(posts)+2} urls | rss: {min(len(posts),30)} items")
