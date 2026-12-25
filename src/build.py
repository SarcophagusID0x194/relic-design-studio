"""Build the repository entry and a standalone offline copy. Python 3.9+."""
from pathlib import Path
import base64,json
src=Path(__file__).resolve().parent
root=src.parent
def read(name):return (src/name).read_text(encoding='utf8')
def js(value):return json.dumps(value,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
data=json.loads(read('catalog.json'))
pics=[next((root/'gallery').glob(name+'*.png')) for name in ['01-','02-','03-','04-','05-','06-','归队之前-']]
rows=[l.split('|') for name in ['lessons.txt','advanced.txt'] for l in read(name).splitlines() if l.strip()]
assert len(rows)==(len(data)-4)*6 and all(len(l)==8 for l in rows)
for i,a in enumerate(data):
 if i<4:a['page']=read('lesson%d.html'%(i+1))
 else:a['chapters']=rows[(i-4)*6:(i-3)*6]
template=read('studio.html').replace('@@ADVANCED',read('advanced.js'))
shell=read('shell.html').replace('@@DATA',js(data)).replace('@@SHARED',js(template))
for title,art in [('equipment.html',[p.relative_to(root).as_posix() for p in pics]),('遗物志-装备设计课合集.html',['data:image/png;base64,'+base64.b64encode(p.read_bytes()).decode() for p in pics])]:
 home='<a href="index.html" style="color:inherit">← 课程首页</a>' if title=='equipment.html' else '<span>课程目录</span>'
 output=shell.replace('@@HOME',home).replace('@@ART',js(art))
 (root/title).write_bytes(output.encode('utf8'))
 print('Built',title,len(output))

# Assemble both Fog Harbor volumes from their four-step lessons.
fog=[]
for name in ['pigment.txt','direction.txt']:
 for line in read(name).splitlines():
  if not line.strip():continue
  if line.startswith('#'):
   header=line[1:].split('|')
   assert len(header)==3
   fog.append(header+[[]])
  else:
   step=line.split('|')
   assert len(step)==5
   fog[-1][-1].append(step)
assert len(fog)==16 and all(len(c[-1])==4 for c in fog)
(root/'fog.html').write_bytes(read('fog.html').replace('@@LESSONS',js(fog)).encode('utf-8'))
print('Built fog.html',len(fog),'lessons')
