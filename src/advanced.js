const controlsPlus={
9:['主色 朱红 松绿 靛蓝','鲜艳度 近灰 温和 鲜艳','主色明暗 暗 中 亮 极亮','辅色面积 窄边 半肩 整肩','环境 中性 冷夜 炉边','金色分布 印章 包边 满缀'],
10:['材料 钢铁 皮革 织布 白瓷 骨片','下缘 薄 中 厚','固定件 无 单钉 双带','抬臂 垂下 平举 高举','工序 装配 成形 平坯'],
11:['档案 甲 乙 丙 丁 戊 己','磨损 原状 握处 整面 新缠带','修补 无 补片 再裂','附着 保留 去除'],
12:['甲况 新甲 旧甲','画法 草图 精绘','纹样 单枚 成组 满铺','光点 脸 胸徽 下摆'],
13:['笼门 关闭 半开 开启','鸟的位置 笼中 门边 笼外','扣印 完整 分裂 相对','藤蔓 无 初生 攀满'],
14:['载体 头盔 兵器 门拱 徽记 地图 技能 界面','缺口 小 中 大','方向 正向 镜像 半转','变化 单个 套叠 模进','形态 整环 断续 碎片 波纹'],
15:['人生阶段 侍从 受封 老兵 囚徒 流浪 赎罪 无名','胸徽 随阶段 完整 摘除','锁链 随阶段 腕前 腰边 胸前','旧布 随阶段 保留 隐去'],
16:['环境 永夜 火山 潮滩','工艺 本地 分片绳扎 整铸','灯火 集中 分散','徽记 本地 永夜 火山 潮滩'],
17:['方案 甲 乙 丙 丁 戊','灯位 原案 肩架 胸挂','灯光 原案 加亮 压暗','饰边 原案 减少 加密'],
18:['阵营 夜灯院 铸誓炉 苇桥盟','类别 套装 武器 首领 场景','职业 守闸人 引魂人 断锁人 探潮者','遗物 第一件 第二件']
};
const atlasNames=['夜灯院','铸誓炉','苇桥盟'],jobs=['守闸人','引魂人','断锁人','探潮者'],weapons=['引渡钩','录名杖','赦铁钳','灰烬斧','渡绳弓','分潮叉'],bosses=['守名长老','熔刑官','千结船母'],places=['长夜碑廊','断誓熔庭','浮苇渡口'];
const palette=[['#375773','#bdced8','#f4c271'],['#862f25','#544040','#ff9551'],['#25645d','#c1ad7b','#9eeed6']];
let direction=[0,0,1],uid=0;
const atxy=(x,y,s,k)=>group('translate('+x+' '+y+') scale('+s+')',k);
function poly(points,col,edge=ink,w=2){return path('M'+points+'Z',col,edge,w)}
function strut(x,y,a,b,c,w=3){return line('M'+x+' '+y+'L'+a+' '+b,c,w)}
function gem(x,y,r,c=gold){return atxy(x,y,r/10,poly('0 -13L10 0L0 13L-10 0',c))}
function ring(x,y,r,t=1,dir=0,pieces=0,color=brass){
let gap=[22,61,124][t],arc=360-gap,N=[1,3,6,1][pieces],l=arc/N;
return group('translate('+x+' '+y+') '+['','scale(-1 1)','rotate(180)'][dir],repeat(N,i=>'<circle r="'+r+'" transform="rotate('+(-47+gap/2+l*i)+')" fill="none" stroke="'+color+'" stroke-width="'+(r*.112+1)+'" stroke-dasharray="'+(r*Math.PI*(l-(N>1?10:0))/180)+' '+(7*r)+'"/>')+circ(.93*r,-.34*r,.105*r,color)+
(pieces===3?group('scale('+(r/60)+')',line('M-80 20Q-40 -22 0 7T84 -16','#8bd9cf',6)):''))
}
function flame(x,y,s,c='#ffd689',power=1){return atxy(x,y,s,circ(0,0,[32,60,17][power],'url(#fire)')+poly('-16 -20L0 -36L16 -20L12 17L0 26L-12 17',ink,brass,2)+poly('-10 -15H10L7 12L0 17L-7 12',power===2?'#ac7841':c)+line('M0 -13V11',power===2?'#d6a070':'#fffde1',3))}
function emblem(f,x,y,s,c){
return atxy(x,y,s,[ring(0,0,23,1,0,0,c)+gem(0,0,7,c),poly('0 -29L25 21H-25',ink,c,4)+gem(0,2,9,c),line('M-26 -12Q-12 -25 0 -12T26 -12M-26 1Q-12 -12 0 1T26 1M-26 14Q-12 1 0 14T26 14',c,5)][f])}
function capColors(f){const [a,b,c]=palette[f];return [a,b,[c,'#f9db88','#aee9ec'][direction[1]]]}
function relic(f,k){
let [a,b,c]=capColors(f);
return line('M0 -90V145',ink,17)+line('M0 -90V145',gold,10)+repeat(8,i=>strut(-7,52+i*8,7,57+i*8,'#402925',5))+gem(0,151,12,c)+[
 path('M-8 -63Q-103 -100 -17 -175Q-55 -120 2 -110L33 -139L11 -64Z',iron,brass,4),
 ring(0,-103,53,1,0,0,c)+flame(0,-101,1,c),
 poly('-8 -58L-63 -130L-39 -179L-41 -137L0 -102L41 -137L39 -179L63 -130L8 -58',iron,c,4),
 poly('0 -126L94 -166Q57 -111 93 -45L0 -80L-27 -64L-11 -104L-28 -148',iron,c,4),
 path('M12 -168Q-180 -32 12 152L-38 -6Z',a,c,6)+line('M12 -168L37 -9L12 152','#f3e5b9',2)+line('M-98 0H80',brass,4)+poly('91 0L68 -9V9',c),
 poly('-10 -54L-57 -95L-55 -160L-36 -107L-10 -99L0 -185L10 -99L36 -107L55 -160L57 -95L10 -54',iron,c,4)
][2*f+k]+circ(0,-60,23,a,ink,3)+emblem(f,0,-60,.7,c)}
function figure(L,a){
let [p,q,r,t,u,w]=a, f=L===18?p:0, job=L===18?r:0, boss=L===18&&q===2, story=L===15, jury=L===17, cost=L===12, color=L===9;
let [cloth,alt,lit]=capColors(f),edge=brass,metal=iron,age=story?p:1,damage=story&&age>=2||cost&&p, trim=cost?r:jury?(t===0?[2,0,1,0,1][p]:t-1):L===18?direction[2]:1;
if(color){let hue=[4,157,219][p],sat=[7,45,86][q];cloth='hsl('+hue+','+sat+'%,'+[18,33,56,82][r]+'%)';alt='hsl('+[155,5,33][p]+','+sat+'%,32%)';lit='#ffcf48';edge=w?brass:'#192a2a';trim=w}
if(cost&&!q){edge='#ab9c78';metal='#676f71';cloth='#4c5960';alt='#91876e';lit='#dfca98'}
if(story){cloth=['#735039','#2c5664','#29444b','#514944','#67523a','#3b544b','#727363'][p];alt='#c1a273';edge=[0,3,4,6].includes(p)?'#867861':brass}
const lightArmor=story&&[0,3,4].includes(p)||jury&&p===1||L===18&&[1,3].includes(job)&&!boss;
let spread=boss?1.65:story?[.63,1.12,1.16,.46,.7,.95,.76][p]:jury?[1.4,.63,.8,.91,1.07][p]:L===18?[1.38,.64,1.04,.75][job]:1;
let k='',cape=story?[140,195,165,88,212,196,150][p]:L===18?[154,218,100,130][job]:190;
if(boss&&f===2) k+=repeat(6,i=>group('rotate('+(60*i)+')',path('M-10 -40Q-250 -113 -74 -204Q-191 -70 -10 -80Z',alt,lit,2)))
if(boss&&f===1) k+=repeat(2,i=>group('scale('+(i?1:-1)+' 1)',poly('84 -107L147 -191L140 -74L232 -33L167 -27L207 81L127 57',metal,lit,5)))
if(boss&&f===0)k+=repeat(9,i=>group('rotate('+(-80+i*20)+' 0 -58)',poly('-11 -125L0 -233L11 -125',i%2?cloth:metal,lit,2)))+ring(0,-54,143,1,0,2,lit)
if(jury&&p===4)k+=line('M-93 -88V-152H93V-88 M0 -152V0',edge,10)
k+=poly('-53 -80L-137 '+cape+'L-48 '+(cape-27)+'L0 '+cape+'L120 '+(cape-12)+'L53 -80',cloth)+poly('-46 -74L-123 '+(cape-12)+'L-70 '+(cape-31)+'L-20 -22','#0003');
for(let sign of [-1,1]){
let arm=poly('12 44L57 48L70 182L92 203H28L25 143',metal)+poly('21 118L67 109L74 133L50 152L23 132',cloth,edge)+line('M33 160L69 150M34 172L70 162M33 194H79',edge,3)+poly('42 -57L85 -42L112 69L84 81L49 -2',metal)+poly('76 15L105 10L116 60L91 65',cloth,edge)+circ(102,72,17,metal,ink,3);
let pauld=group('translate(34 -78) scale('+spread+' 1)',poly(f===2?'0 8L53 -7L87 38L14 46':f===1?'0 8L35 -27L72 -37L85 30L12 45':'0 8Q47 -34 74 13L85 34L12 44',color?(t===2?alt:cloth):lightArmor?cloth:metal,ink,3)+poly('7 29L80 20L85 35L13 46',color&&t===0?cloth:alt,edge)+line('M12 41L83 30',color?alt:edge,5)+repeat(trim*3,i=>circ(18+i*10,32-i*1.3,3,edge)));
k+=group('scale('+sign+' 1)',arm+pauld)}
k+=poly('-45 -76L0 -93L45 -76L60 -21L39 34L74 106L0 '+(L===18&&job===1?186:137)+'L-74 106L-39 34L-60 -21',cloth,ink,4)+poly('0 -75L56 -35L39 34L68 102L0 132','#0a142348')+line('M-51 -37L0 -7L51 -37M-41 25L0 37L41 25 M-63 99L0 125L63 99',edge,4)+poly('-46 23L45 23L47 38L-47 38','#503023',ink)+gem(0,31,11,edge)
if(story?(t===1||t===0&&p!==3):!color)k+=poly('-60 -88L-35 -103L50 -81L36 -62L-46 -72L-73 66L-85 34',story?'#ac7048':alt)+line('M-49 -84L-10 -76',edge,2)
if(!story||(q===1||q===0&&[1,2].includes(p)))k+=circ(0,-29,23,ink,edge,3)+(L===18?emblem(direction[0],0,-29,.75,lit):gem(0,-29,15,lit))
else k+=circ(0,-29,15,'none','#ad9b78',2)
if(trim)k+=repeat(trim*3,i=>gem((i%3-1)*26,60+Math.floor(i/3)*24,7,edge));
if(story&&[0,3,4,6].includes(p)||L===18&&job===1)k+=poly('-43 -73L-32 -132L0 -169L37 -129L47 -71L0 -85',cloth,edge)
else k+=poly('-36 -117Q-30 -161 0 -159Q36 -158 36 -117L31 -84L0 -68L-31 -84',metal,ink,4)
k+=poly('-31 -119L0 -112L31 -119L21 -90L0 -75L-21 -90',ink)+line('M-23 -110L-6 -106M6 -106L23 -110',cost&&t!==0?'#998770':lit,4)+poly('-4 -121L0 -150L5 -121L0 -82',edge)
if(story)k+=line('M-24 -130L-6 -91M-29 -123L-15 -129M-22 -110L-10 -117M-17 -100L-6 -105','#ffe1af',2.6)
if(jury&&p===0||L===18&&f===1||boss&&f===0)k+=poly('-36 -129L-47 -186L-14 -146L0 -193L14 -146L47 -186L36 -129L0 -115',gold,ink)
if(L===18&&f===2)k+=poly('-79 -120L0 -165L79 -120L0 -110',alt,ink,4)
if(L===18&&f===0)k+=ring(0,-114,59,1,0,0,lit)
if(damage)k+=poly('-93 -39L-60 -43L-53 -14L-81 -3','#694330',ink)+repeat(6,i=>strut(-84+i*4,-34,-78+i*4,-17,'#d5bc92',2))+line('M17 47L26 72L11 69L19 94M-24 -62L-15 -53L-27 -49','#e3d7b5',2)
if(story){
let chain=r||[0,0,0,1,2,3,0][p]
if(chain)k+=repeat(17,i=>'<ellipse cx="'+((i-8)*[0,12,6,4][chain])+'" cy="'+([0,80,30,-67][chain]+29*Math.sin(i*Math.PI/16))+'" rx="7" ry="5" stroke="#c3b69a" stroke-width="3" fill="none"/>')
if([1,2,5].includes(p))k+=atxy(107,72,.7,poly('-8 0H8V171L0 196L-8 171',metal)+line('M-30 10H30',gold,9))}
if(cost&&!q)k+=repeat(15,i=>line('M'+(-68+i*6)+' 103l32 -45','#bcad9380',1))+line('M-131 -71L131 -65M0 -195L0 205M-62 22L73 29','#e1caa87a',1)
if(cost)k+=circ(0,[-110,-29,103][t],q?58:23,q?'url(#fire)':'#fff4')
if(jury){let pos=q||[3,4,5,2,6][p];if(pos===1)k+=line('M40 -45L97 -148H146V-112',edge,8);
if(pos===3)k+=ring(0,-117,78,0,0,0,lit);
if(pos===4)k+=line('M102 74V102',edge,5);
if(pos===6)k+=flame(-93,-107,1.32,lit,r);
k+=flame([0,146,0,0,102,146,93][pos],[0,-73,-23,-170,131,-73,-107][pos],pos===2?.75:1.27,lit,r)}
if(L===18){
if(boss||job===0)k+=atxy(100,68,boss?.88:.72,relic(f,boss?1:0))
if(!boss&&job===1)k+=line('M102 191V-116',edge,9)+flame(102,-124,1,lit)
if(!boss&&job===2)k+=group('translate(102 72) rotate(24)',line('M0 -175V92',ink,18)+line('M0 -175V92',gold,10)+poly('-24 -169L78 -203L52 -154L76 -74L-23 -110',iron,lit,4)+emblem(f,12,-139,.75,lit))+group('translate(-115 70) rotate(-25)',poly('-25 -149H20L8 9H-5',iron,lit,3)+line('M-32 -5H32',edge,9))
if(!boss&&job===3)k+=repeat(4,i=>group('translate('+(89+i*10)+' 0) rotate('+(9+i*3)+')',line('M0 -149V69',brass,3)+poly('-8 -171L0 -159L9 -171L5 -131H-5',alt)))+poly('83 -39L145 -32L120 86L87 80',cloth,edge,3)
if(job===0&&!boss)k+=atxy(-108,56,1,poly('-60 -64L0 -87L60 -64L48 36L0 105L-48 36',cloth,edge,5)+emblem(f,0,-6,1.5,lit))
if(job===1&&!boss)k+=flame(-103,111,1.5,lit)
if(job===3&&!boss)k+=atxy(-113,56,.83,poly('12 -168Q-180 -32 12 152L-38 -6',cloth,lit,7)+line('M12 -168L37 -9L12 152','#f3e5b9',2)+emblem(f,-45,0,.8,lit))
if(boss)k+=atxy(-116,49,1,group('scale(-1 1)',relic(f,0)))+emblem(f,0,26,2,lit)
}
return atxy(300,boss?239:218,boss?.87:1,k)}
function shoulder([m,e,b,a,phase]){
const color=[iron,'#8a4930','#496568','#f5e9d0','#c4ac81'][m],th=[3,11,23][e],ang=[0,-69,-117][a]
let t=path('M38 420V201Q86 139 174 128L177 53H251L253 137L303 164L280 420Z','#273438','#9f9175',3)+line('M66 225L184 274L279 237M56 241L183 297L277 253','#8b8373',3);
const arm=poly('-34 -10Q-6 -55 39 -20L48 175L20 228L-25 208L-40 74',iron)+line('M-32 143L39 121M-32 152L39 130',brass,6);
t+=group('translate(299 204) rotate('+ang+')',arm);
let plate='',flat=phase===2;
for(let i=phase?0:2;i>=0;i--){
let d=flat?'M-91 -72H116V41H-91Z':'M-92 -24Q-16 -143 104 -40L133 32L5 9L-99 29Z';
plate+=group('translate('+i*6+' '+i*35+')',group('translate(0 '+th+')',path(d,'#30251e',ink,4))+path(d,color,ink,4)+[
 poly('-65 -37Q-27 -88 35 -62L76 -36L15 -52','#c9d2c6','none'),
 '<path d="M-88 15L5 -3L118 18" fill="none" stroke="#ebc695" stroke-dasharray="6 5" stroke-width="3"/>',
 repeat(14,n=>strut(-74+n*13,-36,-79+n*13,5,'#97aca2',2))+repeat(5,n=>strut(-73,-31+n*8,98,-31+n*8,'#283e41',2)),
 line('M-51 -38Q-6 -57 56 -35','#fff',8)+line('M33 -50L16 -25L29 -19L19 6M16 -25L-9 -34','#8b8072',2),
 repeat(36,n=>circ(45+Math.cos(n)*n*1.23,-16+Math.sin(n*3)*18,n%3+1,'#876540'))+line('M-78 -11Q-38 -42 15 -33','#e4d2a9',5)
][m]+line(flat?'M-89 34H115':'M-92 21L4 1L127 23',brass,3))}
if(!phase&&b===2)plate+=repeat(2,i=>group('translate('+(-55+i*115)+' 0)',poly('-10 -42H10V106H-10','#582f20')+repeat(4,j=>circ(0,-32+39*j,5,gold,ink))));
if(phase===0&&b===1)plate+=circ(0,1,13,gold,ink,3)
return (phase?'':t)+group('translate('+(phase?300:299)+' '+(phase?228:162)+') rotate('+(phase?0:ang*[0,.34,.57][b])+')',plate)}
function blade([p,m,fix,hide]){
let k=poly('0 -197L32 -146L24 61L0 80L-24 61L-32 -146',iron,ink,4)+poly('0 -193L-26 -140L-18 57L0 65','#bec7bc','none')+line('M0 -168V42','#525b5c',5)+poly('-13 68H13V166H-13','#572c22')+repeat(11,i=>strut(-13,76+i*8,13,81+i*8,m===3?'#f3da9c':'#ae7951',4))+gem(0,179,19,gold)+poly('-93 79L-83 48L-30 55L0 40L30 55L83 48L93 79L34 72L0 92L-34 72',gold)+gem(0,64,17,'#32625d');
if([1,3,4].includes(p))k+=repeat(p===1?4:9,i=>group('translate('+((i%2?1:-1)*(31-i*.64))+' '+(-132+i*21)+') scale('+(i%2?1:-1)+' 1)',poly('3 -6L-9 1L3 6','#263435','none')+line('M-9 1L-21 12','#f4eccb',1.5)))
if(m===1||m===0&&p===1)k+=line('M-9 100L-6 136','#fce4b5',6)+line('M5 99L9 138','#c1995e',4)
if(m===2||p===4||p===3)k+=repeat(p===4?170:52,i=>circ(Math.sin(i*19)*20,-135+(i*31)%293,i%5+1,p===4?'#44685b99':'#6a402865'))
if(!hide){
if(p===2)k+=repeat(5,i=>gem(0,-116+i*28,6,gold))+line('M-18 -99L-14 41','#fffad6',3)
if(p===3)k+=poly('-47 58L-87 139L-60 118L-53 163L-29 69','#752c23')
if(p===4)k+=repeat(26,i=>circ(Math.cos(i)*41,Math.sin(3*i)*21+54,3+i%7,'#8b8261','#ded0a5',2))
if(p===5)k+=repeat(2,i=>group('scale('+(i?1:-1)+' 1)',poly('49 42L71 52L83 163L61 145L48 171L58 77','#942f29',brass)+repeat(4,n=>gem(64,76+n*19,4,brass))))}
if(p===3)k+=line('M-6 -105L14 -78L-19 -51L7 -42L-8 -31',ink,3)
if(fix)k+=poly('-29 -82H29V-39H-29','#ad7f4b')+circ(17,-61,4,ink)+circ(-17,-61,4,ink)
if(fix===2)k+=line('M-6 -104L15 -78L-4 -62L6 -46L-10 -23',ink,4)
return group('translate(300 225) rotate(29)',k)}

function cage([d,b,s,g]){
let t=ring(245,60,28,0,0,0,brass)+path('M99 350V218Q100 100 245 82Q388 100 389 218V350Z','#101b1bb0',gold,8)+repeat(7,i=>line('M245 85Q'+(135+i*36)+' 131 '+(134+i*36)+' 219V350','#ac885a',4))+poly('75 346H414L398 371H92',gold)+line('M92 216H397',gold,8)+ring(245,155,24,0)
t+=poly('243 219H389V344H243','#182626',brass,2)+group('translate(389 219) scale('+[-1,-.4,.88][d]+' 1)',poly('0 0H144V124H0','#253536',brass,5)+repeat(4,i=>strut(24+i*31,4,24+i*31,123,brass,4))+group('translate(133 58)',repeat(2,i=>group('translate('+(s?[0,16,4][s]*(i?1:-1):0)+' '+(s===1&&i?14:0)+') scale('+(i?-1:1)+' 1)',path('M0 -18A18 18 0 0 0 0 18Z',gold,ink,2)))))
if(g)t+=repeat(g===1?15:43,i=>group('translate('+(89+i*7)+' '+(376-i*2+Math.sin(i*.41)*11)+') rotate('+(i%2?17:135)+')',poly('0 0Q14 -21 25 -7Q21 8 0 0','#738f66','#304e36',1)))
return t+atxy([178,332,483][b],[285,270,125][b],1,poly('-55 28L-20 4Q0 -17 16 -17Q28 -40 44 -16L59 -10L43 -6Q32 25 0 16L-43 38L-35 22','#f6dfab')+poly('14 5Q-10 -43 -49 -44L-24 -7Q-5 14 14 5','#b47c4e')+circ(32,-16,3,ink))}
function motif([m,g,d,n,h]){
let base=[poly('-110 -20Q-107 -146 0 -156Q114 -138 110 -20L81 107L0 163L-81 107',iron)+poly('-94 8L0 24L94 8L75 54L0 79L-75 54',ink),
group('rotate(33)',poly('-18 38L-37 -104L0 -203L37 -104L18 38L89 73L23 75L11 177H-11L-23 75L-89 73',iron,brass,4)),
path('M-203 171V-69L0 -191L203 -69V171H132V-14Q0 -196 -132 -14V171Z','#4e5855',brass,5)+repeat(4,i=>strut(-198,41*i,-134,41*i,ink,4)+strut(134,41*i,198,41*i,ink,4)),
poly('-132 -127L0 -167L132 -127L106 83L0 176L-106 83','#743e33',gold,6),
poly('-224 -130L-78 -167L64 -113L223 -151L211 112L62 169L-59 108L-229 147','#a4956d')+line('M-195 5L-126 44L-57 21L0 60L55 -27L118 -37L178 -92','#413d33',6),
circ(0,0,203,'url(#fire)')+repeat(16,i=>group('rotate('+i*22.5+')',poly('-7 122L0 198L7 122','#8dc9bd','none'))),
poly('-222 -63H222V63H-222','#142327',brass,4)+repeat(6,i=>gem(-180+i*72,0,17,iron))+circ(0,0,85,ink,brass,4)
][m],size=[66,39,104,82,62,97,55][m]
return atxy(300,227,1,base+repeat(n?3:1,i=>atxy(n===2?(i-1)*size*.98:0,[ -57,34,-32,-17,0,0,0][m]+(n===2?(1-i)*26:0),n===2?.63:1-i*.25,ring(0,0,size,g,d,h,m===4?'#5d2b20':'#ffdf89'))))}
function city(f,craft,lights,seal,project){
const [a,b,c]=capColors(f),join=craft?craft===1:f!==1;
let t=circ(410,111,65,['#afccce','#ef9464','#c2c794'][f])+repeat(13,i=>poly((i*56-68)+' 367l55 -'+(67+i*49%171)+'l61 '+(67+i*49%171),a,ink,1));
for(let x of [103,300,497]){
let center=x===300;
t+=group('translate('+x+' 339) scale('+(center?1:.63)+')',poly('-110 0V-187L0 -221L110 -187V0',b)+
[poly('-124 -175Q-78 -295 0 -306Q78 -295 124 -175',a,brass,4)+ring(0,-249,67,1,0,0,c),
poly('-140 -172L-119 -318L-60 -255L0 -311L60 -255L119 -318L140 -172',a,ink,6),
poly('-170 -171L-23 -284L155 -217L114 -170',a,brass,5)+line('M-148 -179L-22 -264L110 -223',brass,4)][f]+
poly('-65 0V-122Q0 -216 65 -122V0',ink)+line('M-112 0V-170H112V0',a,16)+
(join?repeat(5,i=>line('M-116 '+(-25-31*i)+'l45 -6 M71 '+(-25-31*i)+'l45 -6','#39332a',5)+line('M-116 '+(-20-31*i)+'l45 -6 M71 '+(-20-31*i)+'l45 -6',brass,2)):'')+
emblem(seal,0,-205,1.37,c)+((lights||center)?flame(0,-102,lights?1:1.95,c):''))
}
t+=poly('0 336H600V454H0',['#1f3943','#572e22','#2f5553'][f],'none')+repeat(16,i=>strut(i*83%522,351+i*6,i*83%522+64,353+i*6,b,1.4))+poly('238 332H362L465 454H135','#242526',b,3)+repeat(5,i=>strut(235-i*18,343+i*22,365+i*18,343+i*22,b,2))
if(!project)t+=atxy(124,336,1,poly('-48 -52L0 -79L48 -52L41 39L0 76L-41 39',a,brass,5)+emblem(seal,0,-4,1.1,c)+(join?repeat(4,i=>strut(-41,-34+i*20,-25,-40+i*20,c,3)):''))
else t+=emblem(direction[0],300,389,1.1,c)
return t}
function advanced(a,o){
let [p,q,r,t,u]=a,sky=path('M0 0H600V454H0Z','url(#air)')+circ(300,218,190,'none','#90a596',.8)+circ(300,218,181,'none','#738b81',.5)+path('M68 425Q295 390 532 425Q297 446 68 425','#122120')
let fg=L===10?shoulder(a):L===11?blade(a):L===13?cage(a):L===14?motif(a):L===16?city(p,q,r,t?t-1:p,false):L===18&&q===3?city(p,0,p===2,direction[0],true):L===18&&q===1?group('translate(300 238) rotate(25)',relic(p,t)+emblem(direction[0],0,4,.7,capColors(p)[2])):figure(L,a)
if(L===9&&u&&!o.sil)fg+=path('M0 0H600V454H0Z',u===1?'#143f9470':'#f8872645')
let id='g'+(++uid)+'_';
return wrap(sky+(o.sil?'<g style="filter:brightness(0)">'+fg+'</g>':fg)).replace(/(id="|url\(#)(air|g|steel|fire)/g,'$1'+id+'$2')}
const hasWall=[11,14,15,17].includes(L)
function grid(){
if(!hasWall||!flags.wall)return;
$('#wall').innerHTML=choices[0].slice(1).map((x,i)=>'<button data-version="'+i+'">'+scene([i,...v.slice(1)])+x+'</button>').join('')}
function portfolio(){
let out='';
for(let f=0;f<3;f++){
let cards=[...jobs.map((x,i)=>[x,[f,0,i,0]]),...[0,1].map(i=>[weapons[f*2+i],[f,1,0,i]]),[bosses[f],[f,2,0,0]],[places[f],[f,3,0,0]]];
out+='<h3>'+atlasNames[f]+'　·　'+['保存亡者姓名','熔断沉城旧枷','搭桥接引归人'][f]+'</h3><div class="cards">'+cards.map(([name,a],i)=>'<figure>'+scene(a)+'<figcaption>'+['守闸人 · 阔盾挡潮','引魂人 · 提灯寻路','断锁人 · 短摆破障','探潮者 · 弯弓测距','遗物 · '+name,'遗物 · '+name,'首领 · '+name,'场景 · '+name][i]+'</figcaption></figure>').join('')+'</div>'
}return out}
function guidelines(){return '<h2>《退潮之后》 · 美术风格指南</h2><p>每逢退潮，沉城浮出一夜。三地的人要在涨潮前挽回失落的名字、解除旧誓、搭桥归乡。</p><p>共同主题为'+['记忆，断环保留失落的位置','解脱，向上的尖角切开枷锁','归乡，两行潮纹指向渡口'][direction[0]]+'。'+['三地各用本地灯色','金光标出三地的仪式器物','冰蓝作为共同的灵魂信号'][direction[1]]+'。衣甲纹样'+['只留主印','在边缘成组重复','按两排铺开'][direction[2]]+'。</p><p>夜灯院用深蓝拱顶和圆弧盔，铸誓炉用赤褐整铸尖顶，苇桥盟以青绿斜檐配绳扎分片。职业优先保留盾、灯、重刃、弓的辨识空间。禁止让装饰遮住用途，首领可打破常规比例。</p>'}
const atlasStyle='.cards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}figure{margin:0;break-inside:avoid}figcaption{font-size:13px;text-align:center;padding:5px}h3{break-after:avoid}select{font:inherit;background:#fffaf0;border:1px solid #bfaf99;color:#21332c;padding:4px}#atlas label{display:inline-block;margin:4px 10px 4px 0} @media(max-width:780px){.cards{grid-template-columns:1fr 1fr}}';
function project(){
if(L!==18)return
let area=document.createElement('details');area.id='atlas';$('footer').before(area)
area.innerHTML='<style>'+atlasStyle+'</style><summary>项目图册 · 修改全局方向与导出结业册</summary>'+[['母题','记忆','解脱','归乡'],['光色','各地','金色','冰蓝'],['饰纹','单枚','成组','满铺']].map(([name,...items],i)=>'<label>'+name+' <select data-dir="'+i+'">'+items.map((x,k)=>'<option '+(direction[i]===k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>').join('')+'<button id="publish" class="primary">导出完整结业册 ↓</button><div id="pages"></div>'
function paint(){$('#pages').innerHTML=guidelines()+portfolio()}
area.onchange=e=>{direction[+e.target.dataset.dir]=e.target.selectedIndex;render();paint()}
area.ontoggle=()=>{if(area.open)paint()}
$('#publish').onclick=()=>{
const doc='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>退潮之后 · 毕业设计</title><style>body{margin:auto;padding:4%;max-width:1100px;background:#f6f1e7;color:#22352d;font:16px/1.7 sans-serif}svg{width:100%}p{white-space:pre-wrap;overflow-wrap:anywhere}'+atlasStyle+'</style>'+guidelines()+portfolio()+'<h2>我的美术决定</h2>'+chapters.map((c,i)=>'<h3>'+c[0]+'</h3>'+c[5]+'<p>'+esc(notes[i]||'待补充')+'</p>').join('')+'</html>'
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([doc],{type:'text/html;charset=utf-8'}));a.download='退潮之后-毕业设计.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
}
