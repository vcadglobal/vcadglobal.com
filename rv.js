/* VCAD rebar & steel 3D viewer — procedural models, placing-sequence build, drag to orbit, guided walk-through */
function vcadViewer(T,cv,onMode){
const lin=h=>new T.Color(h).convertSRGBToLinear(),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,BG=0x07101e;
const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new T.Scene();S.background=new T.Color(BG);S.fog=new T.Fog(BG,30,90);
{const e=new T.Scene(),q=(c,i,x,y,z,a,b,d)=>{const m=new T.Mesh(new T.BoxGeometry(a,b,d),new T.MeshBasicMaterial({color:lin(c).multiplyScalar(i)}));m.position.set(x,y,z);e.add(m)};e.background=lin(0x0d1a2e);q(0xffffff,6,0,12,0,10,.5,10);q(0xd6e6ff,3.5,-14,4,3,.5,8,14);q(0x2a8cff,3,14,3,-4,.5,7,12);q(0xffffff,2,0,4,16,14,5,.5);const p=new T.PMREMGenerator(R);S.environment=p.fromScene(e,.04).texture}
S.add(new T.HemisphereLight(0xdfe9f8,0x0a1426,.35));const key=new T.DirectionalLight(0xfff2e2,1.6);key.position.set(20,30,14);S.add(key);const rim=new T.DirectionalLight(0x2f8fff,1.4);rim.position.set(-22,10,-18);S.add(rim);
const gh=new T.GridHelper(120,120,0x1d4f8f,0x12305a);gh.material.transparent=true;gh.material.opacity=.5;S.add(gh);
const MC={bar:[0x7d8794,.85,.42],hi:[0x2ea3ff,.55,.35],tie:[0xa9b4c2,.8,.4],steel:[0x8d99a8,.8,.35],blue:[0x1f6fd1,.5,.38],pile:[0x3a4658,0,.9],deck:[0x2a3546,.2,.75]},M={};
for(const k in MC)M[k]=new T.MeshStandardMaterial({color:lin(MC[k][0]),metalness:MC[k][1],roughness:MC[k][2],envMapIntensity:1});
M.conc=new T.MeshStandardMaterial({color:lin(0x9fb3cc),metalness:0,roughness:.9,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide});
M.concE=new T.LineBasicMaterial({color:0x5aa9ff,transparent:true,opacity:.5});
const V=(x,y,z)=>new T.Vector3(x,y,z),o=new T.Object3D(),G={cyl:new T.CylinderGeometry(1,1,1,10,1).rotateX(Math.PI/2).translate(0,0,.5),sph:new T.SphereGeometry(1,10,8),box:new T.BoxGeometry(1,1,1),box2:new T.BoxGeometry(1,1,1).translate(0,0,.5)};
let L,lay;/* L: layers [{m:{key:[matrices]},}] */
const put=(g,m)=>{o.updateMatrix();const k=g+'|'+m;(lay.m[k]||(lay.m[k]=[])).push(o.matrix.clone())};
const seg=(m,r,a,b,g='cyl')=>{a=V(...a);b=V(...b);const d=a.distanceTo(b);if(d<1e-3)return;o.position.copy(a);o.up.set(0,1,0);if(Math.abs(b.y-a.y)>d*.99)o.up.set(0,0,1);o.lookAt(b);o.scale.set(r,r,d);put(g,m)};
const bar=(m,r,pts)=>{for(let i=0;i<pts.length-1;i++)seg(m,r,pts[i],pts[i+1]);for(let i=1;i<pts.length-1;i++){o.position.set(...pts[i]);o.rotation.set(0,0,0);o.scale.set(r,r,r);put('sph',m)}};
const blk=(m,x,y,z,a,b,c)=>{o.up.set(0,1,0);o.position.set(x,y,z);o.rotation.set(0,0,0);o.scale.set(a,b,c);put('box',m)};
let GH=[];const ghost=(x,y,z,a,b,c)=>GH.push([x,y,z,a,b,c]);
const layer=(name)=>{lay={n:name,m:{}};L.push(lay)};
/* closed link with 135° hooks, in plane at height y, around rectangle w×d centred cx,cz */
const link=(m,r,cx,y,cz,w,d,hook=.12)=>{const a=w/2,b=d/2;bar(m,r,[[cx-a+hook*.7,y,cz-b+hook*.7],[cx-a,y,cz-b],[cx+a,y,cz-b],[cx+a,y,cz+b],[cx-a,y,cz+b],[cx-a,y,cz-b+.02],[cx-a+hook*.7,y,cz-b+hook*.7+.02]])};
const vlink=(m,r,x,cy,cz,h,d)=>{const a=h/2,b=d/2;bar(m,r,[[x,cy-a,cz-b+.1],[x,cy-a,cz-b],[x,cy+a,cz-b],[x,cy+a,cz+b],[x,cy-a,cz+b],[x,cy-a,cz-b+.02],[x,cy-a+.08,cz-b+.1]])};
const B={
column(){/* pad footing + column cage, UK/EU */
 layer('Pad footing — bottom mat, T16 @ 200 both ways');const F=2.4,ft=.6,c=.06;for(let x=-F/2+.12;x<=F/2-.1;x+=.2)bar('bar',.016,[[x,ft-.15,-F/2+c],[x,c,-F/2+c],[x,c,F/2-c],[x,ft-.15,F/2-c]]);ghost(0,ft/2,0,F,ft,F);
 layer('Bottom mat — second direction');for(let z=-F/2+.12;z<=F/2-.1;z+=.2)bar('bar',.016,[[-F/2+c,ft-.15,z],[-F/2+c,c+.032,z],[F/2-c,c+.032,z],[F/2-c,ft-.15,z]]);
 layer('Starter bars, 8 H25 with L-bends');const q=.4,cc=.05,P=[];for(const s of[-1,0,1])for(const t of[-1,0,1])if(s||t)P.push([s*(q/2-cc-.012),t*(q/2-cc-.012)]);P.forEach(([x,z],i)=>{const dx=Math.sign(x)||0,dz=Math.sign(z)||0,n=Math.hypot(dx,dz)||1;bar('hi',.0125,[[x+dx/n*.45,c+.08,z+dz/n*.45],[x,c+.08,z],[x,ft+1.1,z]])});
 layer('Kicker & column links, H10 @ 150');for(let y=ft+.08;y<=ft+3.2;y+=.15)link('tie',.006,0,y,0,q-2*cc+.02,q-2*cc+.02);ghost(0,ft+1.6,0,q,3.2,q);
 layer('Column main bars, 8 H25 lapped above kicker');P.forEach(([x,z])=>{const k=.012;bar('bar',.0125,[[x+k,ft+.5,z+k],[x+k,ft+3.3,z+k]])});
 return{r:7.6,y:1.9,th:.7,path:[[5,1.2,4],[2.5,.8,2.2],[1.2,.25,1.2],[.6,1.3,.9],[.9,2.6,.9],[2.6,3.8,2.6],[5,3.2,4]],look:[[0,.6,0],[0,.3,0],[0,.4,0],[0,1.4,0],[0,2.6,0],[0,2,0],[0,1.6,0]]}},
wall(){/* RC wall with opening */
 const Lw=5,H=3.2,t=.25,c=.04,op=[1.2,2.6,0,2.2];/* x0,x1,y0,y1 */const out=(x,y)=>x>op[0]-.02&&x<op[1]+.02&&y<op[3]+.02;
 ghost(0,.2,0,Lw+.6,.4,.9);layer('Base & wall starters, H12 @ 200 each face');for(let x=-Lw/2+.1;x<=Lw/2;x+=.2)if(!out(x+Lw/2,.5))for(const z of[-t/2+c,t/2-c])bar('hi',.006,[[x,.06,z*3.2],[x,.06,z],[x,.95,z]]);
 layer('Vertical bars, H12 @ 200 both faces');for(let x=-Lw/2+.1;x<=Lw/2;x+=.2)for(const z of[-t/2+c,t/2-c]){const X=x+Lw/2;if(X>op[0]&&X<op[1]){bar('bar',.006,[[x,op[3]+.4,z],[x,H+.4,z]])}else bar('bar',.006,[[x,.4,z],[x,H+.4,z]])}ghost(0,.4+H/2,0,Lw,H,t);
 layer('Horizontal bars, H10 @ 200 both faces');for(let y=.55;y<=H+.3;y+=.2)for(const z of[-t/2+c+.014,t/2-c-.014]){if(y-.4<op[3]){bar('bar',.005,[[-Lw/2+.05,y,z],[op[0]-Lw/2-.05,y,z]]);bar('bar',.005,[[op[1]-Lw/2+.05,y,z],[Lw/2-.05,y,z]])}else bar('bar',.005,[[-Lw/2+.05,y,z],[Lw/2-.05,y,z]])}
 layer('U-bars at wall ends, H10 @ 200');for(let y=.55;y<=H+.3;y+=.2)for(const s of[-1,1]){const x=s*(Lw/2-.04);bar('tie',.005,[[x-s*.5,y+.01,-t/2+c+.03],[x,y+.01,-t/2+c+.03],[x,y+.01,t/2-c-.03],[x-s*.5,y+.01,t/2-c-.03]])}
 layer('Opening trimmers & diagonal bars, 2 H16');const x0=op[0]-Lw/2,x1=op[1]-Lw/2,y1=op[3]+.4;for(const z of[-t/2+c+.03,t/2-c-.03]){bar('hi',.008,[[x0-.6,y1+.1,z],[x1+.6,y1+.1,z]]);for(const x of[x0-.08,x1+.08])bar('hi',.008,[[x,.5,z],[x,y1+.7,z]]);bar('hi',.008,[[x0-.5,y1-.2,z],[x0+.3,y1+.6,z]]);bar('hi',.008,[[x1+.5,y1-.2,z],[x1-.3,y1+.6,z]])}
 return{r:7.5,y:1.8,th:.55,path:[[6,2,6],[2.6,1.3,2.8],[0,1.2,2.2],[-1.4,.9,1.1],[-.6,1.9,-1.6],[2.5,2.6,-5],[6.5,3,-1]],look:[[0,1.6,0],[0.6,1.4,0],[0.7,1.6,0],[0.7,1.4,0],[0.7,1.6,0],[0,1.8,0],[0,1.8,0]]}},
beam(){/* RC beam between columns */
 const Lb=6,b=.3,h=.6,c=.04,y0=2.8;ghost(0,y0,0,Lb+.8,h,b);for(const s of[-1,1])ghost(s*(Lb/2+.2),y0/2+.15,0,.4,y0+.9,.4);
 layer('Bottom bars, 3 H25 with end anchorage');for(const z of[-.09,0,.09])bar('bar',.0125,[[-Lb/2-.15,y0-h/2+c+.35,z],[-Lb/2-.15,y0-h/2+c+.012,z],[Lb/2+.15,y0-h/2+c+.012,z],[Lb/2+.15,y0-h/2+c+.35,z]]);
 layer('Links, H10 @ 100 at supports, @ 200 midspan');for(let x=-Lb/2+.05;x<=Lb/2-.04;x+=Math.abs(x)>Lb/2-1?.1:.2)vlink('tie',.005,x,y0,0,h-2*c,b-2*c);
 layer('Top bars, 2 H20 + hogging bars over supports');for(const z of[-.1,.1])bar('bar',.01,[[-Lb/2-.15,y0+h/2-c-.3,z],[-Lb/2-.15,y0+h/2-c-.01,z],[Lb/2+.15,y0+h/2-c-.01,z],[Lb/2+.15,y0+h/2-c-.3,z]]);for(const s of[-1,1])bar('hi',.01,[[s*(Lb/2+.15),y0+h/2-c-.3,0],[s*(Lb/2+.15),y0+h/2-c-.03,0],[s*(Lb/2-1.6),y0+h/2-c-.03,0]]);
 layer('Side lacer bars, 2 H12');for(const z of[-b/2+c+.006,b/2-c-.006])bar('bar',.006,[[-Lb/2,y0,z],[Lb/2,y0,z]]);
 return{r:6.4,y:2.2,th:.9,path:[[7,3.5,5],[3.2,2.9,1.2],[1.5,2.7,.8],[-1,2.7,.6],[-2.6,2.9,.5],[-5,3.8,4],[-6,4,7]],look:[[0,2.7,0],[2,2.75,0],[0,2.8,0],[-2,2.8,0],[-3,2.8,0],[0,2.6,0],[0,2.6,0]]}},
pilecap(){/* 4-pile cap, US style */
 const A=2.6,ht=1.1,c=.08;for(const x of[-.8,.8])for(const z of[-.8,.8]){o.up.set(0,1,0);o.position.set(x,-3,z);o.rotation.set(0,0,0);o.scale.set(.22,3.1,.22);o.updateMatrix();}
 layer('Piles & cut-off level');for(const x of[-.8,.8])for(const z of[-.8,.8]){seg('pile',.2,[x,-3,z],[x,.1,z]);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;seg('bar',.008,[x+Math.cos(a)*.13,-1.4,z+Math.sin(a)*.13],[x+Math.cos(a)*.13,.75,z+Math.sin(a)*.13])}}ghost(0,ht/2,0,A,ht,A);
 layer('Bottom mat, #9 @ 6" each way with hooks');for(let x=-A/2+.15;x<=A/2-.1;x+=.15)bar('bar',.0143,[[x,.6,-A/2+c],[x,.18,-A/2+c],[x,.18,A/2-c],[x,.6,A/2-c]]);
 layer('Bottom mat — second layer');for(let z=-A/2+.15;z<=A/2-.1;z+=.15)bar('bar',.0143,[[-A/2+c,.6,z],[-A/2+c,.21,z],[A/2-c,.21,z],[A/2-c,.6,z]]);
 layer('Side lacers & standees');for(let y=.4;y<=ht-.2;y+=.25)link('tie',.008,0,y,0,A-2*c-.04,A-2*c-.04,.3);for(const x of[-.6,.6])for(const z of[-.6,.6])bar('tie',.008,[[x-.2,.25,z],[x,.25,z],[x,ht-.15,z],[x+.3,ht-.15,z]]);
 layer('Top mat, #6 @ 12" each way');for(let x=-A/2+.2;x<=A/2-.15;x+=.3)bar('bar',.0095,[[x,ht-c,-A/2+c],[x,ht-c,A/2-c]]);for(let z=-A/2+.2;z<=A/2-.15;z+=.3)bar('bar',.0095,[[-A/2+c,ht-c-.02,z],[A/2-c,ht-c-.02,z]]);
 layer('Pedestal dowels, 12 #8 + ties');const P=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2;P.push([Math.cos(a),Math.sin(a)])}P.forEach(([a,b])=>{const x=Math.sign(a)*Math.min(Math.abs(a)*1.4,1)*.22,z=Math.sign(b)*Math.min(Math.abs(b)*1.4,1)*.22;bar('hi',.0127,[[x*2.2,.26,z*2.2],[x,.26,z],[x,ht+1.2,z]])});for(let y=ht+.1;y<=ht+1.1;y+=.15)link('tie',.006,0,y,0,.5,.5);ghost(0,ht+.6,0,.6,1.2,.6);
 return{r:7.4,y:.4,th:.8,path:[[5.5,2.2,5],[2.6,.2,2.2],[1.4,-1.2,1.3],[0,-.6,1.6],[-1.3,.5,1.2],[-2.5,2.2,2.6],[-5,2.8,4.5]],look:[[0,.4,0],[0,.2,0],[0,-.6,0],[0,.3,0],[0,.6,0],[0,.8,0],[0,.6,0]]}},
slab(){/* flat slab with opening */
 const W=7,D=5,t=.25,c=.03,y0=3,op=[.8,2,-.8,.4];const inO=(x,z)=>x>op[0]&&x<op[1]&&z>op[2]&&z<op[3];ghost(0,y0,0,W,t,D);for(const x of[-W/2+.3,W/2-.3])for(const z of[-D/2+.3,D/2-.3])ghost(x,y0/2-.06,z,.4,y0-.12,.4);
 layer('Bottom mat, T12 @ 200 B1');for(let x=-W/2+.1;x<=W/2-.05;x+=.2){if(x>op[0]-.05&&x<op[1]+.05){bar('bar',.006,[[x,y0-t/2+c,-D/2+.05],[x,y0-t/2+c,op[2]-.05]]);bar('bar',.006,[[x,y0-t/2+c,op[3]+.05],[x,y0-t/2+c,D/2-.05]])}else bar('bar',.006,[[x,y0-t/2+c,-D/2+.05],[x,y0-t/2+c,D/2-.05]])}
 layer('Bottom mat, T12 @ 200 B2');for(let z=-D/2+.1;z<=D/2-.05;z+=.2){if(z>op[2]-.05&&z<op[3]+.05){bar('bar',.006,[[-W/2+.05,y0-t/2+c+.012,z],[op[0]-.05,y0-t/2+c+.012,z]]);bar('bar',.006,[[op[1]+.05,y0-t/2+c+.012,z],[W/2-.05,y0-t/2+c+.012,z]])}else bar('bar',.006,[[-W/2+.05,y0-t/2+c+.012,z],[W/2-.05,y0-t/2+c+.012,z]])}
 layer('Chairs & opening trimmers, 2 T16 each side');for(let x=-W/2+.5;x<W/2;x+=1)for(let z=-D/2+.5;z<D/2;z+=1)if(!inO(x,z))bar('tie',.005,[[x-.15,y0-t/2+c+.02,z],[x-.05,y0+t/2-c-.03,z],[x+.05,y0+t/2-c-.03,z],[x+.15,y0-t/2+c+.02,z]]);for(const x of[op[0]-.1,op[1]+.1])bar('hi',.008,[[x,y0-t/2+c+.03,op[2]-.7],[x,y0-t/2+c+.03,op[3]+.7]]);for(const z of[op[2]-.1,op[3]+.1])bar('hi',.008,[[op[0]-.7,y0-t/2+c+.045,z],[op[1]+.7,y0-t/2+c+.045,z]]);
 layer('Top mat over columns, T16 @ 150');for(const cx of[-W/2+.3,W/2-.3])for(const cz of[-D/2+.3,D/2-.3]){for(let i=-4;i<=4;i++){const x=cx+i*.15,z=cz+i*.15;if(Math.abs(x)<W/2-.04)bar('bar',.008,[[x,y0+t/2-c,cz-1.1],[x,y0+t/2-c,cz+1.1]].map(p=>[p[0],p[1],Math.max(-D/2+.05,Math.min(D/2-.05,p[2]))]));if(Math.abs(z)<D/2-.04)bar('bar',.008,[[cx-1.1,y0+t/2-c-.016,z],[cx+1.1,y0+t/2-c-.016,z]].map(p=>[Math.max(-W/2+.05,Math.min(W/2-.05,p[0])),p[1],p[2]]))}}
 return{r:8.2,y:2.4,th:.65,path:[[8,6,6],[3,4.2,3],[1.4,3.6,1.6],[1.4,3.4,-1.2],[-1.5,3.5,-1.6],[-4,3.3,-1.8],[-7,5.5,4]],look:[[0,3,0],[1,3,0],[1.4,3,-.2],[1.2,3,0],[-2,3,0],[-3.2,3,-2.2],[0,3,0]]}},
portal(){/* steel portal-frame building (from the UK steel GA sample) */
 const Lb=36,S=12,ht=6,ap=1.6,bays=6;const xs=[];for(let i=0;i<=bays;i++)xs.push(-Lb/2+i*Lb/bays);
 layer('Holding-down bolts & base plates');for(const x of xs)for(const z of[-S/2,S/2]){blk('blue',x,.03,z,.45,.06,.45);for(const a of[-.12,.12])for(const b of[-.12,.12])seg('bar',.012,[x+a,-.5,z+b],[x+a,.15,z+b])}
 layer('Columns, UB sections');for(const x of xs)for(const z of[-S/2,S/2])blk('steel',x,ht/2,z,.3,ht,.2);
 layer('Rafters & haunches');for(const x of xs){for(const s of[-1,1]){seg('blue',.13,[x,ht,s*S/2],[x,ht+ap,0],'cyl')}}
 layer('Purlins & eaves beams');for(let i=0;i<=5;i++){const t=i/5;for(const s of[-1,1])seg('steel',.04,[-Lb/2,ht+ap*t+.15,s*S/2*(1-t)],[Lb/2,ht+ap*t+.15,s*S/2*(1-t)])}
 layer('Wall & roof bracing');for(const z of[-S/2,S/2])for(const[a,b]of[[0,1],[bays-1,bays]]){seg('hi',.03,[xs[a],0,z],[xs[b],ht,z]);seg('hi',.03,[xs[b],0,z],[xs[a],ht,z])}for(const[a,b]of[[0,1],[bays-1,bays]])for(const s of[-1,1]){seg('hi',.03,[xs[a],ht,s*S/2],[xs[b],ht+ap,0]);seg('hi',.03,[xs[b],ht,s*S/2],[xs[a],ht+ap,0])}
 return{r:34,y:4,th:.8,path:[[38,10,30],[22,4,12],[8,2.2,3],[-6,2,0],[-16,2.4,-2],[-24,6,-14],[-40,14,-24]],look:[[0,4,0],[8,3,2],[0,3,0],[-10,3,0],[-20,3,0],[0,5,0],[0,4,0]]}},
stair(){/* dog-leg stair: waist slab, landing, starter & nosing bars */
 const W=1.2,n=9,rs=.18,gd=.27,t=.18,c=.03,run=n*gd,rise=n*rs,ang=Math.atan2(rise,run),cs=Math.cos(ang),sn=Math.sin(ang);
 const P=(s,o)=>[s*cs-o*sn,s*sn+o*cs];/* s along slope, o normal (up) */const L=Math.hypot(run,rise);
 ghost(-.35,.15,0,.7,.3,W+.4);ghost(run+.6,rise-t/2+.05,0,1.2,t,W);
 layer('Base & starter bars from the slab');for(let z=-W/2+.08;z<=W/2-.05;z+=.15)bar('hi',.006,[[-.6,.06,z],[0,.06,z],[.35,.06+.35*Math.tan(ang)+.02,z]]);
 layer('Main bars along the waist, 15M @ 150');for(let z=-W/2+.08;z<=W/2-.05;z+=.15){const a=P(0,c),b=P(L,c);bar('bar',.008,[[a[0],a[1]+.05,z],[b[0],b[1]+.05,z],[run+1.15,rise-t+c+.05,z],[run+1.15,rise-c,z]])}
 layer('Distribution bars, 10M @ 300');for(let s=.15;s<L;s+=.3){const p=P(s,c+.02);bar('tie',.0055,[[p[0],p[1]+.05,-W/2+.05],[p[0],p[1]+.05,W/2-.05]])}for(let x=run+.1;x<run+1.15;x+=.3)bar('tie',.0055,[[x,rise-t+c+.07,-W/2+.05],[x,rise-t+c+.07,W/2-.05]]);
 layer('Steps — nosing bars & links');for(let i=0;i<n;i++){const x=i*gd,y=(i+1)*rs;bar('hi',.006,[[x+.02,y-.03+.05,-W/2+.05],[x+.02,y-.03+.05,W/2-.05]]);for(const z of[-W/2+.12,W/2-.12])bar('tie',.005,[[x+.03,y-.03+.05,z],[x+gd*.9,(i+1)*rs-.03+.05-rs*.3,z]])}
 layer('Landing top mat, 15M @ 200');for(let z=-W/2+.08;z<=W/2-.05;z+=.2)bar('bar',.008,[[run-.6,rise-c,z],[run+1.15,rise-c,z]]);for(let x=run-.5;x<run+1.15;x+=.2)bar('bar',.008,[[x,rise-c-.016,-W/2+.05],[x,rise-c-.016,W/2-.05]]);
 for(let i=0;i<n;i++)ghost(i*gd+gd/2,(i+.5)*rs+.05,0,gd,rs,W);
 return{r:6.8,y:.9,th:.35,path:[[4.5,2.4,4],[1.6,1.2,1.8],[.6,.9,.9],[1.4,1.4,-.2],[2.4,2.2,-.9],[3.6,2.6,-1.6],[1,3.4,-4]],look:[[1.4,.9,0],[1.2,.8,0],[1.6,1,0],[2.2,1.4,0],[3,1.6,0],[2,1.2,0],[1.4,1,0]]}},
frame(){/* multi-storey steel office frame with metal deck */
 const X=[-12,-6,0,6,12],Z=[-7.5,0,7.5],N=5,h=4;
 layer('Anchor bolts & base plates');X.forEach(x=>Z.forEach(z=>{blk('blue',x,.03,z,.5,.06,.5);for(const a of[-.15,.15])for(const b of[-.15,.15])seg('bar',.015,[x+a,-.6,z+b],[x+a,.12,z+b])}));
 layer('Columns, spliced every two storeys');X.forEach(x=>Z.forEach(z=>blk('steel',x,N*h/2,z,.32,N*h,.32)));
 layer('Primary beams');for(let f=1;f<=N;f++)X.forEach(x=>blk('blue',x,f*h-.22,0,.18,.42,15));
 layer('Secondary beams');for(let f=1;f<=N;f++)for(let i=0;i<X.length-1;i++)for(let z=-7.5;z<=7.5;z+=2.5)blk('steel',X[i]+3,f*h-.16,z,5.7,.3,.14);
 layer('Vertical bracing & composite deck');for(const x of[-12,12])for(let f=0;f<N;f++){seg('hi',.06,[x,f*h,-7.5],[x,(f+1)*h-.3,0]);seg('hi',.06,[x,f*h,7.5],[x,(f+1)*h-.3,0])}for(let f=1;f<N;f++)blk('deck',0,f*h+.06,0,24.3,.12,15.3);
 return{r:46,y:9,th:.75,path:[[30,8,24],[14,2.2,9],[4,2,4],[-3,6,3],[-8,10,2],[-4,14,-4],[20,24,-26]],look:[[0,7,0],[4,2,0],[-4,2.4,0],[-8,6,0],[-12,10,0],[0,15,0],[0,8,0]]}},
};
const C={};let cur,th=.7,ph=1.15,zoom=1,drag=null,vt=0,vp=0,mode='spin',walkT=0,raf=0,last=0,vis=false,step=0,stepT=0,ghostOn=true;
function build(k){if(C[k])return C[k];L=[];GH=[];const m=B[k](),g=new T.Group();m.layers=L.map(l=>{const lg=new T.Group();for(const q in l.m){const[gn,mn]=q.split('|'),a=l.m[q],I=new T.InstancedMesh(G[gn],M[mn],a.length);a.forEach((x,i)=>I.setMatrixAt(i,x));I.frustumCulled=false;lg.add(I)}g.add(lg);return{n:l.n,g:lg}});
 const gg=new T.Group();GH.forEach(([x,y,z,a,b,c])=>{const b2=new T.Mesh(G.box,M.conc);b2.position.set(x,y,z);b2.scale.set(a,b,c);gg.add(b2);const e=new T.LineSegments(new T.EdgesGeometry(G.box),M.concE);e.position.copy(b2.position);e.scale.copy(b2.scale);gg.add(e)});g.add(gg);m.ghost=gg;m.g=g;
 m.pc=new T.CatmullRomCurve3(m.path.map(p=>V(...p)));m.lc=new T.CatmullRomCurve3(m.look.map(p=>V(...p)));return C[k]=m}
const cam=V(0,1,0),pp=V(),ll=V();
function setStep(n){step=n;stepT=0;cur.layers.forEach((l,i)=>{l.g.visible=i<=n;l.g.position.y=0});onMode(mode,cur.layers[Math.min(n,cur.layers.length-1)].n,n,cur.layers.length)}
function show(k){if(cur)S.remove(cur.g);cur=build(k);S.add(cur.g);cur.ghost.visible=ghostOn;th=cur.th;ph=1.12;zoom=1;mode='spin';gh.position.y=k=='pilecap'?-3.05:0;S.fog.near=cur.r*.9;S.fog.far=cur.r*3;const r=cur.r*Math.max(1,1.1/K.aspect);K.position.set(r*Math.sin(ph)*Math.sin(th-.6),cur.y+r*Math.cos(ph),r*Math.sin(ph)*Math.cos(th-.6));cam.set(0,cur.y,0);setStep(reduce?cur.layers.length-1:0);wake()}
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;R.setSize(w,h,false);K.aspect=w/h;K.updateProjectionMatrix()}
const K=new T.PerspectiveCamera(42,1,.05,400);
function frame(t){raf=0;if(!vis||!cur)return;const dt=Math.min(.05,(t-last)/1e3||.016);last=t;
 if(step<cur.layers.length){stepT+=dt;const lg=cur.layers[step].g,e=Math.min(1,stepT/.7);lg.position.y=(1-(1-e)*(1-e)*(1-e))*0+(1-e)*(1-e)*cur.r*.12;if(stepT>1.25&&step<cur.layers.length-1)setStep(step+1)}
 if(mode=='walk'){walkT+=dt/22;if(walkT>=1){th=Math.atan2(K.position.x,K.position.z);mode='spin';onMode(mode)}else{const u=walkT*walkT*(3-2*walkT)*.5+walkT*.5;cur.pc.getPoint(u,pp);cur.lc.getPoint(u,ll);const s=Math.min(1,dt*3);K.position.lerp(pp,s);cam.lerp(ll,s);K.lookAt(cam)}}
 else{if(!drag){th+=vt*dt;ph+=vp*dt;vt+=((reduce?0:.14)-vt)*Math.min(1,dt*2);vp*=1-Math.min(1,dt*4)}ph=Math.max(.3,Math.min(1.52,ph));const r=cur.r*zoom*Math.max(1,1.1/K.aspect);pp.set(r*Math.sin(ph)*Math.sin(th),cur.y+r*Math.cos(ph),r*Math.sin(ph)*Math.cos(th));ll.set(0,cur.y,0);const s=Math.min(1,dt*(drag?18:6));K.position.lerp(pp,s);cam.lerp(ll,s);K.lookAt(cam)}
 R.render(S,K);wake()}
const wake=()=>{if(!raf&&vis)raf=requestAnimationFrame(frame)};
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);if(mode=='walk'){th=Math.atan2(K.position.x,K.position.z);mode='spin';onMode(mode)}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag={x:e.clientX,y:e.clientY};th-=dx*.007;ph-=dy*.005;vt=-dx*.18;vp=-dy*.08});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>drag=null);
cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom=Math.max(.45,Math.min(1.6,zoom*(e.deltaY>0?1.08:.93)))},{passive:false});
cv.addEventListener('keydown',e=>{const k={ArrowLeft:-.18,ArrowRight:.18}[e.key];if(k){th+=k;e.preventDefault()}});
new ResizeObserver(size).observe(cv);size();new IntersectionObserver(e=>{vis=e[0].isIntersecting;last=performance.now();wake()}).observe(cv);
return{show,walk:()=>{mode=mode=='walk'?'spin':'walk';walkT=0;onMode(mode)},replay:()=>setStep(0),ghost:()=>{ghostOn=!ghostOn;cur.ghost.visible=ghostOn;return ghostOn},zoom:f=>zoom=Math.max(.45,Math.min(1.6,zoom*f)),seek:(m,t,s)=>{setStep(cur.layers.length-1);stepT=9;mode=m;walkT=t||0}}}
