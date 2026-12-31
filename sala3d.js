// 3D prikaz sale za rezervacije (WebGL 2, bez biblioteka). Površine zidova su isječci fotografija puba, u folderu sala3d/.
// Raspored (LAYOUTS) dolazi iz stranice, ovdje je samo ono čega na mapi nema: stolice, kifle, šank, boje.
//   const sala = napraviSalu({ onTap: id => ... });
//   mjesto.append(sala.el);
//   sala.update(raspored, { '7': { color:'#2f8a63', name:'Marko', active:false } });
const CSS=`
.sala3d{position:relative;height:min(68vh,460px);overflow:hidden;border-radius:7px;font-family:-apple-system,sans-serif;color:#ece5d8;user-select:none;-webkit-user-select:none}
.sala3d canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}
.sala3d canvas:focus-visible{outline:2px solid #c9a15a;outline-offset:-2px}
.sala3d-l{position:absolute;inset:0 0 52px;pointer-events:none}
.sala3d-l span{position:absolute;left:0;top:0;font-size:14px;font-weight:700;line-height:1.05;color:#fff;text-align:center;text-shadow:0 0 4px #000,0 1px 3px #000;white-space:nowrap}
.sala3d-l small{display:block;font-size:11px;font-weight:600;max-width:58px;overflow:hidden;text-overflow:ellipsis}
.sala3d-l small:empty{display:none}
.sala3d-l .z{font-weight:500;font-size:12px;color:#d8cdb6}
.sala3d-l .on{background:#fff;color:#1b1611;text-shadow:none;border-radius:6px;padding:2px 6px}
.sala3d-v{position:absolute;left:4px;right:4px;bottom:4px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.sala3d-v button{min-height:44px;padding:4px 2px;border:1px solid rgba(212,175,110,.3);border-radius:7px;background:#1b1712;color:#ece5d8;font:600 13px/1.15 -apple-system,sans-serif;cursor:pointer}
.sala3d-v button[aria-pressed=true]{border-color:#c9a15a;color:#e6c17a}
.hod{position:absolute;left:12px;bottom:78px;width:104px;height:104px;border-radius:50%;background:rgba(15,13,11,.5);border:1.5px solid rgba(230,193,122,.65);touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}
.hod[hidden]{display:none}.hod i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:#e6c17a;box-shadow:0 2px 8px rgba(0,0,0,.5);pointer-events:none}
.hod b{position:absolute;left:0;right:0;bottom:-19px;text-align:center;font:600 13px/1 -apple-system,sans-serif;color:#f3ead6;text-shadow:0 0 4px #000;pointer-events:none}
.sala3d canvas,.sala3d-l{height:calc(100% - 52px)}`;
const slikaUrl=n=>new URL('./sala3d/'+n+'.jpg',import.meta.url).href;
// logo.png je crn; za zid iza šanka se boji u zlatno
async function zlatniLogo(){const im=new Image();im.src=new URL('./logo.png',import.meta.url);await im.decode();const c=document.createElement('canvas');c.width=640;c.height=153;const x=c.getContext('2d');x.drawImage(im,64,248,953,228,0,0,640,153);const d=x.getImageData(0,0,640,153),p=d.data;
 for(let i=0;i<p.length;i+=4){p[i+3]=p[i+3]*(255-p[i])/255;p[i]=233;p[i+1]=190;p[i+2]=96}x.putImageData(d,0,0);return c}

export function napraviSalu({onTap}){
if(!document.getElementById('sala3d-css')){const s=document.createElement('style');s.id='sala3d-css';s.textContent=CSS;document.head.append(s)}
const el=document.createElement('div');el.className='sala3d';
el.innerHTML=`<canvas tabindex="0" role="img" aria-label="3D prikaz sale sa stolovima. Strelice okreću pogled."></canvas><div class="sala3d-l" aria-hidden="true"></div><div class="sala3d-v">${[['ugao','Iz ugla'],['gore','Odozgo'],['ulaz','Od ulaza'],['sank','Ka šanku']].map(([v,t])=>`<button type="button" data-v="${v}">${t}</button>`).join('')}</div>`;
const cv=el.querySelector('canvas'),labels=el.querySelector('.sala3d-l'),gl=cv.getContext('webgl2',{antialias:true});
if(!gl)throw Error('WebGL 2 nije dostupan');
let raspored=null,stanje={},view='ugao',raf=0,potpis='';
const mark=()=>{if(!raf)raf=requestAnimationFrame(frame)};
const L=()=>raspored,tables=()=>L().tables.filter(t=>t.id!=='Šank');
const WALL=125;
// ---- vektori i matrice
const sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)}, mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
const look=(e,t,u=[0,1,0])=>{const z=norm(sub(e,t)),x=norm(cross(u,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const persp=(f,a,n,r)=>{const s=1/Math.tan(f/2);return new Float32Array([s/a,0,0,0,0,s,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(s,n,f)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]);

// ---- tlocrt
const inPoly=(x,y,p)=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const segDist=(x,y,[a,b],[c,d])=>{const t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));return Math.hypot(x-a-t*(c-a),y-b-t*(d-b))};
const edgeDist=(x,y,p)=>Math.min(...p.map((q,i)=>segDist(x,y,q,p[(i+1)%p.length])));
const zpoly=z=>z.poly||[[z.x,z.y],[z.x+z.w,z.y],[z.x+z.w,z.y+z.h],[z.x,z.y+z.h]];
const tblDist=(x,y,t)=>{if(t.shape==='round')return Math.hypot(x-t.x,y-t.y)-t.w/2;const a=-t.rot*Math.PI/180,dx=x-t.x,dy=y-t.y,u=Math.abs(dx*Math.cos(a)-dy*Math.sin(a))-t.w/2,v=Math.abs(dx*Math.sin(a)+dy*Math.cos(a))-t.h/2;return Math.max(u,v)};
// Kifle: tapacirane klupe uza zid; a-b je raspon duž zida, dub = dubina, st = strana stola na kojoj ostaje stolica
const KIFLE=[{zid:'desni',a:86.5,b:370,dub:23.5,uz:['5','6','7','8','9'],st:2,dvije:['5','6','8']},{zid:'gornji',a:161,b:276.5,dub:21,uz:['3','4'],st:1,dvije:['3','4']}];
const naKifli=(x,y,m)=>KIFLE.some(k=>k.zid==='desni'?x>373.5-k.dub-m&&y>k.a-m&&y<k.b+m:y<8.5+k.dub+m&&x>k.a-m&&x<k.b+m);
// Stolica ide sa svake strane stola na kojoj stvarno ima mjesta
// Stolovi 10 i 11 nemaju stolicu sa gornje strane (te stolice su kod 3 i 4), a 12 sa strane šanka
// Okrugli stolovi sa po dvije stolice jedna uz drugu; strane: 0 desno, 1 dolje, 2 lijevo, 3 gore
const PAROVI={'1':[1,3],'2':[1,3],'13':[0,2]};
// Stolica sa strane ulaza kod stola 19 stoji i pored toga što je tik uz zonu ulaza
const UZ_ULAZ={'19':1};
// Raspored za muziku: po sredini (21-24) jedna stolica okrenuta ka muzici, uz prozore i uz zid po dvije; kod 14, 15, 17 i 18 gledaju jedna u drugu
const MUZIKA={'21':[1],'22':[1],'23':[1],'24':[1],'14':[1,3],'15':[1,3],'17':[1,3],'18':[1,3],'19':[0,1,3],'20':[1,2]};
const BEZ={'10':[3],'11':[3],'12':[1]};
function chairs(){const out=[],muz=L().zones.some(z=>z.accent);for(const t of tables()){const k=KIFLE.find(k=>k.uz.includes(t.id));for(const s of muz&&MUZIKA[t.id]?MUZIKA[t.id]:PAROVI[t.id]?PAROVI[t.id]:k?[k.st]:[0,1,2,3].filter(s=>!BEZ[t.id]?.includes(s)))for(const o of PAROVI[t.id]||k?.dvije.includes(t.id)?[-9,9]:[0]){
 const a=(t.rot+s*90)*Math.PI/180, d=(s%2?t.h:t.w)/2+(PAROVI[t.id]?2:5), x=t.x+Math.cos(a)*d-Math.sin(a)*o, y=t.y+Math.sin(a)*d+Math.cos(a)*o;
 if(!inPoly(x,y,L().outline)||edgeDist(x,y,L().outline)<8)continue;
 if(L().zones.some(z=>{if(z.label==='Ulaz'&&UZ_ULAZ[t.id]===s)return false;const p=zpoly(z);return inPoly(x,y,p)||edgeDist(x,y,p)<8}))continue;
 if(L().tables.some(q=>q!==t&&tblDist(x,y,q)<7)||out.some(o=>Math.hypot(o.x-x,o.y-y)<15))continue;
 out.push({x,y,a,h:visok(t)})}}{const[a,b]=krajevi();for(const k of[.36,.66,.9]){const x=a+(b-a)*k,y=linija(x)-10;if(!L().tables.some(q=>q.id!=='Šank'&&tblDist(x,y,q)<7)&&!out.some(o=>Math.hypot(o.x-x,o.y-y)<15))out.push({x,y,a:-Math.PI/2,h:1})}}return out}
// ---- geometrija: pozicija, normala, boja, materijal
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let V=[];
const quad=(a,b,c,d,n,col,m)=>{for(const p of[a,b,c,a,c,d])V.push(...p,...n,...col,m)};
function box(x,z,w,d,y0,y1,color,rot=0,m=0){const c=Math.cos(rot),s=Math.sin(rot),col=hex(color),P=(u,y,v)=>[x+u*c-v*s,y,z+u*s+v*c],N=(u,v)=>[u*c-v*s,0,u*s+v*c];w/=2;d/=2;
 quad(P(-w,y1,-d),P(-w,y1,d),P(w,y1,d),P(w,y1,-d),[0,1,0],col,m);quad(P(-w,y0,-d),P(w,y0,-d),P(w,y0,d),P(-w,y0,d),[0,-1,0],col,m);
 quad(P(-w,y0,d),P(w,y0,d),P(w,y1,d),P(-w,y1,d),N(0,1),col,m);quad(P(w,y0,-d),P(-w,y0,-d),P(-w,y1,-d),P(w,y1,-d),N(0,-1),col,m);
 quad(P(w,y0,d),P(w,y0,-d),P(w,y1,-d),P(w,y1,d),N(1,0),col,m);quad(P(-w,y0,-d),P(-w,y0,d),P(-w,y1,d),P(-w,y1,-d),N(-1,0),col,m)}
function cyl(x,z,r,y0,y1,color,m=0,r1=r,n=24){const col=hex(color);for(let i=0;i<n;i++){const a=i/n*2*Math.PI,b=(i+1)/n*2*Math.PI,A=[Math.cos(a),Math.sin(a)],B=[Math.cos(b),Math.sin(b)];
 const p=(q,R,y)=>[x+q[0]*R,y,z+q[1]*R];
 for(const [q,R,y] of[[B,r,y0],[A,r,y0],[A,r1,y1],[B,r,y0],[A,r1,y1],[B,r1,y1]])V.push(...p(q,R,y),q[0],0,q[1],...col,m);
 for(const q of[[x,y1,z],p(B,r1,y1),p(A,r1,y1)])V.push(...q,0,1,0,...col,m)}}
// Boje sa slike puba (31.12.2026)
const WOOD='#7c4529',FRAME='#693922',DARK='#2b1917',GREEN='#6c7a6b',GOLD='#d6a848',BAKAR='#b8693c',LED='#8fe03a',TIRKIZ='#1fd88c',ZUTA='#ffc53a',KOZA='#1f5a49',OKER='#a8732c';
// Visoki su svi četvrtasti i okrugli 10 i 11; ostali okrugli su niski, sa naslonima za ruke. Podijum ispod TV-a drži stolove 1 i 2 (ili binu).
const PODIJUM={x0:6,x1:148,y0:8,y1:80,h:8};
const visok=t=>t.shape!=='round'||t.id==='10'||t.id==='11';
const topOf=t=>visok(t)?46:32, liftAt=(x,y)=>x<PODIJUM.x1&&y<PODIJUM.y1?PODIJUM.h:0;
const lifted=(d,f)=>{const i=V.length;f();if(d)for(let k=i+1;k<V.length;k+=10)V[k]+=d};
function furniture(){
 for(const t of tables())lifted(liftAt(t.x,t.y),()=>{const on=stanje[t.id]?.color,col=on||WOOD,m=on?0:2,r=t.rot*Math.PI/180,T=topOf(t);
  if(t.shape==='round'){cyl(t.x,t.y,t.w/2,T-2.5,T,col,m,t.w/2,36);if(T>40){box(t.x,t.y,7,7,2,T-2.5,FRAME,0,2);box(t.x,t.y,17,17,0,2,FRAME);prsten([t.x,12,t.y],9,'y',1.2,'#55585a')}else{cyl(t.x,t.y,2.6,1.5,8,FRAME,2,4,16);cyl(t.x,t.y,4,8,16,FRAME,2,2.4,16);cyl(t.x,t.y,2.4,16,T-2.5,FRAME,2,3.6,16);cyl(t.x,t.y,t.w*.3,0,1.5,FRAME)}}
  else{box(t.x,t.y,t.w,t.h,T-3,T,col,r,m);const k=T>40?10:7;box(t.x,t.y,k,k,2,T-3,FRAME,r,2);box(t.x,t.y,k+9,k+9,0,2,FRAME,r);
   if(T>40)for(let i=0;i<4;i++){const a=r+i*Math.PI/2;box(t.x+Math.cos(a)*10,t.y+Math.sin(a)*10,.9,20,11,12,'#55585a',a)}}});
 for(const c of chairs())lifted(liftAt(c.x,c.y),()=>{const C=Math.cos(c.a),S=Math.sin(c.a),q=(u,v)=>[c.x+u*C-v*S,c.y+u*S+v*C],h=c.h?32:19,z=h+(c.h?23:21);
  box(c.x,c.y,14,14,h-2,h,FRAME,c.a);box(...q(-.4,0),13,13,h,h+2.6,GREEN,c.a);box(...q(-.4,0),11.6,11.6,h+2.6,h+3.3,GREEN,c.a);
  for(const u of[-6,6])for(const v of[-6,6])box(...q(u,v),1.8,1.8,0,h-2,FRAME,c.a);
  for(const v of[-6,6])box(...q(6.6,v),1.8,1.8,h,z,FRAME,c.a);
  for(const [a,b] of[[z-5,z],[z-10.5,z-7.5],[z-15.5,z-12.5]])box(...q(6.6,0),1.3,11,a,b,FRAME,c.a,2);
  if(!c.h)for(const v of[-6.6,6.6]){box(...q(0,v),13,1.6,h+9,h+10.4,FRAME,c.a);box(...q(-5.6,v),1.5,1.5,h,h+9,FRAME,c.a)}
  if(c.h){for(const u of[-6,6])box(...q(u,0),1.1,12,10,11.6,FRAME,c.a);for(const v of[-6,6])box(...q(0,v),12,1.1,13,14.6,FRAME,c.a)}})
}
function podijum(){const p=PODIJUM,w=p.x1-p.x0,d=p.y1-p.y0,cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2;box(cx,cy,w,d,0,p.h,'#6e5142',0,1);
 box(cx,p.y1+.5,w,1,1,2.2,LED,0,4);box(p.x1+.5,cy,1,d,1,2.2,LED,0,4);
 // stub i polica sa flašama desno od TV-a
 box(140,12,7,10,p.h,WALL-14,DARK);for(const y of[52,68,84])box(151,13,14,9,y,y+1.4,WOOD,0,2);box(151,9,14,1,48,100,'#3a2418');
 const cs=['#c99a35','#2f7d4f','#a8622a','#d9c9a0'];for(const y of[53.4,69.4,85.4])for(let i=0;i<4;i++){const x=146+i*3.4;cyl(x,13,1.2,y,y+6,cs[(i+y|0)%4],3,1.2,8);cyl(x,13,.5,y+6,y+9,cs[(i+y|0)%4],3,.5,6)}
 // TV
 box(77.4,9.8,51,2,79,111.5,'#0c0d0f');box(318,85,49,2,82.5,109,'#0c0d0f')}
const disc=(x,z,R,y,color,m=0)=>{const col=hex(color),n=28;for(let i=0;i<n;i++){const a=i/n*2*Math.PI,b=(i+1)/n*2*Math.PI;for(const q of[[x,y,z],[x+Math.cos(a)*R,y,z+Math.sin(a)*R],[x+Math.cos(b)*R,y,z+Math.sin(b)*R]])V.push(...q,0,-1,0,...col,m)}};
const LAMPE=[[72,188],[72,280],[331,138],[331,222],[331,306],[204,56],[258,56]];
// Valjak u bilo kom pravcu, i prsten od trake (lampe-kugle)
function cijev(A,B,R,color,m=0,n=12){const d=norm(sub(B,A)),u=norm(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),col=hex(color);for(let i=0;i<n;i++){const f=k=>{const a=k/n*2*Math.PI;return u.map((q,j)=>q*Math.cos(a)+v[j]*Math.sin(a))},a=f(i),b=f(i+1),P=(O,k)=>O.map((q,j)=>q+k[j]*R);
 for(const[O,k]of[[A,a],[B,a],[B,b],[A,a],[B,b],[A,b]])V.push(...P(O,k),...k,...col,m)}}
function prsten(c,R,ax,w,color,m=0){const n=28,col=hex(color),u=ax==='y'?[1,0,0]:[Math.cos(ax),0,Math.sin(ax)],v=ax==='y'?[0,0,1]:[0,1,0],t=cross(u,v);for(let i=0;i<n;i++){const f=k=>{const a=k/n*2*Math.PI;return u.map((q,j)=>q*Math.cos(a)+v[j]*Math.sin(a))},a=f(i),b=f(i+1),P=(k,s)=>c.map((q,j)=>q+k[j]*R+t[j]*s*w/2);
 for(const[k,s]of[[a,-1],[a,1],[b,1],[a,-1],[b,1],[b,-1]])V.push(...P(k,s),...k,...col,m)}}
const sijalica=(x,y,z,k=1)=>{cyl(x,z,1*k,y,y+1*k,'#ffd9a0',4,2*k,12);cyl(x,z,2*k,y+1*k,y+2.6*k,'#ffd9a0',4,2*k,12);cyl(x,z,2*k,y+2.6*k,y+5*k,'#ffd9a0',4,1*k,12)};
// Kasete na plafonu: zastave uokvirene LED trakom
const KASETE=[[16,18,144,128,LED],[16,150,144,318,LED],[168,18,268,122,TIRKIZ],[286,96,364,226,TIRKIZ],[286,238,364,362,TIRKIZ]];
function gore(){flat(L().outline,WALL,DARK,-1);box(168,391,300,130,WALL-1,WALL,OKER);
 for(const [x,z,a,b] of[[168,327,286,1.4],[312,350,1.4,44]])box(x,z,a,b,WALL-3,WALL-1.2,TIRKIZ,0,4);
 for(const [x0,z0,x1,z1,led] of KASETE){const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;for(const [x,z,a,b] of[[cx,z0,w+8,5],[cx,z1,w+8,5],[x0,cz,5,d],[x1,cz,5,d]])box(x,z,a,b,WALL-5,WALL,DARK);
  for(const [x,z,a,b] of[[cx,z0+3,w-5,1],[cx,z1-3,w-5,1],[x0+3,cz,1,d-5],[x1-3,cz,1,d-5]])box(x,z,a,b,WALL-3,WALL-1.4,led,0,4)}
 box(80,139,148,7,WALL-17,WALL,DARK);box(80,323,148,7,WALL-13,WALL,DARK);box(325,232,96,7,WALL-13,WALL,DARK);
 for(const [x,z] of LAMPE.filter(l=>l[0]<100)){cyl(x,z,.4,100,WALL,'#1c1412',0,.4,6);cyl(x,z,17,90,95,'#4a4644',0,7,32);cyl(x,z,7,95,99,'#4a4644',0,1.5,24);disc(x,z,17,90,BAKAR,5);cyl(x,z,6,85.5,90,'#2c2a2a',0,7.5,24);disc(x,z,6,85.5,BAKAR,5);sijalica(x,81.6,z)}
 for(const [x,z] of LAMPE.filter(l=>l[0]>100&&l[0]<300)){cyl(x,z,.4,99,WALL,'#1c1412',0,.4,6);cyl(x,z,11,86,92,'#33463c',2,8.6,28);cyl(x,z,8.6,92,96,'#33463c',2,3,28);cyl(x,z,3,96,99,'#2a2f2b',2,1.6,16);disc(x,z,10.8,86,'#ffd9a0',5);sijalica(x,83,z)}
 for(const [x,z] of LAMPE.filter(l=>l[0]>300)){cyl(x,z,.4,100,WALL,'#1c1412',0,.4,6);for(let i=0;i<4;i++)prsten([x,91,z],10,i*Math.PI/4,2,i&1?'#8f5330':'#3a2a22');prsten([x,91,z],10.3,'y',2.2,'#4a382c');sijalica(x,87,z,1.3)}
 for(const [x,z,dx] of[[154,140,-1],[154,320,-1],[8,139,1],[8,333,1],[277,170,1],[277,250,1],[350,176,-1],[350,288,-1]]){box(x+dx*4,z,9,1,88,89,'#1c1412');cyl(x+dx*8,z,5.5,80,85,BAKAR,0,1.6,20);disc(x+dx*8,z,5.5,80,BAKAR,5);sijalica(x+dx*8,75,z)}
 // zid iza stolova 10 i 11: stubovi, okvir murala i stanični sat
 box(160,134.6,13,4,0,WALL,DARK,0,2);box(271,134.6,12,4,0,WALL,DARK,0,2);box(215,134.8,98,3,45,48.4,DARK,0,2);
 cijev([161,112,134],[161,112,122],.6,'#17181b',0,8);cijev([161,112,123.5],[161,105,123.5],.6,'#17181b',0,8);cijev([161,97,121],[161,97,126],8,'#17181b',2,28);cijev([161,97,120.6],[161,97,126.4],6.9,'#efe9da',0,28);
 nadstresnica();izaSanka()}
// Šank: S-linija ispupčena prema ulazu (zapad), uvučena prema stolovima uz kiflu (istok)
const glatko=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const krajevi=()=>{const s=L().tables.find(t=>t.id==='Šank');return[s.x-s.w/2,s.x+s.w/2]};
const linija=x=>{const[a,b]=krajevi(),k=(x-a)/(b-a),u=Math.max(0,1-(x-a)/14);return 368+25*glatko((k-.3)/.36)+u*u*7};
const dubina=x=>{const[a,b]=krajevi();return 30-12*glatko(((x-a)/(b-a)-.22)/.3)};
// Tijelo koje prati liniju šanka: f i g su odmaci prednje i zadnje strane
function poLiniji(f,g,y0,y1,color,m=0,e=0){const[a,b]=krajevi(),n=40,col=hex(color),X=i=>a-e+(b-a+2*e)*i/n,F=x=>linija(x)+f,G=x=>linija(x)+(typeof g==='function'?g(x):g);
 for(let i=0;i<n;i++){const x=X(i),q=X(i+1),d=norm([F(q)-F(x),0,-(q-x)]);
  quad([x,y1,F(x)],[x,y1,G(x)],[q,y1,G(q)],[q,y1,F(q)],[0,1,0],col,m);quad([x,y0,F(x)],[q,y0,F(q)],[q,y0,G(q)],[x,y0,G(x)],[0,-1,0],col,m);
  quad([x,y0,F(x)],[x,y1,F(x)],[q,y1,F(q)],[q,y0,F(q)],d,col,m);quad([x,y0,G(x)],[q,y0,G(q)],[q,y1,G(q)],[x,y1,G(x)],d.map(v=>-v),col,m)}
 for(const[x,n1]of[[X(0),-1],[X(n),1]])quad([x,y0,F(x)],[x,y1,F(x)],[x,y1,G(x)],[x,y0,G(x)],[n1,0,0],col,m)}
// Tokareni stub
function stub(x,z){box(x,z,8,8,48,54,DARK);let y=54;for(const[h,p,q]of[[2,4,4.6],[2,4.6,3.2],[1.4,3.2,4.3],[1.4,4.3,3],[7,3.4,4.8],[6,4.8,3.4],[1.4,3.4,4.4],[1.4,4.4,3.2],[1.4,3.2,4.4],[1.4,4.4,3.2],[1.4,3.2,4.2],[2,4.2,3.4]]){cyl(x,z,p,y,y+h,DARK,2,q,18);y+=h}box(x,z,7.5,7.5,y,90,DARK)}
// Visoki dijelovi južnog zida: samo iznutra, da iz ugla ne zaklone šank
function izaSanka(){
 box(15,459,18,2,44,WALL-13,'#1d1110');box(15,458,18,2,43,45.5,DARK);
 box(206,458.4,192,2,44,WALL-13,'#2a1916');
 for(const y of[58,72,86])box(126,454.5,38,7,y,y+1.2,'#1d100f');for(const x of[107,145])box(x,454.5,1.6,8,44,98,'#1d100f');box(126,454.5,40,8,98,99.6,'#1d100f');
 for(const y of[59.2,73.2,87.2])for(let i=0;i<9;i++)cyl(110+i*4,454,1.3,y,y+6,'#a9b8b4',3,1.5,8);
 box(126,449.6,34,1.6,62,83,'#0c0d0f');
 box(54,458.6,60,1.6,44,WALL-13,'#1c2b1f');box(62,457.4,36,1,50,82,'#e4dfd2');}
function nadstresnica(){const[a,b]=krajevi();poLiniji(-3,22,89,92,'#1d1110',0,3);poLiniji(-1,18,92,117,'#241614',0,1);poLiniji(-3,1,114,117,'#2f1c18',0,2);poLiniji(-1.6,-.4,117,118.6,ZUTA,4,1);
 // krigle na kukama
 for(let i=0;i<22;i++){const x=a+30+i*(b-a-52)/21,z=linija(x)+7+(i%2)*6;cyl(x,z,2.3,80.5,86.5,'#6f7d74',2,2.5,10);prsten([x+2.6,83.4,z],1.9,0,.7,'#7f8d84');cijev([x,86.5,z],[x,89,z],.4,'#2a2626',0,6)}}
// Prozori sa daskom na zapadnom zidu, stubovi i okviri slika
const PROZORI=[[14,55],[57,99],[148,236],[240,326],[341,394]];
// Ulaz: staklena vrata u ćošku i fiksno staklo do njih
const VRATA=[[398,425],[428,456],[103,131]]; // treće: staklo do poda kod stola 13
function okolo(){for(const[a,b]of[[148,326],[341,394]])box(11,(a+b)/2,9,b-a,39,42,DARK,0,2);
 for(const z of[139,334])box(9,z,7,12,0,WALL,DARK,2*0,2);for(const[a,b]of PROZORI){for(const z of[a,(a+b)/2,b])box(7.6,z,3,2.4,42,WALL-13,'#1a0f0e');for(const y of[42,86,WALL-14])box(7.6,(a+b)/2,3,b-a,y,y+2.4,'#1a0f0e')}
 for(const[a,b]of VRATA){for(const z of[a,b])box(8,z,4,3,0,WALL-13,'#1a0f0e');for(const y of[0,87,WALL-14])box(8,(a+b)/2,4,b-a,y,y+4,'#1a0f0e')}
 // zidić ispod prozora kod stola 1, sa policom na tokarenim nogama
 box(11,57,10,86,0,49,'#1a1110',0,6);box(11.5,57,11,88,49,51,DARK,0,2);box(11.5,50,10,70,57,59,DARK,0,2);for(const z of[24,76]){cyl(11.5,z,2,51,54,DARK,2,2.6,14);cyl(11.5,z,2.6,54,57,DARK,2,1.8,14)}
 box(12,34,4,6,59,68,'#a8522a',0,3);cyl(12,34,1,68,73,'#1c1412');for(const z of[60,64])cyl(12,z,1.5,59,67,'#1c2a20',3,.7,10);
 // zvučnici
 for(const[x,z]of[[26,15],[268,20]]){box(x,z,14,12,84,111,'#15161a');}
 cijev([12,34,431.5],[12,66,431.5],.8,'#b8bcc0',2,10);for(const y of[37,63])cijev([9,y,431.5],[12,y,431.5],.5,'#b8bcc0',2,8);
 // čiviluk
 const cx=17,cz=411;cijev([cx,2,cz],[cx,80,cz],.7,'#17181b',2,8);prsten([cx,3,cz],7,'y',1,'#17181b');prsten([cx,24,cz],4,'y',1,'#17181b');
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.5,p=(q,y)=>[cx+Math.cos(a)*q,y,cz+Math.sin(a)*q];cijev(p(0,8),p(7,3),.5,'#17181b',0,6);cijev(p(0,72),p(3,82),.5,'#17181b',0,6);cijev(p(3,82),p(6.5,88),.5,'#17181b',0,6);const[x,,z]=p(6.8,0);cyl(x,z,.8,87.4,88.4,'#17181b',2,1.4,10);cyl(x,z,1.4,88.4,90,'#17181b',2,.6,10);cijev(p(0,64),p(4,62),.4,'#17181b',0,6)}
 box(281,206,8,70,43,46,DARK,0,2)}
function bar(){const[a,b]=krajevi(),z=x=>linija(x);
 poLiniji(2,x=>dubina(x)-2,3,44,'#2c1816',2);poLiniji(0,3,8,11,'#3d221d');poLiniji(0,3,36,39,'#3d221d');poLiniji(2.6,4,.4,2.4,ZUTA,4);
 poLiniji(-2.5,x=>dubina(x),44,48,'#5e2a22',2,3);
 // uokvireni paneli i nosači na prednjoj strani
 for(let i=0;i<=5;i++){const x=a+4+i*(b-a-8)/5;box(x,z(x)+1.6,2.4,3,11,36,'#42251f')}
 // gazište
 for(let i=0;i<24;i++){const x=a+i*(b-a)/24,q=a+(i+1)*(b-a)/24;cijev([x,9,z(x)-5],[q,9,z(q)-5],.7,'#2b2b2d',0,6);if(i%6===3)cijev([x,0,z(x)-5],[x,9,z(x)-5],.6,'#2b2b2d',0,6)}
 stub(a+9,z(a+9)+11);stub(b-7,z(b-7)+8);
 // bakarna točilica sa pet slavina
 const tx=a+24,t2=a+54,tz=z(a+39)+11;for(const x of[tx,t2]){cyl(x,tz,2.6,48,57,BAKAR,2);cyl(x,tz,3.4,50,51,BAKAR,2)}cijev([tx,57,tz],[tx+4,61,tz],2.6,BAKAR,2);cijev([t2,57,tz],[t2-4,61,tz],2.6,BAKAR,2);cijev([tx+4,61,tz],[t2-4,61,tz],2.6,BAKAR,2,16);
 for(let i=0;i<5;i++){const x=tx+7+i*4;cijev([x,61,tz-2],[x,61,tz-3.4],1.7,'#ffe9b8',4,14);cijev([x,61,tz-3.3],[x,61,tz-3.5],1.2,'#fff6dc',4,14);cijev([x,63,tz],[x,70,tz],.6,GOLD,2,8)}
 // dvije barske stolice crta furniture(); iza: radni pult, police, TV, vitrine
 box(206,452,190,14,0,42,'#2a1715',0,6);box(206,451,192,16,42,44,'#1d100f');
 // hladnjak, svijetleći frižider i orman sa opremom uz istočni zid
 box(306,416,17,29,0,90,'#141312');box(306,443,17,22,0,84,'#cfc6a8');box(297.4,443,.8,8,16,60,'#9be03a',0,4);cyl(297.6,443,1.6,60,72,'#c8ef6a',4,1,10);
 box(307,387,15,24,0,82,'#1b1b1d');for(const y of[14,30,46,62])box(299.2,387,1,21,y,y+12,'#4c4f52');box(298.4,387,.6,12,48,57,'#10161c');
 // zapadno od šanka: tabla, pult sa kasom i burad
 box(56,453,58,12,40,43,'#1d100f');box(34,452,16,1.4,46,57,'#10161c');box(34,451.2,14,.4,47.4,55.6,'#3f6f9c',0,4);
 for(const x of[34,51,68]){cyl(x,450,7,0,30,'#a7abad',2,7,24);cyl(x,450,7.4,9,10.4,'#c4c8ca',2);cyl(x,450,7.4,20,21.4,'#c4c8ca',2);cyl(x,450,7.1,11,14,'#2d4f9e')}
}
// Kifla: visoko sjedište, dugmad na naslonu (slika koze) i valjak na vrhu, podijeljena tamnim stubovima
const polja=k=>{const n=k.zid==='desni'?3:1,p=k.zid==='desni'?9:0,w=(k.b-k.a-p*(n-1))/n;return Array.from({length:n},(_,i)=>[k.a+i*(w+p),k.a+i*(w+p)+w])};
function kifla(k){const D=k.dub,R=k.zid==='desni',B=(u,v,du,dv,y0,y1,c,m=0)=>R?box(373.5-v,u,dv,du,y0,y1,c,0,m):box(u,8.5+v,du,dv,y0,y1,c,0,m),P=(u,v,y)=>R?[373.5-v,y,u]:[u,y,8.5+v];
 const S=polja(k);S.forEach(([a,b],i)=>{const m=(a+b)/2,w=b-a;B(m,D/2-1,w,D-4,0,27,'#33201b');B(m,D/2+1,w,D-2,27,33,KOZA,2);B(m,3,w,6,33,60,KOZA);cijev(P(a,4.5,62.5),P(b,4.5,62.5),4.8,KOZA,2,18);B(m,1.5,w,3,67,WALL-13,'#2b1a16');
  if(i<S.length-1)B(b+4.5,6,9,12,0,WALL,DARK,2)});B(R?k.b+1:k.a-1,D/2,2,D,0,46,DARK)}
function stage(){const z=L().zones.find(z=>z.accent);if(!z)return;lifted(PODIJUM.h,()=>{const cx=z.x+z.w/2,cy=z.y+z.h/2;
 box(cx,cy,z.w,z.h,0,7,'#3a2220');box(cx,z.y+z.h,z.w,1,5.5,7.2,GOLD);
 for(const x of[z.x+10,z.x+z.w-10]){box(x,cy-8,15,14,7,48,'#191919');for(const [y,r] of[[20,5.2],[36,3.6]]){box(x,cy-.8,r*2,.8,y-r,y+r,'#4b4b4b')}}
 box(cx,cy-9,34,13,7,30,DARK);box(cx,cy-9,36,15,30,32,WOOD,0,2);box(cx,cy-9,24,9,32,34.5,'#30343a');for(const i of[-7,7])cyl(cx+i,cy-9,3.6,34.5,35.2,GOLD,0,3.6,20);
 cyl(cx,cy+12,5,7,8,DARK);cyl(cx,cy+12,.7,8,60,'#8b8b8b',0,.7,8);cyl(cx,cy+12,1.6,60,66,'#222222',0,2.2,12)})}
function prism(poly,y0,y1,color,cap,m=0){const col=hex(color);poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],n=norm([q[1]-p[1],0,p[0]-q[0]]),s=inPoly((p[0]+q[0])/2+n[0],(p[1]+q[1])/2+n[2],poly)?-1:1;
  quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],n.map(v=>v*s),col,m)});
 if(cap)flat(poly,y1,cap)}
// L-oblik: razreži po vodoravnim trakama
function flat(poly,y,color,n=1,m=0){const ys=[...new Set(poly.map(p=>p[1]))].sort((a,b)=>a-b),col=hex(color);for(let i=0;i+1<ys.length;i++){const mid=(ys[i]+ys[i+1])/2,xs=[];poly.forEach((p,k)=>{const q=poly[(k+1)%poly.length];if((p[1]>mid)!==(q[1]>mid))xs.push(p[0])});xs.sort((a,b)=>a-b);
 for(let k=0;k+1<xs.length;k+=2)quad([xs[k],y,ys[i]],[xs[k],y,ys[i+1]],[xs[k+1],y,ys[i+1]],[xs[k+1],y,ys[i]],[0,n,0],col,m)}}

// ---- WebGL
const FS_COMMON=`#version 300 es
precision highp float;`;
let main,shadow,sign,parts={},walls=[],slike=[],sm,fb;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 ['p','n','c','m'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={};return{p,u:k=>u[k]??=gl.getUniformLocation(p,k)}}
const SM=2048, LV=mul(ortho(330,50,1300),look([20,640,-10],[190,0,234],[0,0,-1]));
function init(){
 main=prog(`#version 300 es
in vec3 p,n,c;in float m;uniform mat4 vp,lv;out vec3 P,N,C;out vec4 S;flat out float M;void main(){P=p;N=n;C=c;M=m;S=lv*vec4(p+n*1.2,1.);gl_Position=vp*vec4(p,1.);}`,
 FS_COMMON+`precision highp sampler2DShadow;in vec3 P,N,C;in vec4 S;flat in float M;uniform sampler2DShadow sh;uniform vec3 eye;uniform float sun;uniform vec3 lam[7];out vec4 o;
 float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}
 void main(){vec3 n=normalize(N),b=C;
 if(M>.5&&M<1.5){float w=P.z/9.,i=floor(w),z=P.x/58.+h(vec2(i,3.))*5.,j=floor(z);b*=.78+.36*h(vec2(i,j));b*=.93+.1*sin(P.z*3.4+sin(P.x*.09+i)*2.);float e=fwidth(w)*1.2+.03,f=fract(w);b*=mix(.55,1.,smoothstep(0.,e,min(f,1.-f)));}
 if(M>1.5&&M<2.5)b*=.97+.018*sin((P.x+P.z*.22)*3.1+sin(P.z*.23+P.x*.1)*2.2)+.03*sin(P.x*7.3+P.z*1.1);
 if(M>5.5){float w=(abs(N.x)>.5?P.z:P.x)/24.,f=abs(fract(w)-.5)*24.,g=P.y<44.?1.:0.;b*=mix(1.,.45,g*smoothstep(1.6,.6,abs(f-9.)))*mix(1.,.45,g*smoothstep(1.4,.5,min(abs(P.y-8.),abs(P.y-37.))));}
 b*=b;
 vec3 s=S.xyz*.5+.5;float k=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)k+=texture(sh,vec3(s.xy+vec2(x,y)*1.3/2048.,s.z-.0012));k/=9.;
 vec3 l=normalize(vec3(-.25,.92,-.36));
 vec3 v=normalize(eye-P);float d=max(dot(n,l),0.);
 vec3 li=vec3(.40,.42,.40)*(.62+.38*n.y)+vec3(.16,.13,.09)*max(dot(n,v),0.)+vec3(1.45,1.25,1.)*d*k*sun;
 for(int i=0;i<3;i++){vec3 q=vec3(120.+66.*float(i),84.,418.)-P;float r=dot(q,q);li+=vec3(1.7,1.05,.45)*max(dot(n,normalize(q)),0.)*900./(900.+r);}
 for(int i=0;i<7;i++){vec3 q=lam[i]-P;float r=dot(q,q);li+=vec3(1.5,1.08,.66)*max(dot(n,normalize(q)),0.)*2100./(1100.+r);}
 b*=li;if(M>1.5&&M<3.5)b+=pow(max(dot(n,normalize(l+v)),0.),40.)*.12*k;if(M>2.5&&M<3.5)b+=C*C*.35;if(M>3.5&&M<4.5)b=C*C*2.2;if(M>4.5&&M<5.5)b=C*C*1.5;
 b=b/(1.+b*.28);o=vec4(sqrt(b),1.);}`);
 shadow=prog(`#version 300 es
in vec3 p;uniform mat4 lv;void main(){gl_Position=lv*vec4(p,1.);}`,FS_COMMON+`void main(){}`);
 sign=prog(`#version 300 es
in vec3 p;in vec2 n;uniform mat4 vp;out vec2 t;void main(){t=n;gl_Position=vp*vec4(p,1.);}`,FS_COMMON+`in vec2 t;uniform sampler2D tx;out vec4 o;void main(){vec4 c=texture(tx,t);if(c.a<.05)discard;o=vec4(c.rgb/max(c.a,.01)*.92,c.a);}`);
 sm=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,sm);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
 for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,sm,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 parts={};slike=[];initSlike();}
// Slike na zidovima: q = [gl,gd,dl,dd] u prostoru; kad = kada se crta
function slika(src,q,kad,ponovi=[1,1]){const o={kad,t:null,g:buf(new Float32Array([[q[0],0,0],[q[1],1,0],[q[2],0,1],[q[1],1,0],[q[3],1,1],[q[2],0,1]].flatMap(([p,u,v])=>[...p,u*ponovi[0],v*ponovi[1]])),[[0,3],[1,2]],20)};slike.push(o);
 Promise.resolve(src).then(async s=>{const im=s instanceof HTMLCanvasElement?s:Object.assign(new Image(),{src:s});if(im.decode)await im.decode();if(gl.isContextLost())return;o.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,o.t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);mark()}).catch(()=>{})}
function platno(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c}
const citat=()=>platno(1400,130,x=>{x.fillStyle='#1d100e';x.fillRect(0,0,1400,130);x.fillStyle='#d9a45c';x.font='italic 34px "Brush Script MT","Segoe Script",Georgia,serif';x.textAlign='center';x.fillText('„Lakše se izmire ljudi poslije bitke ili neprijatnih djela',700,55);x.fillText('nego poslije riječi u kojima je bilo uvreda.“ Jovan Dučić',700,100)});
const dvoriste=()=>platno(512,512,x=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#eef3f6');g.addColorStop(.5,'#cfd8dc');g.addColorStop(.52,'#8b8f8c');g.addColorStop(1,'#55524e');x.fillStyle=g;x.fillRect(0,0,512,512);['#d3c3b6','#b4b6bb','#d9cbbd'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(i*171,150,171,125)});x.fillStyle='#a8603f';x.fillRect(0,92,512,60);x.fillStyle='#8b4c33';for(let i=0;i<7;i++)x.fillRect(0,98+i*8,512,1.5);x.fillStyle='#8c6a58';for(let i=0;i<4;i++)x.fillRect(50+i*130,74,16,22);x.fillStyle='#7f8a90';for(let i=0;i<9;i++)x.fillRect(18+i*56,178,26,34);x.strokeStyle='#6d5f52';for(const[X,w]of[[250,12],[470,9]]){x.lineWidth=w;x.beginPath();x.moveTo(X,300);x.lineTo(X-6,60);x.stroke();x.lineWidth=2;for(let i=0;i<16;i++){x.beginPath();x.moveTo(X-4,70+i*9);x.lineTo(X+Math.sin(i*7)*80,20+i*8);x.stroke()}}x.fillStyle='#e8eaea';x.fillRect(60,262,110,30)});
const sat=()=>platno(256,256,x=>{x.fillStyle='#f1ebdc';x.beginPath();x.arc(128,128,126,0,7);x.fill();x.fillStyle=x.strokeStyle='#1a1a1a';x.font='600 30px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=1;i<13;i++){const a=i*Math.PI/6;x.fillText(i,128+Math.sin(a)*100,128-Math.cos(a)*100)}x.lineCap='round';for(const[a,l,w]of[[-1.05,54,9],[1.05,82,6]]){x.lineWidth=w;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);x.stroke()}});
const natpis=()=>platno(2048,220,x=>{x.textBaseline='middle';x.fillStyle='#c2b27a';x.strokeStyle='#5d5436';x.lineWidth=5;const f=(t,p,X,Y)=>{x.font='900 '+p+'px "Arial Rounded MT Bold","Cooper Black",Nunito,Arial,sans-serif';x.strokeText(t,X,Y);x.fillText(t,X,Y);return X+x.measureText(t).width};let X=f('Kelt Pub Foča',150,60,118);X=f('since',92,X+34,132);f('2016',205,X+26,114)});
// Natpis duž nadstrešnice: gleda se sa sjevera, pa slova idu od istoka ka zapadu
function trakaNatpisa(o){const[a,b]=krajevi(),n=40,d=[];for(let i=0;i<n;i++){const u=i/n,w=(i+1)/n,x=b-4-(b-a-14)*u,q=b-4-(b-a-14)*w,A=[x,linija(x)-1.6],B=[q,linija(q)-1.6];for(const[p,y,U,W]of[[A,112.5,u,0],[B,112.5,w,0],[A,94.5,u,1],[B,112.5,w,0],[B,94.5,w,1],[A,94.5,u,1]])d.push(p[0],y,p[1],U,W)}o.g=buf(new Float32Array(d),[[0,3],[1,2]],20)}
function initSlike(){const u=WALL-13,logo=zlatniLogo(),un=()=>inside(),[ba,bb]=krajevi();
 const x=(X,z0,z1,y1,y0)=>[[X,y1,z0],[X,y1,z1],[X,y0,z0],[X,y0,z1]],z=(Z,x0,x1,y1,y0)=>[[x0,y1,Z],[x1,y1,Z],[x0,y0,Z],[x1,y0,Z]];
 slika(slikaUrl('mural'),x(153.2,143,314,u,48),un);
 slika(slikaUrl('tvzid'),z(9.2,10,135,u,48),e=>e[2]>9);slika(logo,z(11.2,55,100,100,89),e=>e[2]>12);
 slika(slikaUrl('trg'),z(135.2,265,166.5,u,48.4),()=>inside()&&cur.e[2]<136);
 {const c=sat();slika(c,z(120.5,167.6,154.4,103.6,90.4),()=>inside()&&cur.e[2]<121);slika(c,z(126.5,154.4,167.6,103.6,90.4),()=>inside()&&cur.e[2]>126)}
 slika(slikaUrl('sat'),z(324.8,164,232,u,48),un);
 slika(slikaUrl('slike'),z(84.9,282,362,u,56),e=>e[2]>85);slika(logo,z(86.4,297,339,100.5,90.5),e=>e[2]>87);
 slika(slikaUrl('nisa'),x(277.9,240,172,u,46),un,[1,.74]);
 const k=KIFLE[0];for(const[a,b]of polja(k)){slika(slikaUrl('flase'),x(370.2,a,b,WALL-15,69),e=>e[0]<370);slika(slikaUrl('koza'),x(367.2,a,b,59.5,33.2),e=>e[0]<367,[1.3,.8])}
 slika(slikaUrl('portret'),x(275.6,50,68,103,77),e=>e[0]<275&&e[2]>-50);
 for(const[a,b]of polja(KIFLE[1])){slika(slikaUrl('police34'),z(11.8,a,b,WALL-15,69),e=>e[2]>12);slika(slikaUrl('koza'),z(14.7,a,b,59.5,33.2),e=>e[2]>15,[2,.8])}
 slika(slikaUrl('sank'),z(457.2,292,150,u,44),un);slika(logo,z(448.6,141,111,75.5,68.5),un);
 slika(slikaUrl('frizider'),x(297.3,401.5,430.5,90,1),e=>e[0]<297);
 slika(logo,z(457.4,82,40,103,93),un);slika(logo,x(ba-1.4,linija(ba)+17,linija(ba)+1,108,104),un);
 const d=dvoriste();for(const[a,b]of PROZORI)slika(d,x(6.9,b,a,u,43),e=>e[0]>7);
 for(const[a,b]of VRATA){slika(d,x(7.7,b,a,87,4),e=>e[0]>9);slika(d,x(7.7,b,a,u,91),e=>e[0]>9,[1,.3])}
 slika(slikaUrl('stella'),z(457.8,22.5,8.5,68,58.5),un);
 KASETE.forEach(([a,b,c,e])=>slika(slikaUrl('plafon'),[[a,WALL-.6,e],[c,WALL-.6,e],[a,WALL-.6,b],[c,WALL-.6,b]],un,[1,Math.min(1,(e-b)/(c-a)/1.18)]));
 slika(citat(),[[8,WALL-3,142.8],[152,WALL-3,142.8],[8,WALL-16,142.8],[152,WALL-16,142.8]],e=>inside()&&e[2]>143);
 slika(natpis(),z(0,0,1,1,0),e=>inside()&&e[2]<400);trakaNatpisa(slike[slike.length-1])}
function buf(data,attrs=[[0,3],[1,3],[2,3],[3,1]],stride=40){const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);let o=0;for(const[i,n]of attrs){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride,o);o+=n*4}return{a,b,n:data.byteLength/stride}}
const part=(k,f)=>{if(parts[k]){gl.deleteBuffer(parts[k].b);gl.deleteVertexArray(parts[k].a)}V=[];f();parts[k]=buf(new Float32Array(V))};
function build(){const o=L().outline,wc=L().zones.find(z=>z.poly).poly,ul=L().zones.find(z=>z.label==='Ulaz');
 part('room',()=>{flat(o,0,'#6a5145',1,1);box(20,442,18,24,0,.8,'#3a3a34');
  o.forEach((p,i)=>{const q=o[(i+1)%o.length];box((p[0]+q[0])/2,(p[1]+q[1])/2,Math.abs(p[0]-q[0])+4,Math.abs(p[1]-q[1])+4,-6,5,'#3a2617')});podijum();furniture();okolo();KIFLE.forEach(kifla);bar();stage()});
 part('wcLow',()=>prism(wc,0,60,'#4a2a24','#3b2c26',6));part('wcHigh',()=>prism(wc,0,WALL,'#4a2a24',null,6));part('ceil',gore);
 walls=o.map((p,i)=>{const q=o[(i+1)%o.length];let n=norm([q[1]-p[1],0,p[0]-q[0]]);if(!inPoly((p[0]+q[0])/2+n[0],(p[1]+q[1])/2+n[2],o))n=n.map(v=>-v);
  part('w'+i,()=>{const s=(a,b,c,e=0,m=0)=>quad([p[0]+n[0]*e,a,p[1]+n[2]*e],[q[0]+n[0]*e,a,q[1]+n[2]*e],[q[0]+n[0]*e,b,q[1]+n[2]*e],[p[0]+n[0]*e,b,p[1]+n[2]*e],n,hex(c),m);s(0,45,'#4a2a24',.6,6);s(45,48,'#5a332a',1.4);s(48,WALL-13,n[2]<-.5&&p[1]>400?OKER:'#22392f');s(WALL-13,WALL,'#3a2220',.8)});return{k:'w'+i,p,n}});
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(shadow.p);gl.uniformMatrix4fv(shadow.u('lv'),false,LV);for(const k of['room','wcLow'])draw(k);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 mark()}
const draw=k=>{gl.bindVertexArray(parts[k].a);gl.drawArrays(gl.TRIANGLES,0,parts[k].n)};

// ---- kamera
let cam={},anim=null,cur=null;
const PRE={ugao:{yaw:.3,pitch:.9,zoom:1},gore:{yaw:0,pitch:1.5,zoom:1},ulaz:{pos:[36,80,392],yaw:-.36,pitch:-.1},sank:{pos:[96,80,318],yaw:3.9,pitch:-.02}};
const inside=()=>!!cam.pos;
function pose(){const a=cv.clientWidth/Math.max(1,cv.clientHeight);
 if(inside()){const c=Math.cos(cam.pitch);return{e:cam.pos,t:[cam.pos[0]-Math.sin(cam.yaw)*c*100,cam.pos[1]+Math.sin(cam.pitch)*100,cam.pos[2]-Math.cos(cam.yaw)*c*100],f:a<1?1.3:1}}
 const f=.6,top=cam.pitch/1.5,H=(330+150*top)/2,W=400/2+88*(1-top),d=Math.max(H/Math.tan(f/2),W/(Math.tan(f/2)*a))*1.1/cam.zoom+60*(1-top),c=Math.cos(cam.pitch);
 const t=[190,20*(1-top),234];return{e:[t[0]+Math.sin(cam.yaw)*c*d,t[1]+Math.sin(cam.pitch)*d,t[2]+Math.cos(cam.yaw)*c*d],t,f}}
const still=matchMedia('(prefers-reduced-motion:reduce)');
function go(){if(cur&&!still.matches)anim={from:cur,t0:performance.now()};mark()}
function setView(v){const wasIn=inside();view=v;cam={...PRE[v],pos:PRE[v].pos&&[...PRE[v].pos]};if(wasIn===inside())go();else{anim=null;mark()}ui()}
let els=[];
function makeLabels(){labels.textContent='';els=[];const add=(txt,x,y,h,z,id)=>{const s=document.createElement('span');s.textContent=txt;if(z)s.className='z';const b=id&&!z?document.createElement('small'):null;if(b)s.append(b);labels.append(s);els.push({s,b,x,y,h,id})};
 L().tables.forEach(t=>add(t.id,t.x,t.id==='Šank'?t.y-22:t.y,t.id==='Šank'?50:topOf(t)+liftAt(t.x,t.y),0,t.id));
 L().zones.forEach(z=>z.poly?add(z.label,210,205,60,1,'wc'):add(z.label,z.x+z.w/2,z.y+z.h/2,z.accent?8:1,1))}
const hits=(a,b,p)=>{for(let i=1;i<20;i++){const k=i/20;if(inPoly(a[0]+(b[0]-a[0])*k,a[2]+(b[1]-a[2])*k,p))return true}return false};
let VP;
function frame(now){raf=0;if(!main||gl.isContextLost())return;
 const r=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 hodaj(now);let q=pose();if(anim){let k=Math.min(1,Math.max(0,now-anim.t0)/650);const s=k*k*(3-2*k);if(k<1)q={e:mix(anim.from.e,q.e,s),t:mix(anim.from.t,q.t,s),f:anim.from.f+(q.f-anim.from.f)*s};else anim=null}cur=q;if(anim)mark();
 VP=mul(persp(q.f,w/h,inside()?3:40,inside()?900:4000),look(q.e,q.t));
 gl.viewport(0,0,w,h);gl.clearColor(20/255,17/255,13/255,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(main.p);gl.uniformMatrix4fv(main.u('vp'),false,VP);gl.uniformMatrix4fv(main.u('lv'),false,LV);gl.uniform3fv(main.u('eye'),q.e);gl.uniform1f(main.u('sun'),inside()?.3:.95);gl.uniform3fv(main.u('lam'),LAMPE.flatMap(([x,z])=>[x,83,z]));gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sm);
 draw('room');draw(inside()?'wcHigh':'wcLow');if(inside())draw('ceil');
 walls.forEach(a=>{if((q.e[0]-a.p[0])*a.n[0]+(q.e[2]-a.p[1])*a.n[2]>0)draw(a.k)});
 gl.useProgram(sign.p);gl.uniformMatrix4fv(sign.u('vp'),false,VP);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);for(const o of slike)if(o.t&&o.kad(q.e)){gl.bindTexture(gl.TEXTURE_2D,o.t);gl.bindVertexArray(o.g.a);gl.drawArrays(gl.TRIANGLES,0,o.g.n)}gl.disable(gl.BLEND);
 const wc=L().zones.find(z=>z.poly).poly;
 for(const l of els){const[x,y,ww]=project([l.x,l.h,l.y]);l.sx=x;l.sy=y;l.on=ww>5&&!(inside()&&(l.id==='wc'||hits(q.e,[l.x,l.y],wc)));l.s.style.display=l.on?'':'none';l.s.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}
const project=p=>{const o=[0,1,3].map(r=>VP[r]*p[0]+VP[4+r]*p[1]+VP[8+r]*p[2]+VP[12+r]);return[(o[0]/o[2]*.5+.5)*cv.clientWidth,(.5-o[1]/o[2]*.5)*cv.clientHeight,o[2]]};

// ---- hodanje: džojstik i dodir. Kroz stolove i stolice se prolazi (pogled je iznad njih), zidovi, šank i kifle zaustavljaju
function slobodno(x,z){const o=L().outline,wc=L().zones.find(q=>q.poly).poly,[a,b]=krajevi();
 return inPoly(x,z,o)&&edgeDist(x,z,o)>=7&&!inPoly(x,z,wc)&&edgeDist(x,z,wc)>=7&&!naKifli(x,z,5)&&!(x>a-7&&x<b+7&&z>linija(x)-7&&z<linija(x)+30)&&!(x>104&&x<302&&z>438)}
let palica=null,hodT=0;const joy=document.createElement('div');joy.className='hod';joy.hidden=true;joy.setAttribute('aria-hidden','true');joy.innerHTML='<i></i><b>hodaj</b>';el.append(joy);
const pomjeri=e=>{const r=joy.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/34,y=(e.clientY-r.top-r.height/2)/34,d=Math.max(1,Math.hypot(x,y));palica=[x/d,y/d];joy.firstChild.style.transform=`translate(${x/d*34}px,${y/d*34}px)`;mark()};
joy.addEventListener('pointerdown',e=>{e.preventDefault();joy.setPointerCapture(e.pointerId);anim=null;hodT=0;pomjeri(e)});
joy.addEventListener('pointermove',e=>{if(palica)pomjeri(e)});
for(const t of['pointerup','pointercancel','lostpointercapture'])joy.addEventListener(t,()=>{palica=null;joy.firstChild.style.transform=''});
function hodaj(now){if(!palica||!inside()){hodT=0;return}
 const dt=hodT?Math.min(.05,(now-hodT)/1000):.016,s=Math.sin(cam.yaw),c=Math.cos(cam.yaw),v=85*dt,[r,n]=palica,dx=(c*r+s*n)*v,dz=(-s*r+c*n)*v,[x,,z]=cam.pos;hodT=now;
 // uz zid klizi umjesto da stane
 for(const[p,q]of[[x+dx,z+dz],[x+dx,z],[x,z+dz]])if(slobodno(p,q)){cam.pos=[p,cam.pos[1],q];break}
 mark()}
// Ide pravo prema dodirnutom mjestu i staje pred preprekom
function idiKa(px,pz){const[x,h,z]=cam.pos,d=Math.hypot(px-x,pz-z),n=Math.ceil(d/2);let k=0;for(let i=1;i<=n;i++){if(!slobodno(x+(px-x)*i/n,z+(pz-z)*i/n))break;k=i/n}
 if(k*d<3)return;cam.pos=[x+(px-x)*k,h,z+(pz-z)*k];go()}

// ---- dodir
const ptr=new Map();let moved=0,pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1)moved=0;else moved=99;pinch=0});
const pitchLim=()=>{cam.pitch=inside()?Math.max(-1,Math.min(.6,cam.pitch)):Math.max(.25,Math.min(1.5,cam.pitch))};
const zoom=k=>{if(inside())return;cam.zoom=Math.max(.7,Math.min(3,cam.zoom*k));mark()};
cv.addEventListener('pointermove',e=>{const a=ptr.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===2){const[p,q]=[...ptr.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(pinch)zoom(d/pinch);pinch=d;return}
 moved+=Math.hypot(dx,dy);if(moved<6)return;anim=null;if(inside()){cam.yaw+=dx*.005;cam.pitch+=dy*.004}else{cam.yaw-=dx*.007;cam.pitch+=dy*.006}pitchLim();mark()});
const up=e=>{if(!ptr.delete(e.pointerId))return;pinch=0};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// Dodir ide na 'click', a ne na 'pointerup': inače isti dodir odmah zatvori meni koji je otvorio
cv.addEventListener('click',e=>{if(moved<6)tap(e)});
// Dva prsta = zum modela, a ne stranice; jedan prst gore-dolje i dalje pomjera stranicu
cv.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
cv.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){const s=inside()?-1:1;cam.yaw+=d[0]*.12*s;cam.pitch+=d[1]*.1;pitchLim();mark();e.preventDefault()}else if(e.key==='+')zoom(1.15);else if(e.key==='-')zoom(.87)});
function tap(e){if(!cur)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 const n=els.filter(l=>l.on&&l.id&&l.id!=='wc').map(l=>[Math.hypot(l.sx-x,l.sy-y),l]).sort((a,b)=>a[0]-b[0])[0];
 if(n&&n[0]<(inside()?20:26)){onTap(n[1].id);return}
 if(!inside())return;
 const z=norm(sub(cur.t,cur.e)),s=norm(cross(z,[0,1,0])),u=cross(s,z),k=Math.tan(cur.f/2),nx=(x/r.width*2-1)*k*r.width/r.height,ny=(1-y/r.height*2)*k,d=z.map((v,i)=>v+s[i]*nx+u[i]*ny);
 // dodir iznad horizonta: nekoliko koraka u tom pravcu
 const t=d[1]<-.05?Math.min(260,-cur.e[1]/d[1]):90/Math.max(.2,Math.hypot(d[0],d[2]));idiKa(cur.e[0]+d[0]*t,cur.e[2]+d[2]*t)}
function ui(){joy.hidden=!inside();for(const b of el.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',b.dataset.v===view)}
el.querySelector('.sala3d-v').addEventListener('click',e=>{const v=e.target.dataset.v;if(v)setView(v)});
new ResizeObserver(mark).observe(cv);
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{if(raspored){init();build()}});
cam={...PRE.ugao};ui();
return{el,update(novi,st){const isti=raspored===novi;raspored=novi;stanje=st||{};if(!main)init();if(!isti)makeLabels();
 const p=JSON.stringify(Object.entries(stanje).map(([k,v])=>[k,v.color]));if(!isti||p!==potpis){potpis=p;build()}
 for(const l of els)if(l.b){const s=stanje[l.id];l.b.textContent=s?.name||'';l.s.classList.toggle('on',!!s?.active)}mark()}};
}
