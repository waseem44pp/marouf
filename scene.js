import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';

// One scene for the whole film. `s` is the scroll position measured in panels:
// 0 emblem, 1 bean, 2 crack, 3 pour, 4 cup ready.
const canvas = document.getElementById('scene');
const film = document.getElementById('film');
const panels = [...film.querySelectorAll('.panel')];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const clamp = (x,a=0,b=1) => Math.min(b, Math.max(a, x));
const ease = (a,b,x) => { x = clamp((x-a)/(b-a)); return x*x*(3-2*x); };
const mix = (a,b,t) => a+(b-a)*t;
let seed = 7; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;

const renderer = new T.WebGLRenderer({ canvas, alpha:true, antialias:true });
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
  const c = document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'), im=g.createImageData(w,h);
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) { const k=fn(n(x/w,y/h))*255, i=(y*w+x)*4; im.data[i]=im.data[i+1]=im.data[i+2]=k; im.data[i+3]=255; }
  g.putImageData(im,0,0); const t=new T.CanvasTexture(c); t.wrapS=T.RepeatWrapping; t.anisotropy=8; return t;
};
const bump = noiseTex(1024,512,14,5, v => { const r = 1-Math.abs(v*2-1); return clamp(.25*v + .75*r*r); });
const tone = noiseTex(512,256,8,4, v => clamp(.74 + (v-.48)*.6)); tone.colorSpace = T.SRGBColorSpace;
const blob = (stops) => { const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d'), r=g.createRadialGradient(128,128,0,128,128,128); stops.forEach(([o,k])=>r.addColorStop(o,k)); g.fillStyle=r; g.fillRect(0,0,256,256); return new T.CanvasTexture(c); };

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
function half(p0, NU=170, NV=220) {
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
const LOOSE = innerWidth<820 ? 22 : 44, looseMat = new T.MeshPhysicalMaterial({ color:0x4a2814, vertexColors:true, map:tone, roughness:.52, clearcoat:.25, clearcoatRoughness:.45, envMapIntensity:.6 });
const loose = [Math.PI/2,-Math.PI/2].map(p => { const m=new T.InstancedMesh(half(p,22,30),looseMat,LOOSE); m.frustumCulled=false; scene.add(m); return m; });
const drift = Array.from({length:LOOSE}, () => ({ x:rnd()*2-1, y:rnd(), z:-4.5+rnd()*6.2, r:rnd()*6.283, q:rnd()*6.283, w:.15+rnd()*.4, k:.13+rnd()*.13 }));
const roasts = ['#8f9c62','#b9813f','#74401f','#43220f'].map(c => new T.Color(c));
const roastAt = (r,out) => { const i=Math.min(2,Math.floor(r)); return out.copy(roasts[i]).lerp(roasts[i+1], r-i); };

// ---------- grounds ----------
const N = innerWidth<820 ? 420 : 1200;
const chip = new T.SphereGeometry(1,9,7); { const p=chip.attributes.position, q=new T.Vector3(); for (let i=0;i<p.count;i++) { q.fromBufferAttribute(p,i); const k=1+.24*Math.sin(q.x*5+1)*Math.sin(q.y*4.3)+.16*Math.sin(q.z*7+q.x*3); p.setXYZ(i,q.x*k*1.25,q.y*k*.72,q.z*k); } chip.computeVertexNormals(); }
const grounds = new T.InstancedMesh(chip, new T.MeshStandardMaterial({ roughness:.88, envMapIntensity:.6 }), N); grounds.frustumCulled=false; scene.add(grounds);
const bits = Array.from({length:N}, (_,i) => {
  const th=Math.acos(2*rnd()-1), ph=rnd()*6.283, d=new T.Vector3(Math.sin(th)*Math.cos(ph),Math.cos(th),Math.sin(th)*Math.sin(ph));
  grounds.setColorAt(i,new T.Color().setHSL(.045+rnd()*.025,.62,.035+rnd()**2*.1));
  return { d, r:.5+rnd()**1.6*2.7, k:.011+rnd()**4*.058, t:rnd(), a:rnd()*6.283, w:rnd()*4-2 };
});

// ---------- the calligraphic emblem ----------
const emblem = new T.Group(), melt = { value:1 }, ASP = 1408/1472; scene.add(emblem); emblem.visible=false;
const dustN = innerWidth<820 ? 2600 : 8000;
const dustU = { uIn:{value:0}, uOut:{value:0}, uT:{value:0}, uM:{value:new T.Matrix4()}, uTo:{value:new T.Vector3()}, uPx:{value:1}, uA:{value:1} };
let dust = null;
const dissolve = m => { m.onBeforeCompile = q => { q.uniforms.melt=melt; q.fragmentShader='uniform float melt;\nfloat h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nfloat n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}\n'+q.fragmentShader
  .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\n float nz=n2(vMapUv*22.)*.65+n2(vMapUv*70.)*.35; if(nz<melt*1.08-.04) discard;')
  .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(1.,.72,.3)*smoothstep(.09,0.,nz-(melt*1.08-.04))*step(.001,melt)*1.1;'); }; return m; };
const pic = new Image(); pic.onload = () => {
  const w=innerWidth<820?560:900, h=Math.round(w/ASP), c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(pic,0,0,w,h);
  const src=g.getImageData(0,0,w,h), a=new Float32Array(w*h); for (let i=0;i<a.length;i++) a[i]=src.data[i*4+3]/255;
  // rounded bevel: blurred mask as height, its slope as normals
  let b=a.slice(), o=new Float32Array(a.length); const R=innerWidth<820?4:6;
  for (let pass=0;pass<3;pass++) {
    for (let y=0;y<h;y++) { let t=0; for (let x=-R;x<=R;x++) t+=b[y*w+clamp(x,0,w-1)]; for (let x=0;x<w;x++) { o[y*w+x]=t/(2*R+1); t+=b[y*w+Math.min(w-1,x+R+1)]-b[y*w+Math.max(0,x-R)]; } }
    for (let x=0;x<w;x++) { let t=0; for (let y=-R;y<=R;y++) t+=o[clamp(y,0,h-1)*w+x]; for (let y=0;y<h;y++) { b[y*w+x]=t/(2*R+1); t+=o[Math.min(h-1,y+R+1)*w+x]-o[Math.max(0,y-R)*w+x]; } }
  }
  const nc=document.createElement('canvas'); nc.width=w; nc.height=h; const ng=nc.getContext('2d'), im=ng.createImageData(w,h);
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) { const i=y*w+x, dx=(b[y*w+Math.min(w-1,x+1)]-b[y*w+Math.max(0,x-1)])*9, dy=(b[Math.min(h-1,y+1)*w+x]-b[Math.max(0,y-1)*w+x])*9, l=Math.hypot(dx,dy,1); im.data[i*4]=(-dx/l*.5+.5)*255; im.data[i*4+1]=(dy/l*.5+.5)*255; im.data[i*4+2]=(1/l*.5+.5)*255; im.data[i*4+3]=255; }
  ng.putImageData(im,0,0); for (let i=0;i<a.length;i++) { src.data[i*4]=src.data[i*4+1]=src.data[i*4+2]=255; } g.putImageData(src,0,0);
  const map=new T.CanvasTexture(c), nm=new T.CanvasTexture(nc); map.anisotropy=nm.anisotropy=8;
  const plane=new T.PlaneGeometry(ASP,1), side=dissolve(new T.MeshStandardMaterial({ map, alphaTest:.5, color:0x8a642a, metalness:.9, roughness:.42, side:T.DoubleSide }));
  for (let i=1;i<=9;i++) { const m=new T.Mesh(plane,side); m.position.z=-i*.0036; emblem.add(m); }
  emblem.add(new T.Mesh(plane,dissolve(new T.MeshPhysicalMaterial({ map, alphaTest:.5, normalMap:nm, normalScale:new T.Vector2(1.5,1.5), color:0xe3b765, metalness:1, roughness:.2, clearcoat:.6, clearcoatRoughness:.12 }))));
  const home=new Float32Array(dustN*3), sd=new Float32Array(dustN*4); let n=0; while (n<dustN) { const x=Math.floor(rnd()*w), y=Math.floor(rnd()*h); if (a[y*w+x]<.5) continue; home.set([(x/w-.5)*ASP,.5-y/h,.015],n*3); sd.set([rnd(),rnd(),rnd(),rnd()],n*4); n++; }
  const dg=new T.BufferGeometry(); dg.setAttribute('position',new T.BufferAttribute(home,3)); dg.setAttribute('sd',new T.BufferAttribute(sd,4));
  dust=new T.Points(dg,new T.ShaderMaterial({ uniforms:dustU, transparent:true, depthWrite:false, blending:T.AdditiveBlending,
    vertexShader:`attribute vec4 sd; uniform float uIn,uOut,uT,uPx; uniform mat4 uM; uniform vec3 uTo; varying float vA; varying float vH;
      void main(){ vec3 home=(uM*vec4(position,1.)).xyz, mid=(uM*vec4(0.,0.,0.,1.)).xyz;
      float a=smoothstep(sd.x*.45,sd.x*.45+.55,uIn), b=smoothstep(sd.y*.45,sd.y*.45+.55,uOut);
      float an=sd.z*6.283+(1.-a)*3.4, r=2.+sd.w*4.5; vec3 far=mid+vec3(cos(an)*r*1.25,sin(an)*r*.75,(sd.x-.5)*5.);
      vec3 p=mix(far,home,a); p+=vec3(sin(uT*.9+sd.x*40.),cos(uT*.8+sd.y*40.),0.)*.012;
      float sw=sin(b*3.1416), th=sd.z*6.283+b*7.; p=mix(p,uTo+(sd.xyz-.5)*.5,b)+vec3(cos(th),sin(th)*.8,sin(th*1.7)*.6)*sw*(.7+sd.w*2.1);
      vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPx*(1.6+sd.w*sd.w*5.5)*(1.+sw*.6)*(13./-mv.z);
      vA=smoothstep(0.,.25,uIn)*(1.-smoothstep(.9,1.,b))*mix(1.,.75*pow(.5+.5*sin(uT*1.4+sd.x*60.),24.),a*(1.-step(.01,b))); vH=sd.w; }`,
    fragmentShader:`uniform float uA; varying float vA; varying float vH; void main(){ float d=length(gl_PointCoord-.5); float g=smoothstep(.5,0.,d); gl_FragColor=vec4(mix(vec3(.78,.52,.2),vec3(1.,.86,.58),vH),g*g*vA*uA); }` }));
  dust.frustumCulled=false; scene.add(dust); born=performance.now();
}; pic.src='img/emblem.webp';
let born=0;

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
new T.TextureLoader().load('img/logo-light.png', t => { t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; const y0=-.36, y1=.34, pts=Array.from({length:14},(_,i)=>{ const y=mix(y0,y1,i/13); return new T.Vector2(wall(y)+.004,y); });
  finjan.add(new T.Mesh(new T.LatheGeometry(pts,40,-.86,1.72), new T.MeshStandardMaterial({ map:t, transparent:true, roughness:.35, metalness:.2, polygonOffset:true, polygonOffsetFactor:-2 }))); lastKey=''; });
const art = document.createElement('canvas'); art.width=art.height=768; {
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
let W=1, H=1, vw=1, vh=1, tall=false, centres=[];
function size() {
  W=canvas.clientWidth; H=canvas.clientHeight; tall=W<=820;
  renderer.setPixelRatio(Math.min(devicePixelRatio||1, tall?1.6:1.75)*thrift); renderer.setSize(W,H,false);
  camera.aspect=W/H; camera.updateProjectionMatrix();
  vh=2*Math.tan(camera.fov*Math.PI/360)*DIST; vw=vh*camera.aspect;
  const top=film.getBoundingClientRect().top+scrollY; centres=panels.map(p=>{ const b=p.getBoundingClientRect(); return b.top+scrollY-top+b.height/2-innerHeight/2; });
}
function where() {
  const y=-film.getBoundingClientRect().top; if (y<=centres[0]) return 0;
  for (let i=1;i<centres.length;i++) if (y<centres[i]) return i-1+(y-centres[i-1])/(centres[i]-centres[i-1]);
  return 4+(y-centres[4])/innerHeight;
}
const tip=new T.Vector3(), end=new T.Vector3(), tmp=new T.Object3D(), v=new T.Vector3(), cup=new T.Vector3();
let was=0, mx=0, my=0, px=0, py=0, s=0, shown=true, lastKey='';
addEventListener('pointermove', e => { mx=e.clientX/innerWidth-.5; my=e.clientY/innerHeight-.5; }, { passive:true });

function frame(ms) {
  requestAnimationFrame(frame);
  if (!shown) return;
  const goal=where(); const gap=ms-was, dt=Math.min(.1,gap/1000); was=ms;
  if (born && ms-born>400 && gap<250) { slow+=gap; if (++seenF===40) { const f=slow/40; slow=seenF=0; if (f>21 && thrift>.55) { thrift*=.78; size(); } } } s = calm ? goal : s+(goal-s)*(1-Math.exp(-dt*9)); if (Math.abs(goal-s)<.0004) s=goal;
  const t = calm ? 0 : ms/1000; px+=(mx-px)*.06; py+=(my-py)*.06;
  const keyNow=[s,W,H,px.toFixed(3)].join(); if (calm && keyNow===lastKey && ms>6000) return; lastKey=keyNow;

  const ax = tall ? 0 : -vw*.235, ay = tall ? vh*.2 : 0, k = tall ? Math.min(.8, vw/4.6) : Math.min(1.22, vw/8.2);

  // emblem and its dust
  const eh = tall ? Math.min(vw*.8/ASP, vh*.36) : Math.min(vh*.74, vw*.42/ASP), ey = tall ? vh*.225 : 0;
  const intro = calm ? 1 : born ? clamp((ms-born)/2600) : 0, away=ease(.06,.42,s);
  emblem.position.set(ax,ey+Math.sin(t*.8)*.04,0); emblem.scale.setScalar(eh*(1+away*.12)); emblem.rotation.set(py*.35, px*.8+Math.sin(t*.45)*.3+away*.9, 0); emblem.updateMatrixWorld();
  melt.value=Math.max(1-ease(.62,1,intro),away); emblem.visible=melt.value<1;
  dustU.uIn.value=intro; dustU.uOut.value=ease(.05,.86,s); dustU.uT.value=t; dustU.uM.value.copy(emblem.matrixWorld); dustU.uTo.value.set(ax,ay,.4); dustU.uPx.value=renderer.getPixelRatio()*(tall?.75:1); if (dust) dust.visible=s<.9&&!(calm&&s<.02);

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

  renderer.render(scene,camera);
  if (born) document.documentElement.classList.add('gl');
}
size(); s=where();
new ResizeObserver(size).observe(canvas);
document.fonts?.ready.then(size);
new IntersectionObserver(e => shown=e[0].isIntersecting).observe(film);
requestAnimationFrame(frame);
