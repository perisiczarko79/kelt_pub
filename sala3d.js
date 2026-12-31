// 3D prikaz sale za rezervacije (WebGL 2, bez biblioteka).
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
.sala3d canvas,.sala3d-l{height:calc(100% - 52px)}`;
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
const WALL=104, TOP=32;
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
const BEZ={'10':[3],'11':[3],'12':[1]};
function chairs(){const out=[];for(const t of tables()){const k=KIFLE.find(k=>k.uz.includes(t.id));for(const s of PAROVI[t.id]?PAROVI[t.id]:k?[k.st]:[0,1,2,3].filter(s=>!BEZ[t.id]?.includes(s)))for(const o of PAROVI[t.id]||k?.dvije.includes(t.id)?[-9,9]:[0]){
 const a=(t.rot+s*90)*Math.PI/180, d=(s%2?t.h:t.w)/2+(PAROVI[t.id]?2:5), x=t.x+Math.cos(a)*d-Math.sin(a)*o, y=t.y+Math.sin(a)*d+Math.cos(a)*o;
 if(!inPoly(x,y,L().outline)||edgeDist(x,y,L().outline)<8)continue;
 if(L().zones.some(z=>{if(z.label==='Ulaz'&&UZ_ULAZ[t.id]===s)return false;const p=zpoly(z);return inPoly(x,y,p)||edgeDist(x,y,p)<8}))continue;
 if(L().tables.some(q=>q!==t&&tblDist(x,y,q)<7)||out.some(o=>Math.hypot(o.x-x,o.y-y)<15))continue;
 out.push({x,y,a})}}return out}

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
const WOOD='#7a4a26',DARK='#2a1a10',GREEN='#1f5a3f',GOLD='#d6a848';
function furniture(){
 for(const t of tables()){const on=stanje[t.id]?.color,col=on||WOOD,r=t.rot*Math.PI/180;
  if(t.shape==='round'){cyl(t.x,t.y,t.w/2,TOP-2.5,TOP,col,on?0:2,t.w/2,36);cyl(t.x,t.y,2,1.5,TOP-2.5,DARK);cyl(t.x,t.y,t.w*.28,0,1.5,DARK)}
  else{box(t.x,t.y,t.w,t.h,TOP-2.5,TOP,col,r,on?0:2);for(const i of[-1,1])for(const j of[-1,1]){const u=i*(t.w/2-3),v=j*(t.h/2-3);box(t.x+u*Math.cos(r)-v*Math.sin(r),t.y+u*Math.sin(r)+v*Math.cos(r),2.4,2.4,0,TOP-2.5,DARK,r)}}}
 for(const c of chairs()){const C=Math.cos(c.a),S=Math.sin(c.a),q=(u,v)=>[c.x+u*C-v*S,c.y+u*S+v*C];
  box(c.x,c.y,14,14,18,20,GREEN,c.a);for(const u of[-6,6])for(const v of[-6,6])box(...q(u,v),1.6,1.6,0,18,DARK,c.a);
  for(const v of[-6,6])box(...q(6.2,v),1.6,1.6,20,38,DARK,c.a);box(...q(6.2,0),1.6,13,28,38,GREEN,c.a)}
}
function bar(){const s=L().tables.find(t=>t.id==='Šank'),x0=s.x-s.w/2,x1=s.x+s.w/2,y0=s.y-s.h/2;
 box(s.x,y0+10,s.w,16,0,44,GREEN);box(s.x,y0+9,s.w+2,20,44,47,WOOD,0,2);box(s.x,y0+1.6,s.w,1.2,36,37.5,GOLD);box(s.x,y0+1,s.w,1.6,5,6.5,GOLD);
 for(let i=0;i<9;i++)box(x0+12+i*(s.w-24)/8,y0+1.7,1.2,1,9,34,GOLD);
 for(const i of[-1,0,1]){const x=s.x+i*9;cyl(x,y0+12,1.5,47,60,GOLD);box(x,y0+8.5,1.4,7,57,58.6,GOLD);cyl(x,y0+12,1.1,60,67,i?'#f3ead6':'#1f5a3f',0,1.7,12)}
 box(s.x-9*0,y0+12,28,4,47,49,GOLD);
 box(s.x,453,s.w,12,0,36,DARK);for(const y of[36,52,68])box(s.x,454,s.w,10,y,y+1.6,WOOD,0,2);
 for(const x of[x0,s.x,x1])box(x,454,2,10,36,69,WOOD);
 const cs=['#2f7d4f','#a8622a','#d9c9a0','#7b2f2a','#3f6f8f','#c99a35'];
 for(const y of[37.6,53.6])for(let i=0;i<32;i++){const x=x0+7+i*(s.w-14)/31;if(Math.abs(x-s.x)<3)continue;const h=6+(i*7%4),c=cs[(i*5+(y>40?2:0))%6];cyl(x,453,1.9,y,y+h,c,3,1.9,8);cyl(x,453,1.9,y+h,y+h+2,c,3,.7,8);cyl(x,453,.7,y+h+2,y+h+4,c,3,.7,8)}
 for(let i=0;i<5;i++){const x=x0+26+i*(s.w-52)/4;if(tables().some(t=>tblDist(x,y0-7,t)<8))continue;cyl(x,y0-7,6,29,31.5,GREEN,0,6,20);cyl(x,y0-7,1.3,1,29,DARK,0,1.3,10);cyl(x,y0-7,5.5,0,1,DARK,0,5.5,20)}
}
function kifla(k){const D=k.dub,len=k.b-k.a,n=Math.round(len/16),d=len/n,mid=(k.a+k.b)/2;
 // u = duž zida, v = odmak od zida
 const B=(u,v,du,dv,y0,y1,c,m=0)=>k.zid==='desni'?box(373.5-v,u,dv,du,y0,y1,c,0,m):box(u,8.5+v,du,dv,y0,y1,c,0,m);
 B(mid,D/2-1.5,len,D-3,0,11,DARK);
 for(let i=0;i<n;i++){const u=k.a+d*(i+.5);B(u,D/2+2.5,d-.5,D-5,11,18.4,GREEN);B(u,D/2+2.5,d-2,D-7,18.4,19.6,GREEN);B(u,3,d-.5,6,18,41,GREEN);B(u,3.4,d-2,6.4,21,39.5,GREEN)}
 B(mid,3,len,7,41,43,WOOD,2);B(k.zid==='desni'?k.b+1:k.a-1,D/2,2,D,0,43,WOOD)}
function stage(){const z=L().zones.find(z=>z.accent);if(!z)return;const cx=z.x+z.w/2,cy=z.y+z.h/2;
 box(cx,cy,z.w,z.h,0,7,'#5b3b6e');box(cx,z.y+z.h,z.w,1,5.5,7.2,GOLD);
 for(const x of[z.x+10,z.x+z.w-10]){box(x,cy-8,15,14,7,48,'#191919');for(const [y,r] of[[20,5.2],[36,3.6]]){box(x,cy-.8,r*2,.8,y-r,y+r,'#4b4b4b')}}
 box(cx,cy-9,34,13,7,30,DARK);box(cx,cy-9,36,15,30,32,WOOD,0,2);box(cx,cy-9,24,9,32,34.5,'#30343a');for(const i of[-7,7])cyl(cx+i,cy-9,3.6,34.5,35.2,GOLD,0,3.6,20);
 cyl(cx,cy+12,5,7,8,DARK);cyl(cx,cy+12,.7,8,60,'#8b8b8b',0,.7,8);cyl(cx,cy+12,1.6,60,66,'#222222',0,2.2,12)}
function prism(poly,y0,y1,color,cap,m=0){const col=hex(color);poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],n=norm([q[1]-p[1],0,p[0]-q[0]]),s=inPoly((p[0]+q[0])/2+n[0],(p[1]+q[1])/2+n[2],poly)?-1:1;
  quad([p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]],n.map(v=>v*s),col,m)});
 if(cap)flat(poly,y1,cap)}
// L-oblik: razreži po vodoravnim trakama
function flat(poly,y,color,n=1,m=0){const ys=[...new Set(poly.map(p=>p[1]))].sort((a,b)=>a-b),col=hex(color);for(let i=0;i+1<ys.length;i++){const mid=(ys[i]+ys[i+1])/2,xs=[];poly.forEach((p,k)=>{const q=poly[(k+1)%poly.length];if((p[1]>mid)!==(q[1]>mid))xs.push(p[0])});xs.sort((a,b)=>a-b);
 for(let k=0;k+1<xs.length;k+=2)quad([xs[k],y,ys[i]],[xs[k],y,ys[i+1]],[xs[k+1],y,ys[i+1]],[xs[k+1],y,ys[i]],[0,n,0],col,m)}}

// ---- WebGL
const FS_COMMON=`#version 300 es
precision highp float;`;
let main,shadow,sign,parts={},walls=[],sm,fb,logoTex,signBuf;
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
 ['p','n','c','m'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={};return{p,u:k=>u[k]??=gl.getUniformLocation(p,k)}}
const SM=2048, LV=mul(ortho(330,50,1300),look([20,640,-10],[190,0,234],[0,0,-1]));
function init(){
 main=prog(`#version 300 es
in vec3 p,n,c;in float m;uniform mat4 vp,lv;out vec3 P,N,C;out vec4 S;flat out float M;void main(){P=p;N=n;C=c;M=m;S=lv*vec4(p+n*1.2,1.);gl_Position=vp*vec4(p,1.);}`,
 FS_COMMON+`precision highp sampler2DShadow;in vec3 P,N,C;in vec4 S;flat in float M;uniform sampler2DShadow sh;uniform vec3 eye;out vec4 o;
 float h(vec2 q){return fract(sin(dot(q,vec2(12.98,78.23)))*43758.5);}
 void main(){vec3 n=normalize(N),b=C;
 if(M>.5&&M<1.5){float w=P.x/11.,i=floor(w),z=P.z/74.+h(vec2(i,3.))*5.,j=floor(z);b*=.78+.36*h(vec2(i,j));b*=.95+.08*sin(P.x*3.+sin(P.z*.09+i)*2.);float e=fwidth(w)*1.2+.03,f=fract(w);b*=mix(.55,1.,smoothstep(0.,e,min(f,1.-f)));}
 if(M>1.5&&M<2.5)b*=.9+.14*sin((P.x+P.z*.3)*1.3+sin(P.z*.2)*1.5);
 b*=b;
 vec3 s=S.xyz*.5+.5;float k=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)k+=texture(sh,vec3(s.xy+vec2(x,y)*1.3/2048.,s.z-.0012));k/=9.;
 vec3 l=normalize(vec3(-.25,.92,-.36));
 vec3 v=normalize(eye-P);float d=max(dot(n,l),0.);
 vec3 li=vec3(.40,.42,.40)*(.62+.38*n.y)+vec3(.16,.13,.09)*max(dot(n,v),0.)+vec3(1.45,1.22,.92)*d*k;
 for(int i=0;i<3;i++){vec3 q=vec3(114.+68.*float(i),82.,415.)-P;float r=dot(q,q);li+=vec3(1.7,1.05,.45)*max(dot(n,normalize(q)),0.)*900./(900.+r);}
 b*=li;if(M>1.5&&M<3.5)b+=pow(max(dot(n,normalize(l+v)),0.),40.)*.12*k;if(M>2.5&&M<3.5)b+=C*C*.35;
 b=b/(1.+b*.28);o=vec4(sqrt(b),1.);}`);
 shadow=prog(`#version 300 es
in vec3 p;uniform mat4 lv;void main(){gl_Position=lv*vec4(p,1.);}`,FS_COMMON+`void main(){}`);
 sign=prog(`#version 300 es
in vec3 p;in vec2 n;uniform mat4 vp;out vec2 t;void main(){t=n;gl_Position=vp*vec4(p,1.);}`,FS_COMMON+`in vec2 t;uniform sampler2D tx;out vec4 o;void main(){vec4 c=texture(tx,t);if(c.a<.05)discard;o=vec4(c.rgb/max(c.a,.01),c.a);}`);
 sm=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,sm);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);
 for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,sm,0);gl.drawBuffers([gl.NONE]);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 parts={};logoTex=null;zlatniLogo().then(im=>{if(gl.isContextLost())return;logoTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,logoTex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);mark()}).catch(()=>{});
 const w=62,h=w*2*0.4785/2,X=182,Y=86,Z=459;signBuf=buf(new Float32Array([[1,-1,0,1],[-1,-1,1,1],[-1,1,1,0],[1,-1,0,1],[-1,1,1,0],[1,1,0,0]].flatMap(([a,b,u,v])=>[X+a*w,Y+b*h,Z,u,v])),[[0,3],[1,2]],20)}
function buf(data,attrs=[[0,3],[1,3],[2,3],[3,1]],stride=40){const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);let o=0;for(const[i,n]of attrs){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,stride,o);o+=n*4}return{a,b,n:data.byteLength/stride}}
const part=(k,f)=>{if(parts[k]){gl.deleteBuffer(parts[k].b);gl.deleteVertexArray(parts[k].a)}V=[];f();parts[k]=buf(new Float32Array(V))};
function build(){const o=L().outline,wc=L().zones.find(z=>z.poly).poly,ul=L().zones.find(z=>z.label==='Ulaz');
 part('room',()=>{flat(o,0,'#8a5a34',1,1);box(ul.x+ul.w/2,ul.y+ul.h/2,ul.w-10,ul.h-14,0,.8,'#2f4a3b');
  o.forEach((p,i)=>{const q=o[(i+1)%o.length];box((p[0]+q[0])/2,(p[1]+q[1])/2,Math.abs(p[0]-q[0])+4,Math.abs(p[1]-q[1])+4,-6,5,'#3a2617')});furniture();KIFLE.forEach(kifla);bar();stage()});
 part('wcLow',()=>prism(wc,0,60,'#d8c8a2','#6b5a40'));part('wcHigh',()=>prism(wc,0,WALL,'#d8c8a2'));part('ceil',()=>flat(o,WALL,'#4a3524',-1));
 walls=o.map((p,i)=>{const q=o[(i+1)%o.length];let n=norm([q[1]-p[1],0,p[0]-q[0]]);if(!inPoly((p[0]+q[0])/2+n[0],(p[1]+q[1])/2+n[2],o))n=n.map(v=>-v);
  part('w'+i,()=>{const s=(a,b,c,e=0)=>quad([p[0]+n[0]*e,a,p[1]+n[2]*e],[q[0]+n[0]*e,a,q[1]+n[2]*e],[q[0]+n[0]*e,b,q[1]+n[2]*e],[p[0]+n[0]*e,b,p[1]+n[2]*e],n,hex(c),0);s(0,38,'#6b4024',.6);s(38,40,GOLD,.9);s(40,WALL,'#2c6b4c')});return{k:'w'+i,p,n}});
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(shadow.p);gl.uniformMatrix4fv(shadow.u('lv'),false,LV);for(const k of['room','wcLow'])draw(k);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 mark()}
const draw=k=>{gl.bindVertexArray(parts[k].a);gl.drawArrays(gl.TRIANGLES,0,parts[k].n)};

// ---- kamera
let cam={},anim=null,cur=null;
const PRE={ugao:{yaw:.3,pitch:.9,zoom:1},gore:{yaw:0,pitch:1.5,zoom:1},ulaz:{pos:[40,70,442],yaw:-.38,pitch:-.2},sank:{pos:[290,72,285],yaw:Math.PI-.48,pitch:-.06}};
const inside=()=>!!cam.pos;
function pose(){const a=cv.clientWidth/Math.max(1,cv.clientHeight);
 if(inside()){const c=Math.cos(cam.pitch);return{e:cam.pos,t:[cam.pos[0]-Math.sin(cam.yaw)*c*100,cam.pos[1]+Math.sin(cam.pitch)*100,cam.pos[2]-Math.cos(cam.yaw)*c*100],f:a<1?1.3:1}}
 const f=.6,top=cam.pitch/1.5,H=(330+150*top)/2,W=400/2+62*(1-top),d=Math.max(H/Math.tan(f/2),W/(Math.tan(f/2)*a))*1.1/cam.zoom+60*(1-top),c=Math.cos(cam.pitch);
 const t=[190,20*(1-top),234];return{e:[t[0]+Math.sin(cam.yaw)*c*d,t[1]+Math.sin(cam.pitch)*d,t[2]+Math.cos(cam.yaw)*c*d],t,f}}
const still=matchMedia('(prefers-reduced-motion:reduce)');
function go(){if(cur&&!still.matches)anim={from:cur,t0:performance.now()};mark()}
function setView(v){const wasIn=inside();view=v;cam={...PRE[v],pos:PRE[v].pos&&[...PRE[v].pos]};if(wasIn===inside())go();else{anim=null;mark()}ui()}
let els=[];
function makeLabels(){labels.textContent='';els=[];const add=(txt,x,y,h,z,id)=>{const s=document.createElement('span');s.textContent=txt;if(z)s.className='z';const b=id&&!z?document.createElement('small'):null;if(b)s.append(b);labels.append(s);els.push({s,b,x,y,h,id})};
 L().tables.forEach(t=>add(t.id,t.x,t.id==='Šank'?t.y-22:t.y,t.id==='Šank'?50:TOP,0,t.id));
 L().zones.forEach(z=>z.poly?add(z.label,210,205,60,1,'wc'):add(z.label,z.x+z.w/2,z.y+z.h/2,z.accent?8:1,1))}
const hits=(a,b,p)=>{for(let i=1;i<20;i++){const k=i/20;if(inPoly(a[0]+(b[0]-a[0])*k,a[2]+(b[1]-a[2])*k,p))return true}return false};
let VP;
function frame(now){raf=0;if(!main||gl.isContextLost())return;
 const r=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
 let q=pose();if(anim){let k=Math.min(1,Math.max(0,now-anim.t0)/650);const s=k*k*(3-2*k);if(k<1)q={e:mix(anim.from.e,q.e,s),t:mix(anim.from.t,q.t,s),f:anim.from.f+(q.f-anim.from.f)*s};else anim=null}cur=q;if(anim)mark();
 VP=mul(persp(q.f,w/h,inside()?3:40,inside()?900:4000),look(q.e,q.t));
 gl.viewport(0,0,w,h);gl.clearColor(20/255,17/255,13/255,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 gl.useProgram(main.p);gl.uniformMatrix4fv(main.u('vp'),false,VP);gl.uniformMatrix4fv(main.u('lv'),false,LV);gl.uniform3fv(main.u('eye'),q.e);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sm);
 draw('room');draw(inside()?'wcHigh':'wcLow');if(inside())draw('ceil');
 let signOn=false;walls.forEach((a,i)=>{if((q.e[0]-a.p[0])*a.n[0]+(q.e[2]-a.p[1])*a.n[2]>0){draw(a.k);if(a.n[2]<-.5&&a.p[1]>400)signOn=true}});
 if(signOn&&logoTex){gl.useProgram(sign.p);gl.uniformMatrix4fv(sign.u('vp'),false,VP);gl.bindTexture(gl.TEXTURE_2D,logoTex);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.bindVertexArray(signBuf.a);gl.drawArrays(gl.TRIANGLES,0,6);gl.disable(gl.BLEND)}
 const wc=L().zones.find(z=>z.poly).poly;
 for(const l of els){const[x,y,ww]=project([l.x,l.h,l.y]);l.sx=x;l.sy=y;l.on=ww>5&&!(inside()&&(l.id==='wc'||hits(q.e,[l.x,l.y],wc)));l.s.style.display=l.on?'':'none';l.s.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}
const project=p=>{const o=[0,1,3].map(r=>VP[r]*p[0]+VP[4+r]*p[1]+VP[8+r]*p[2]+VP[12+r]);return[(o[0]/o[2]*.5+.5)*cv.clientWidth,(.5-o[1]/o[2]*.5)*cv.clientHeight,o[2]]};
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
 if(n&&n[0]<26){onTap(n[1].id);return}
 if(!inside())return;
 const z=norm(sub(cur.t,cur.e)),s=norm(cross(z,[0,1,0])),u=cross(s,z),k=Math.tan(cur.f/2),nx=(x/r.width*2-1)*k*r.width/r.height,ny=(1-y/r.height*2)*k,d=z.map((v,i)=>v+s[i]*nx+u[i]*ny);
 if(d[1]>=-.02)return;const t=-cur.e[1]/d[1],px=cur.e[0]+d[0]*t,pz=cur.e[2]+d[2]*t;
 const o=L().outline,wc=L().zones.find(z=>z.poly).poly,b=L().tables.find(t=>t.id==='Šank');
 if(!inPoly(px,pz,o)||edgeDist(px,pz,o)<9||inPoly(px,pz,wc)||edgeDist(px,pz,wc)<9||tblDist(px,pz,b)<9||naKifli(px,pz,8)||hits(cur.e,[px,pz],wc))return;
 cam.pos=[px,70,pz];go()}
function ui(){for(const b of el.querySelectorAll('[data-v]'))b.setAttribute('aria-pressed',b.dataset.v===view)}
el.querySelector('.sala3d-v').addEventListener('click',e=>{const v=e.target.dataset.v;if(v)setView(v)});
new ResizeObserver(mark).observe(cv);
cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',()=>{init();if(raspored)build()});
init();cam={...PRE.ugao};ui();
return{el,update(novi,st){const isti=raspored===novi;raspored=novi;stanje=st||{};if(!isti)makeLabels();
 const p=JSON.stringify(Object.entries(stanje).map(([k,v])=>[k,v.color]));if(!isti||p!==potpis){potpis=p;build()}
 for(const l of els)if(l.b){const s=stanje[l.id];l.b.textContent=s?.name||'';l.s.classList.toggle('on',!!s?.active)}mark()}};
}
