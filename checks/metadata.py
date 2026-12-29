from pathlib import Path
import json,re,xml.etree.ElementTree as ET
base='https://starskyworks.com'
ns='{http://www.sitemaps.org/schemas/sitemap/0.9}'
root=ET.parse("sitemap.xml").getroot()
assert root.tag==ns+'urlset', "Invalid sitemap namespace"
assert all(node.tag==ns+'url' and len(node.findall(ns+'loc'))==1 for node in root)
urls={node.findtext(ns+'loc') for node in root}
assert len(urls)==len(root), "Duplicate sitemap URL"
assert urls and base+'/' in urls
seen=set()
for url in urls:
 assert url.startswith(base+'/')
 page=(Path('.'+url[len(base):])/'index.html').read_text()
 assert f'rel="canonical" href="{url}"' in page
 assert f'property="og:url" content="{url}"' in page
 schema=json.loads(re.search('application/ld\\+json">(.*?)</script>',page)[1])
 assert schema["url"]==url
 img=re.search('property="og:image" content="(.*?)"',page)[1]
 assert img.startswith(base+'/share/') and Path('.'+img[len(base):]).is_file()
 assert img not in seen
 seen.add(img)
 assert 'starsky.productions@protonmail.com' not in page
print(len(seen),'canonical URLs, structured data and preview cards passed')
