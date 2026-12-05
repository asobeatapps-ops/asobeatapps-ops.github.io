from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import re,struct,subprocess,json
ROOT=Path(__file__).resolve().parents[1]
class Page(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.refs=[];self.meta={};self.scripts=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag=='script':self.scripts.append(a)
  if tag=='meta':
   key=a.get('property',a.get('name',''))
   if key.startswith(('og:','twitter:')):
    assert key not in self.meta,key
    self.meta[key]=a.get('content')
  if tag in ['a','link','script','img']:
   ref=a.get('src',a.get('href',''))
   if ref and not ref.startswith(('https:','http:','mailto:','#','data:')):self.refs.append(ref.split('?')[0])
for path in [ROOT/'index.html',ROOT/'privacy.html']:
 parser=Page();text=path.read_text();parser.feed(text);assert len(parser.ids)==len(set(parser.ids)),path
 for ref in parser.refs:assert (path.parent/ref.split('?')[0]).is_file(),(path,ref)
 if path.name=='index.html':
  assert parser.meta['twitter:card']=='summary_large_image'
  assert parser.meta['og:image']==parser.meta['twitter:image']
  assert parser.meta['og:image'].startswith('https://')
  assert not any(s.get('src','').startswith('https://') for s in parser.scripts)
  assert 'resultAd' in parser.ids
for path in (ROOT/'js').glob('*.js'):
 subprocess.run(['node','--check',str(path)],check=True)
 for ref in re.findall(r"from\s+['\"]([^'\"]+)['\"]",path.read_text()):assert (path.parent/ref.split('?')[0]).is_file(),(path,ref)
 assert 'innerHTML' not in path.read_text(),path
 assert not re.search(r'\bfetch\s*\(',path.read_text()),path
png=(ROOT/'assets/ogp.png').read_bytes();assert png[:8]==b'\x89PNG\r\n\x1a\n';assert struct.unpack('>II',png[16:24])==(1200,630);assert len(png)<5_000_000
css=(ROOT/'style.css').read_text();assert css.count('{')==css.count('}')
assert (ROOT/'assets/fonts/rpg-jp.woff').read_bytes()[:4]==b'wOFF'
for ref in re.findall(r"url\(['\"]?([^'\")]+)",css):assert (ROOT/ref).is_file(),ref
assert 'たたかう</button>' in (ROOT/'index.html').read_text()
assert 'maximum-scale' not in (ROOT/'index.html').read_text()
assert '.primary,.secondary' in css and 'min-height:52px' in css
print('PASS: HTML IDs, local links, module graph and JS syntax, static unique OGP metadata, valid 1200×630 PNG, no external runtime scripts or fetch, scalable viewport, CSS structure')
