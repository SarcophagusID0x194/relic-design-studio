"""Run with Python 3.9 or newer. No third-party packages needed."""
from pathlib import Path
import base64,json
src=Path(__file__).resolve().parent
root=src.parent
def read(name):return (src/name).read_text(encoding='utf8')
def js(value):return json.dumps(value,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
data=json.loads(read('catalog.json'))
art=['data:image/png;base64,'+base64.b64encode(next((root/'gallery').glob(name+'*.png')).read_bytes()).decode() for name in ['01-','02-','03-','04-','05-','06-','归队之前-']]
rows=[l.split('|') for l in read('lessons.txt').splitlines() if l.strip()]
assert len(rows)==24 and all(len(l)==8 for l in rows)
for i,a in enumerate(data):
 if i<4:a['page']=read('lesson%d.html'%(i+1))
 else:
  a['page']=read('studio.html').replace('@@TITLE',a['title']).replace('@@LESSON',str(i+1)).replace('@@CHAPTERS',js(rows[(i-4)*6:(i-3)*6])).replace('@@REF',a['ref']).replace('@@IMAGE','__PIC%d__'%a['pic'][0])
result=read('shell.html').replace('@@DATA',js(data)).replace('@@ART',js(art))
(root/'遗物志-装备设计课合集.html').write_bytes(result.encode('utf8'))
print('Built standalone HTML',len(result))
