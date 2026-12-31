import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

// المشهد نفسه (الحبة، الطحنة، السكب، الكاسة). بيشتغل بخيط لحاله (worker) عشان الصفحة ما تعلّق أبدًا، وscene.js بيشغّله.
// `s` is the scroll position measured in panels: 0 real footage (img/hero.mp4), 1 bean, 2 crack, 3 pour, 4 cup ready.
// env: { w, h, dpr, iw, calm, base } from the page. Returns { size(w,h), set({goal,shown,mx,my}) }.
export function start(canvas, env, onFrame) {
const calm = env.calm, phone = env.iw < 820;
const sheet = (w,h) => { if (typeof document === 'undefined') return new OffscreenCanvas(w,h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

const clamp = (x,a=0,b=1) => Math.min(b, Math.max(a, x));
const ease = (a,b,x) => { x = clamp((x-a)/(b-a)); return x*x*(3-2*x); };
const mix = (a,b,t) => a+(b-a)*t;
let seed = 7; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;

const renderer = new T.WebGLRenderer({ canvas, alpha:true, antialias:true, powerPreference:'high-performance' });
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
const scene = new T.Scene();
const DIST = 13, camera = new T.PerspectiveCamera(26, 1, .1, 60);
camera.position.z = DIST;

// Studio: softboxes baked into an environment map, so the gold has something to reflect.
{
  const st = new T.Scene(); st.background = new T.Color(0x1a1410);
  const box = (c,i,x,y,z,w,h) => { const m = new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({ color:new T.Color(c).multiplyScalar(i), side:T.DoubleSide })); m.position.set(x,y,z); m.lookAt(0,0,0); st.add(m); };
  box(0xfff1dc, 9, -6, 5, 5, 5, 7); box(0xffffff, 5, 7, 2, 4, 1.6, 9); box(0xffd9a0, 4, 0, 9, -2, 10, 3);
  box(0xffe9cf, 1.6, 0, -8, 3, 12, 5); box(0xffffff, 3, -8, 0, -4, 2, 8); box(0xfff6e8, 1.1, 1, 1, 10, 6, 6);
  const pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(st, .03).texture;
}
const key = new T.DirectionalLight(0xfff0da, 2.6); key.position.set(-4,6,6); scene.add(key);
const rim = new T.DirectionalLight(0xffc98a, 1.6); rim.position.set(6,1,-3); scene.add(rim);

// ---------- textures ----------
const noiseTex = (w,h,cells,oct,fn) => {
  const lat = Array.from({length:4096}, rnd), hash = (x,y,p,o) => lat[(((x%p)+p)%p*57 + y*131 + o*977) & 4095];
  const n = (u,v) => { let a=.5, t=0, f=cells; for (let o=0;o<oct;o++) { const x=u*f, y=v*f*h/w, xi=Math.floor(x), yi=Math.floor(y), fx=x-xi, fy=y-yi, sx=fx*fx*(3-2*fx), sy=fy*fy*(3-2*fy);
    t += a*mix(mix(hash(xi,yi,f,o),hash(xi+1,yi,f,o),sx), mix(hash(xi,yi+1,f,o),hash(xi+1,yi+1,f,o),sx), sy); a*=.5; f*=2; } return t; };
  const c = sheet(w,h), g=c.getContext('2d'), im=g.createImageData(w,h);
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) { const k=fn(n(x/w,y/h))*255, i=(y*w+x)*4; im.data[i]=im.data[i+1]=im.data[i+2]=k; im.data[i+3]=255; }
  g.putImageData(im,0,0); const t=new T.CanvasTexture(c); t.wrapS=T.RepeatWrapping; t.anisotropy=8; return t;
};
const bump = noiseTex(phone?512:1024,phone?256:512,14,phone?4:5, v => { const r = 1-Math.abs(v*2-1); return clamp(.25*v + .75*r*r); });
const tone = noiseTex(512,256,8,4, v => clamp(.74 + (v-.48)*.6)); tone.colorSpace = T.SRGBColorSpace;
const blob = (stops) => { const c=sheet(256,256), g=c.getContext('2d'), r=g.createRadialGradient(128,128,0,128,128,128); stops.forEach(([o,k])=>r.addColorStop(o,k)); g.fillStyle=r; g.fillRect(0,0,256,256); return new T.CanvasTexture(c); };

// ---------- bean ----------
const smooth = (a,b,x) => ease(a,b,x);
function shape(phi, th) {
  const x0=-Math.cos(phi)*Math.sin(th), y0=Math.cos(th), z0=Math.sin(phi)*Math.sin(th);
  let x=x0*.9*(1+.03*Math.sin(y0*2.2+.6)), y=y0*1.14, z=z0*(z0>0?.36:.7), groove=0;
  if (z0>0) {
    const xc=.085*Math.sin(y*2.7), d=x-xc, env=smooth(.03,.3,z0);
    const w=.03+.026*(1-Math.abs(y0));
    groove=Math.exp(-(d*d)/(w*w))*env;
    z += .05*Math.exp(-(((Math.abs(d)-.16)/.2)**2))*env - .2*groove;
  }
  return [x,y,z,groove];
}
function half(p0, NU=phone?96:170, NV=phone?124:220) {
  const pos=[], nor=[], uv=[], col=[], idx=[], e=1e-3;
  const a=new T.Vector3(), b=new T.Vector3();
  for (let j=0;j<=NV;j++) for (let i=0;i<=NU;i++) {
    const q=p0>0?(i/NU)**1.8:1-(1-i/NU)**1.8, ph=p0+Math.PI*q, th=clamp(Math.PI*j/NV,.004,Math.PI-.004), p=shape(ph,th);
    const pu=shape(ph+e,th), mu=shape(ph-e,th), pv=shape(ph,th+e), mv=shape(ph,th-e);
    a.set(pv[0]-mv[0],pv[1]-mv[1],pv[2]-mv[2]); b.set(pu[0]-mu[0],pu[1]-mu[1],pu[2]-mu[2]); a.cross(b).normalize();
    pos.push(p[0],p[1],p[2]); nor.push(a.x,a.y,a.z); uv.push(ph/(2*Math.PI)*2, j/NV);
    const g=p[3], lit=g>.55?mix(.55,1.5,(g-.55)/.45):mix(1,.55,g/.55); col.push(lit*1.03,lit*.98,lit*.9);
  }
  for (let j=0;j<NV;j++) for (let i=0;i<NU;i++) { const A=j*(NU+1)+i+1,B=A-1,C=B+NU+1,D=C+1; idx.push(A,B,D,B,C,D); }
  const g=new T.BufferGeometry(); g.setIndex(idx);
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3)); g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2)); g.setAttribute('color',new T.Float32BufferAttribute(col,3)); return g;
}
const skin = new T.MeshPhysicalMaterial({ vertexColors:true, map:tone, bumpMap:bump, bumpScale:1.7, roughness:.6, envMapIntensity:.55, clearcoat:.2, clearcoatRoughness:.5 });
const flesh = new T.MeshStandardMaterial({ map:tone, bumpMap:bump, bumpScale:5, roughness:.85, side:T.DoubleSide });
const bean = new T.Group(), halves = [Math.PI/2, -Math.PI/2].map(p0 => {
  const g=new T.Group(); g.add(new T.Mesh(half(p0),skin));
  const pts=[]; for (let j=0;j<=60;j++) { const p=shape(Math.PI/2,Math.PI*j/60); pts.push(new T.Vector2(p[2],p[1])); } for (let j=60;j>=0;j--) { const p=shape(3*Math.PI/2,Math.PI*j/60); pts.push(new T.Vector2(p[2],p[1])); }
  const cap=new T.Mesh(new T.ShapeGeometry(new T.Shape(pts)),flesh); cap.geometry.rotateY(-Math.PI/2); g.add(cap); bean.add(g); return g;
});
scene.add(bean);
// loose beans drifting around the scene, as on Marouf's own pages
const LOOSE = phone ? 22 : 44, looseMat = new T.MeshPhysicalMaterial({ color:0x4a2814, vertexColors:true, map:tone, roughness:.52, clearcoat:.25, clearcoatRoughness:.45, envMapIntensity:.6 });
const loose = [Math.PI/2,-Math.PI/2].map(p => { const m=new T.InstancedMesh(half(p,22,30),looseMat,LOOSE); m.frustumCulled=false; scene.add(m); return m; });
const drift = Array.from({length:LOOSE}, () => ({ x:rnd()*2-1, y:rnd(), z:-4.5+rnd()*6.2, r:rnd()*6.283, q:rnd()*6.283, w:.15+rnd()*.4, k:.13+rnd()*.13 }));
const roasts = ['#8f9c62','#b9813f','#74401f','#43220f'].map(c => new T.Color(c));
const roastAt = (r,out) => { const i=Math.min(2,Math.floor(r)); return out.copy(roasts[i]).lerp(roasts[i+1], r-i); };

// ---------- grounds ----------
const N = phone ? 420 : 1200;
const chip = new T.SphereGeometry(1,9,7); { const p=chip.attributes.position, q=new T.Vector3(); for (let i=0;i<p.count;i++) { q.fromBufferAttribute(p,i); const k=1+.24*Math.sin(q.x*5+1)*Math.sin(q.y*4.3)+.16*Math.sin(q.z*7+q.x*3); p.setXYZ(i,q.x*k*1.25,q.y*k*.72,q.z*k); } chip.computeVertexNormals(); }
const grounds = new T.InstancedMesh(chip, new T.MeshStandardMaterial({ roughness:.88, envMapIntensity:.6 }), N); grounds.frustumCulled=false; scene.add(grounds);
const bits = Array.from({length:N}, (_,i) => {
  const th=Math.acos(2*rnd()-1), ph=rnd()*6.283, d=new T.Vector3(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph));
  grounds.setColorAt(i,new T.Color().setHSL(.045+rnd()*.025,.62,.035+rnd()**2*.1));
  return { d, r:.5+rnd()**1.6*2.7, k:.011+rnd()**4*.058, t:rnd(), a:rnd()*6.283, w:rnd()*4-2 };
});


// ---------- Marouf's black cup ----------
const lathe = (pts,mat) => new T.Mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(q[0],q[1])),96),mat);
function taper(pts, rad, seg=60, ov=1) {
  const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))), g=new T.TubeGeometry(c,seg,1,18,false), P=g.attributes.position, v=new T.Vector3(), o=new T.Vector3();
  for (let i=0;i<=seg;i++) { c.getPointAt(i/seg,o); const r=rad(i/seg); for (let j=0;j<=18;j++) { const k=i*19+j; v.fromBufferAttribute(P,k).sub(o); v.z*=ov; v.multiplyScalar(r).add(o); P.setXYZ(k,v.x,v.y,v.z); } }
  g.computeVertexNormals(); return g;
}
const paper = new T.MeshPhysicalMaterial({ color:0x15120f, roughness:.4, clearcoat:.35, clearcoatRoughness:.35, envMapIntensity:1.1 }), white = new T.MeshPhysicalMaterial({ color:0xfffaf3, roughness:.3, clearcoat:.6, side:T.DoubleSide });
const wall = y => mix(.4,.575,(y+.72)/1.4);
const finjan = new T.Group();
finjan.add(lathe([[0,-.7],[.37,-.7],[.375,-.735],[.4,-.735],[wall(-.72),-.72],[wall(.68),.68]],paper), lathe([[wall(.68)-.004,.68],[wall(.3)-.012,.3],[wall(-.3)-.012,-.3],[wall(-.69)-.012,-.69],[0,-.69]],white));
{ const r=new T.Mesh(new T.TorusGeometry(.583,.024,16,120),white); r.rotation.x=Math.PI/2; r.position.y=.69; finjan.add(r); }
fetch(new URL('img/logo-light.png', env.base)).then(r => r.blob()).then(b => createImageBitmap(b)).then(b => { const c=sheet(b.width,b.height); c.getContext('2d').drawImage(b,0,0); const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; const y0=-.36, y1=.34, pts=Array.from({length:14},(_,i)=>{ const y=mix(y0,y1,i/13); return new T.Vector2(wall(y)+.004,y); });
  finjan.add(new T.Mesh(new T.LatheGeometry(pts,40,-.86,1.72), new T.MeshStandardMaterial({ map:t, transparent:true, roughness:.35, metalness:.2, polygonOffset:true, polygonOffsetFactor:-2 }))); dirty=true; }).catch(() => {});
const art = sheet(768,768); {
  const g=art.getContext('2d'), r=g.createRadialGradient(384,384,60,384,384,384); [[0,'#c98544'],[.6,'#b56d2e'],[.88,'#8d4a1b'],[1,'#6a3310']].forEach(q=>r.addColorStop(...q)); g.fillStyle=r; g.fillRect(0,0,768,768);
  const heart=(x,y,w,h)=>{ g.beginPath(); g.moveTo(x,y+h*.62); g.bezierCurveTo(x-w*.28,y+h*.3,x-w*.62,y+h*.02,x-w*.5,y-h*.3); g.bezierCurveTo(x-w*.4,y-h*.56,x-w*.1,y-h*.5,x,y-h*.24); g.bezierCurveTo(x+w*.1,y-h*.5,x+w*.4,y-h*.56,x+w*.5,y-h*.3); g.bezierCurveTo(x+w*.62,y+h*.02,x+w*.28,y+h*.3,x,y+h*.62); g.closePath(); };
  g.filter='blur(5px)'; g.lineCap='round'; heart(384,410,590,540); g.fillStyle='#f6dfba'; g.fill();
  for (let i=0;i<4;i++) { const q=1-i*.17; heart(384,400-i*16,540*q,490*q); g.strokeStyle='#b56d2e'; g.lineWidth=17-i*2.5; g.stroke(); heart(384,392-i*16,500*q,452*q); g.fillStyle='#fdeed3'; g.fill(); }
  heart(384,322,190,176); g.strokeStyle='#c07a3c'; g.lineWidth=9; g.stroke(); g.fillStyle='#fff5e2'; g.fill(); g.strokeStyle='#c98a4c'; g.lineWidth=7; g.beginPath(); g.moveTo(384,250); g.quadraticCurveTo(378,480,384,690); g.stroke(); g.filter='none';
}
const artT=new T.CanvasTexture(art); artT.colorSpace=T.SRGBColorSpace; artT.anisotropy=8;
const shot = blob([[0,'#4d210b'],[.72,'#6b3413'],[.93,'#a3622d'],[1,'#c48a4b']]); shot.colorSpace=T.SRGBColorSpace;
const disc = (map,o) => { const m=new T.Mesh(new T.CircleGeometry(1,72),new T.MeshPhysicalMaterial({ map, roughness:.24, clearcoat:.5, clearcoatRoughness:.2, transparent:o, envMapIntensity:.5 })); m.rotation.x=-Math.PI/2; finjan.add(m); return m; };
const coffee=disc(shot,false), latte=disc(artT,true);
const shade = new T.Mesh(new T.PlaneGeometry(2.8,.9), new T.MeshBasicMaterial({ map:blob([[0,'rgba(0,0,0,.62)'],[.45,'rgba(0,0,0,.26)'],[1,'rgba(0,0,0,0)']]), transparent:true, depthWrite:false })); shade.renderOrder=-1; scene.add(shade);
scene.add(finjan);
const mist = blob([[0,'rgba(255,255,255,.5)'],[.5,'rgba(255,255,255,.14)'],[1,'rgba(255,255,255,0)']]);
const steam = Array.from({length:9}, (_,i) => { const m=new T.Sprite(new T.SpriteMaterial({ map:mist, transparent:true, depthWrite:false, opacity:0 })); m.userData.p=i/9; finjan.add(m); return m; });

const SEG=70, stream = new T.Mesh(new T.BufferGeometry(), new T.MeshPhysicalMaterial({ color:0x7a3a10, roughness:.12, clearcoat:1, clearcoatRoughness:.04 })); stream.frustumCulled=false; scene.add(stream);

// ---------- layout and timeline ----------
// إذا الجهاز ضعيف، بنخفف دقة المشهد لحالها بدل ما يعلّق
let thrift=1, slow=0, seenF=0;
let W=1, H=1, vw=1, vh=1, tall=false, dirty=true, clear=false;
function size(w=W, h=H) {
  W=w; H=h; tall=W<=820; dirty=true;
  renderer.setPixelRatio(Math.min(env.dpr||1, tall?1.6:1.75)*thrift); renderer.setSize(W,H,false);
  camera.aspect=W/H; camera.updateProjectionMatrix();
  vh=2*Math.tan(camera.fov*Math.PI/360)*DIST; vw=vh*camera.aspect;
}
const tip=new T.Vector3(), end=new T.Vector3(), tmp=new T.Object3D(), v=new T.Vector3(), cup=new T.Vector3();
let was=0, mx=0, my=0, px=0, py=0, s=0, goal=0, shown=false, on=0, odd=0;
const next = typeof requestAnimationFrame === 'function' ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16);
const wake = () => { if (!on) { was=0; on=next(frame) || 1; } };

function frame(ms) {
  on=0; if (!shown) return;
  const gap=was ? ms-was : 16, dt=Math.min(.1,gap/1000);
  s = calm ? goal : s+(goal-s)*(1-Math.exp(-dt*9)); if (Math.abs(goal-s)<.0004) s=goal;
  const moving = s!==goal || dirty;
  // أول الصفحة فيديو، فما في إشي ينرسم: بننظّف مرة وحدة وبنوقف
  if (s<=.34 && goal<=.34) { if (!clear || dirty) { renderer.clear(); clear=true; dirty=false; onFrame(); } was=0; return; }
  on=next(frame) || 1;
  // واقف على مشهد: نص اللقطات بتكفي، والتلفون بيضل بارد
  if (!moving && (calm || (odd^=1))) return;
  was=ms; clear=dirty=false;
  if (moving && gap<250) { slow+=gap; if (++seenF===24) { const f=slow/24; slow=seenF=0; if (f>21 && thrift>.5) { thrift*=.78; size(); } } }
  const t = calm ? 0 : ms/1000; px+=(mx-px)*.06; py+=(my-py)*.06;

  const ax = tall ? 0 : -vw*.235, ay = tall ? vh*.2 : 0, k = tall ? Math.min(.8, vw/4.6) : Math.min(1.22, vw/8.2);

  // bean
  const roast=3*ease(.86,1.46,s);
  roastAt(clamp(roast,0,2.999), skin.color); flesh.color.copy(skin.color).multiplyScalar(1.25);
  skin.clearcoat=.05+.09*roast; skin.roughness=mix(.8,.56,roast/3);
  const open=ease(1.55,1.98,s), gone=ease(1.76,2.14,s), come=ease(.42,.86,s);
  bean.visible=gone<1&&come>0; bean.scale.setScalar(k*1.24*come*(1-gone)*(1+.05*roast/3));
  bean.position.set(ax, ay+Math.sin(t*.9)*.05, 0);
  bean.rotation.set(-.12+py*.35+Math.sin(s*2.4)*.22, -.16+px*.7+Math.min(s,1.5)*Math.PI*2+Math.max(0,s-1.5)*1.6+Math.sin(t*.5)*.07, .3-ease(0,1.5,s)*.55);
  halves[0].position.x=open*.75; halves[0].rotation.set(0,open*.7,-open*.55);
  halves[1].position.x=-open*.75; halves[1].rotation.set(0,-open*.7,open*.55);

  // loose beans
  const few=ease(.35,.8,s)*(1-ease(2.3,2.6,s))+ease(3.6,4,s); loose.forEach(m=>m.visible=few>.01);
  if (few>.01) { drift.forEach((d,i) => { const span=vh*1.9, y=((d.y*span+s*(1.6+d.z*.22)*vh*.8+t*.05*d.w)%span)-span/2; tmp.position.set(d.x*vw*.62,y,mix(d.z,-1.6-Math.abs(d.z)*.7,ease(3.3,3.6,s))); tmp.rotation.set(d.r+t*d.w*.5+s*2*d.w,d.q+t*d.w*.6+s*3*d.w,d.r); tmp.scale.setScalar(d.k*few*(tall?.75:1.15)); tmp.updateMatrix(); loose.forEach(m=>m.setMatrixAt(i,tmp.matrix)); }); loose.forEach(m=>m.instanceMatrix.needsUpdate=true); }

  // cup
  const inn=ease(2.24,2.72,s), sip=ease(3.4,3.92,s), out=Math.max(0,s-4);
  cup.set(ax, mix(mix(-vh*.95,ay-k*.55,inn), ay-k*(tall?.02:.12), sip), .2);
  const ck=k*mix(tall?1.85:1.7,tall?2.1:2.25,sip); finjan.position.copy(cup); finjan.position.y+=out*vh*.1; finjan.scale.setScalar(ck); finjan.visible=shade.visible=inn>0;
  shade.position.set(cup.x,finjan.position.y-ck*.76,-.8); shade.scale.setScalar(ck); shade.material.opacity=1-sip;
  finjan.rotation.set(.24+sip*.44+py*.12, (1-inn)*-4.2+px*.5+Math.sin(t*.5)*.1*sip, sip*.13);
  const level=ease(2.86,3.3,s), fy=mix(-.6,.56,level); [coffee,latte].forEach((m,i)=>{ m.position.y=fy+i*.004; m.scale.setScalar(wall(fy)-.014); }); coffee.visible=level>.01; latte.material.opacity=ease(3.14,3.36,s); latte.visible=latte.material.opacity>0;
  coffee.material.opacity=1; steam.forEach(m => { const p=(m.userData.p+t*.09)%1; m.position.set(Math.sin(p*5+m.userData.p*9)*.16*p,.75+p*1.05,0); m.scale.setScalar(.3+p*.75); m.material.opacity=.26*Math.sin(p*Math.PI)*ease(3.4,3.8,s); });

  // espresso first, then milk
  const from=ease(3.24,3.36,s), to=ease(2.76,2.88,s); stream.visible=to>0&&from<1;
  if (stream.visible) {
    finjan.updateMatrixWorld(); end.set(0,fy,0).applyMatrix4(finjan.matrixWorld); const top=vh*.62, milk=ease(3.02,3.08,s); stream.material.color.set(0x6d3210).lerp(white.color,milk);
    const pts=[]; for (let i=0;i<=12;i++) { const q=i/12; pts.push([end.x+Math.sin(q*9-t*5)*.012*k*q, mix(top,end.y,q), end.z]); }
    stream.geometry.dispose(); stream.geometry=taper(pts, q=>k*(mix(.05,.075,milk)-.022*q+.006*Math.sin(q*30-t*20)), SEG);
    const per=18*6, a=Math.floor(from*SEG), b=Math.floor(to*SEG); stream.geometry.setDrawRange(a*per,Math.max(0,b-a)*per);
  }

  // grounds
  const ex=ease(1.62,2.12,s), fall=clamp((s-2.2)/.75); grounds.visible=ex>0&&fall<1;
  if (grounds.visible) {
    bits.forEach((b,i) => {
      const f=ease(b.t*.5,b.t*.5+.5,fall), r=b.r*k*ex*1.05, a=b.a+t*.12*b.w+f*5;
      v.set(b.d.x*r*1.15+Math.sin(a)*.08, b.d.y*r*.95+Math.sin(t*.7+b.a)*.05-ex*ex*.12, b.d.z*r*.7);
      const sw=(1-f)*f*1.3; tmp.position.set(mix(ax+v.x,cup.x,f)+Math.cos(a)*sw, mix(ay+v.y,cup.y+.1,f*f), mix(v.z,cup.z,f)+Math.sin(a)*sw);
      tmp.rotation.set(a*2,a*1.3+b.w*ex*3,a); tmp.scale.setScalar(b.k*k*1.25*Math.min(1,ex*4)*(1-ease(.86,1,f))); tmp.updateMatrix(); grounds.setMatrixAt(i,tmp.matrix);
    });
    grounds.instanceMatrix.needsUpdate=true;
  }

  renderer.render(scene,camera); onFrame();
}
size(env.w, env.h);
// بنجهّز كل المواد قبل ما يوصل الزبون، عشان ما في رعشة لما كل قطعة تبين أول مرة
{ const all=[bean,finjan,grounds,shade,stream,coffee,latte,...loose]; all.forEach(o => o.visible=true); renderer.compile(scene,camera); }
return { size(w,h) { size(w,h); wake(); }, set(m) { goal=m.goal; mx=m.mx; my=m.my; if (m.jump) s=goal; const was=shown; shown=m.shown; if (shown && (!was || goal>.34 || s>.34 || !clear)) wake(); } };
}

// ---------- inside the worker ----------
if (typeof document === 'undefined') {
  let ok = false; try { ok = !!new OffscreenCanvas(1,1).getContext('webgl2'); } catch {}
  let st = null, up = false;
  self.onmessage = e => { const m = e.data; try { if (m.canvas) st = start(m.canvas, m.env, () => { if (!up) { up = true; postMessage('up'); } }); else if (st) { if (m.set) st.set(m.set); if (m.size) st.size(...m.size); } } catch { postMessage('dead'); } };
  postMessage(ok ? 'hello' : 'no');
}
