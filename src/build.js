import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>[x,y,z];
class Soup{constructor(){this.p=[]}
 tri(a,b,c){this.p.push(...a,...b,...c)} quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d)}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.computeVertexNormals();return g}}
export function build(D,groundTex,rubble){
 let inf=false;const S={},soup=k=>S[inf&&/^(glass|brick|wood|iron)$/.test(k)?k+='_i':k]??=new Soup();const root=new THREE.Group();root.name='Orsha_1778';
 // local frame -> world: u along axis, v across
 const fr=(x,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return(u,y,v)=>V(x+u*c-v*s,y,z+u*s+v*c)};
 const boxAt=(m,f,u0,u1,v0,v1,y0,y1)=>{const s=soup(m);
  const a=f(u0,y0,v0),b=f(u1,y0,v0),c=f(u1,y0,v1),d=f(u0,y0,v1),A=f(u0,y1,v0),B=f(u1,y1,v0),C=f(u1,y1,v1),E=f(u0,y1,v1);
  s.quad(a,A,B,b);s.quad(b,B,C,c);s.quad(c,C,E,d);s.quad(d,E,A,a);s.quad(A,E,C,B)};
 const gable=(m,w,f,u0,u1,v0,v1,y,r,o=.5)=>{const s=soup(m),t=soup(w),k=(r-y)/((v1-v0)/2)*o,vm=(v0+v1)/2;
  const a=f(u0-o,y-k,v0-o),b=f(u1+o,y-k,v0-o),c=f(u1+o,y-k,v1+o),d=f(u0-o,y-k,v1+o),e=f(u0-o,r,vm),g=f(u1+o,r,vm);
  s.quad(a,e,g,b);s.quad(c,g,e,d);
  t.tri(f(u0,y,v0),f(u0,y,v1),f(u0,r-.1,vm));t.tri(f(u1,y,v1),f(u1,y,v0),f(u1,r-.1,vm));
  s.tri(a,d,e);s.tri(c,b,g)};
 const hip=(m,f,u0,u1,v0,v1,y,r,o=.5)=>{const s=soup(m),h=(v1-v0)/2,vm=(v0+v1)/2,i=Math.min(h,(u1-u0)/2-.01);u0-=o;u1+=o;v0-=o;v1+=o;
  const a=f(u0,y,v0),b=f(u1,y,v0),c=f(u1,y,v1),d=f(u0,y,v1),e=f(u0+i,r,vm),g=f(u1-i,r,vm);s.quad(a,e,g,b);s.quad(c,g,e,d);s.tri(d,e,a);s.tri(b,g,c)};
 const lathe=(m,f,u,v,prof,n=8)=>{const s=soup(m);for(let i=0;i<n;i++){const a=(i+.5)/n*2*Math.PI,b=(i+1.5)/n*2*Math.PI;
  for(let j=0;j+1<prof.length;j++){const[r,y]=prof[j],[R,Y]=prof[j+1];const p=(q,h,t)=>f(u+q*Math.cos(t),h,v+q*Math.sin(t));
   s.quad(p(r,y,a),p(R,Y,a),p(R,Y,b),p(r,y,b))}}};
 const cross=(f,u,v,y,h=2.4)=>{boxAt('iron',f,u-.12,u+.12,v-.12,v+.12,y,y+h);boxAt('iron',f,u-.12,u+.12,v-h*.28,v+h*.28,y+h*.6,y+h*.6+.24)};
 const onion=(m,f,u,v,r,y)=>{lathe(m,f,u,v,[[r*.8,y],[r*1.12,y+r*.45],[r*1.05,y+r*.95],[r*.5,y+r*1.6],[r*.12,y+r*2.1],[0,y+r*2.4]],10);cross(f,u,v,y+r*2.3)};
 const baroque=(m,w,f,u,v,r,y)=>{lathe(m,f,u,v,[[r*1.35,y],[r*1.2,y+r*.5],[r*.6,y+r*.95],[r*.55,y+r*1.0]],8);lathe(w,f,u,v,[[r*.5,y+r*.9],[r*.5,y+r*1.7]],8);
   lathe(m,f,u,v,[[r*.68,y+r*1.65],[r*.6,y+r*2.05],[r*.15,y+r*2.5],[0,y+r*2.9]],8);cross(f,u,v,y+r*2.8)};
 // window: dark quad slightly proud of wall; side 'v'(+/-) or 'u'
 const winV=(f,u,v,s,y,w,h)=>{const q=soup('glass'),d=v+s*.06,a=f(u-w/2,y,d),b=f(u+w/2,y,d),c=f(u+w/2,y+h,d),e=f(u-w/2,y+h,d);s>0?q.quad(a,b,c,e):q.quad(b,a,e,c);s>0?q.quad(e,c,b,a):0};
 const winU=(f,u,v,s,y,w,h)=>{const q=soup('glass'),d=u+s*.06,a=f(d,y,v-w/2),b=f(d,y,v+w/2),c=f(d,y+h,v+w/2),e=f(d,y+h,v-w/2);q.quad(a,b,c,e);q.quad(e,c,b,a)};
 const row=(f,u0,u1,v,s,y,w,h,step)=>{const n=Math.max(1,Math.floor((u1-u0)/step));for(let i=0;i<n;i++)winV(f,u0+(i+.5)*(u1-u0)/n,v,s,y,w,h)};
 // round-headed opening or niche on a u- or v-side
 const arch=(f,ax,p,c,s,y,w,h,m='glass',d=.07)=>{const q=soup(m),r=w/2,o=[[-r,0],[r,0]];for(let i=0;i<=8;i++){const t=i/8*Math.PI;o.push([r*Math.cos(t),h-r+r*Math.sin(t)])}
  const P=o.map(([t,k])=>ax==='v'?f(p+t,y+k,c+s*d):f(p+s*d,y+k,c+t));for(let i=1;i<P.length-1;i++){q.tri(P[0],P[i],P[i+1]);q.tri(P[0],P[i+1],P[i])}};
 const slab=(m,f,u0,u1,o)=>{const q=soup(m),A=o.map(([v,h])=>f(u0,h,v)),B=o.map(([v,h])=>f(u1,h,v)),n=o.length;for(let i=1;i<n-1;i++){q.tri(A[0],A[i],A[i+1]);q.tri(A[0],A[i+1],A[i]);q.tri(B[0],B[i],B[i+1]);q.tri(B[0],B[i+1],B[i])}for(let i=0;i<n;i++){const j=(i+1)%n;q.quad(A[i],A[j],B[j],B[i]);q.quad(B[i],B[j],A[j],A[i])}};
 const pin=(w,f,u,v,q,y0,y1)=>{boxAt(w,f,u-q,u+q,v-q,v+q,y0,y1);boxAt('trim',f,u-q-.12,u+q+.12,v-q-.12,v+q+.12,y1-.25,y1);lathe(w,f,u,v,[[q*1.41,y1],[0,y1+q*1.5]],4)};
 for(const b of D.B){if(b.n==='old')continue;
  if(b.k==='blk'){const w=b.mat,s=soup(w),r=soup('tile'),n=b.p.length;let ar=0;b.p.forEach((p,i)=>{const q=b.p[(i+1)%n];ar+=p[0]*q[1]-q[0]*p[1]});
   const p=ar>0?b.p:[...b.p].reverse(),cx=p.reduce((t,q)=>t+q[0],0)/n,cz=p.reduce((t,q)=>t+q[1],0)/n,y0=b.y-2,y1=b.y+b.h;
   p.forEach((q,i)=>{const t=p[(i+1)%n];s.quad(V(q[0],y0,q[1]),V(q[0],y1,q[1]),V(t[0],y1,t[1]),V(t[0],y0,t[1]));
    const L=Math.hypot(t[0]-q[0],t[1]-q[1]),a=Math.atan2(t[1]-q[1],t[0]-q[0]),f=fr(q[0],q[1],a);if(L>9)for(const y of[1.3,4.6])row(f,1.5,L-1.5,0,-1,b.y+y,1,1.7,4.2)});
   // inset roof: ring slope + flat top
   const o=p.map(q=>V(q[0],y1,q[1])),I=p.map(q=>V(cx+(q[0]-cx)*.45,y1+b.roof,cz+(q[1]-cz)*.45));
   p.forEach((_,i)=>{const j=(i+1)%n;r.quad(o[i],I[i],I[j],o[j])});
   THREE.ShapeUtils.triangulateShape(I.map(q=>new THREE.Vector2(q[0],q[2])),[]).forEach(([i,j,k])=>{r.tri(I[i],I[k],I[j]);r.tri(I[i],I[j],I[k])});continue}
  const f=fr(b.x,b.z,b.a),y=b.y,L=b.L/2,W=b.W/2,H=y+b.h,R=y+b.ridge,w=b.mat,base=y-2.5;
  const rf=w==='wood'?'shingle':w==='white'?(b.n==='res'?'shingle':'green'):'tile';
  if(b.style==='bar'){boxAt(w,f,-L,L,-W,W,base,H);(w==='wood'?gable(rf,w,f,-L,L,-W,W,H,R):hip(rf,f,-L,L,-W,W,H,R));
   const fl=b.ref?0:b.dorm?3:b.h>5.4?2:1;if(b.ref){for(const s of[-1,1])row(f,-L+1,L-1,s*W,s,y+1.5,1.2,2.2,3.4);for(const v of[-2.2,2.2])winU(f,L,v,1,y+1.5,1.2,2.2),winU(f,-L,v,-1,y+1.5,1.2,2.2)}else for(const e of[-1,1])for(let i=0;i<fl;i++)for(const v of b.W>8?[-W*.5,0,W*.5]:[0])winU(f,e*L,v,e,y+1.1+i*b.h/fl,1,1.5);for(let i=0;i<fl;i++)for(const s of[-1,1]){row(f,-L+1,L-1,s*W,s,y+1.1+i*b.h/fl,1,1.5,4);}
   if(b.dorm)for(const u of[-L*.45,L*.45])for(const s of[-1,1]){const v=s*W*.62;boxAt(w,f,u-1,u+1,Math.min(v,v-s*2.5),Math.max(v,v-s*2.5),H,H+3.6);winV(f,u,v,s,H+1.9,1,1.2);gable(rf,w,f,u-1.2,u+1.2,Math.min(v,v-s*2.5),Math.max(v,v-s*2.5),H+3.6,H+4.6,.1)}
  }else if(b.style==='jes'){ // plan c.1835: nave 25 m, transept 33 m, chancel 15 m; facade from the 1835 drawing
   const N=12.6;boxAt(w,f,L-32.9,L,-N,N,base,H);gable(rf,w,f,L-32.9,L-.4,-N,N,H,R);
   boxAt(w,f,L-32.9,L-19.6,-W,W,base,H);{const g=fr(...(p=>[p[0],p[2]])(f(L-26.2,0,0)),b.a+Math.PI/2);gable(rf,w,g,-W,W,-6.6,6.6,H,R-.6);for(const s of[-1,1]){winU(g,W,0,1,y+6,2,5);winU(g,-W,0,-1,y+6,2,5)}}
   boxAt(w,f,-L,L-32.9,-7.6,7.6,base,H-1.5);hip(rf,f,-L,L-31,-7.6,7.6,H-1.5,R-4);for(const s of[-1,1]){const a=s*7.6,c=s*15;boxAt(w,f,-L+1.3,L-32.9,Math.min(a,c),Math.max(a,c),base,y+9);hip(rf,f,-L+1.3,L-32.9,Math.min(a,c),Math.max(a,c),y+9,y+12,.3)}
   for(const yy of[y+1.6,y+b.h*.47,H-.7]){boxAt('trim',f,L-7,L+.35,-N-.35,N+.35,yy,yy+.6);boxAt('trim',f,L-33.2,L-19.3,-W-.3,W+.3,yy,yy+.5)}
   for(const v of[-N+.7,-N*.66,-N*.34,N*.34,N*.66,N-.7])boxAt('trim',f,L,L+.3,v-.5,v+.5,y,H);
   {const s=soup(w);s.tri(f(L+.05,H,-4.6),f(L+.05,R-.2,0),f(L+.05,H,4.6))}
   for(const s of[-1,1]){const v=s*N*.66;lathe('slate',f,L-3,v,[[5,H],[0,H+3.2]],4);cross(f,L-3,v,H+3.1,2.6);winU(f,L,v*.76,1,H-6.5,2,3.6);winU(f,L,v*.76,1,y+2.6,1.1,1.8);winU(f,L,v*.76,1,y+5.4,1.1,1.8);winU(f,L,s*2.7,1,y+5,1.1,1.8)}
   winU(f,L,0,1,H-6.5,1.6,3.6);winU(f,L,0,1,y,2,4);winU(f,L,0,1,y+5.2,1.6,2.8);winU(f,L+.05,0,1,H+1.6,1,2.4);cross(f,L-1,0,R,3.4);
   for(const s of[-1,1])row(f,L-19,L-7,s*N,s,y+8,1.6,4.5,5);
  }else if(b.style==='jserv'){const k=b.use==='stable'||b.use==='forge'?'log':'log2',rm=k==='log'?'thatch':'shingle',_=inf=k==='log',ck=(u,v,t,r=.55)=>{boxAt('brick',f,u-r,u+r,v-r,v+r,H,t);boxAt('brick',f,u-r-.12,u+r+.12,v-r-.12,v+r+.12,t-.3,t)};
   boxAt(k,f,-L,L,-W,W,base,H);
   if(b.use==='brew'){hip(rm,f,-L,L,-W,W,H,R,.7);ck(-L*.55,1.5,R+1.6,.8);ck(L*.1,-1.5,R+1.3,.7);ck(L*.6,1,R+1,.6);for(const s of[-1,1]){row(f,-L+1,L-1,s*W,s,y+1.2,.8,.9,4.2);for(const u of[-L*.6,L*.35])winV(f,u,s*(W+.02),s,y+.05,2,2.4)}
    for(const u of[-6,-4.4,-2.8,3,4.6])lathe('plank',f,u,-W-1.6,[[0,y],[.5,y],[.62,y+.55],[.5,y+1.1],[0,y+1.1]],10)} // barrels
   else if(b.use==='pharm'){gable(rm,k,f,-L,L,-W,W,H,R,.6);ck(1.2,0,R+1);for(const s of[-1,1])row(f,-L+.6,L-.6,s*W,s,y+1.1,1,1.3,3);for(const s of[-1,1])for(const v of[-2.6,2.6])winU(f,s*L,v,s,y+1.1,1,1.3);winU(f,-L,0,-1,y+.1,1.2,2.1);winU(f,L,0,1,y+.1,1.2,2.1)}
   else if(b.use==='gate'){gable(rm,k,f,-L,L,-W*.55,W*.55,H,R-1.2,.5);boxAt(k,f,-3,3,-W,W,H,H+.6);gable(rm,k,fr(b.x,b.z,b.a+Math.PI/2),-W,W,-3,3,H+.6,R,.5);for(const s of[-1,1]){winV(f,0,s*(W+.02),s,y+.05,3.2,3.2);for(const t of[-1,1])winV(f,t*L*.65,s*W,s,y+1.2,.9,1)}}
   else{gable(rm,k,f,-L,L,-W,W,H,R,.6);if(b.use==='forge'){ck(-L*.45,0,R+1.3,.75);winV(f,1,W+.02,1,y+.05,2.4,2.3);winU(f,L,0,1,y+1.1,.8,.8);boxAt('wood',f,2.8,4.2,W+1,W+1.6,y+.6,y+.8);boxAt('iron',f,3.1,3.8,W+1.1,W+1.5,y+.8,y+1.05)}
    else{for(const u of[-L*.6,0,L*.6])winV(f,u,W+.02,1,y+.05,2.2,2.4);row(f,-L+1,L-1,-W,-1,y+1.8,.7,.5,3.5)}}inf=false;
  }else if(b.style==='joct'){ // octagon of the covered passage: look assumed
   const q=W/Math.cos(Math.PI/8);lathe(w,f,0,0,[[q,base],[q,H],[0,H]],8);lathe(rf,f,0,0,[[q+.4,H-.1],[0,R]],8);for(const[u,v,U]of[[W,0,1],[-W,0,-1]])winU(f,u,v,U,y+1.3,1,1.6)
  }else if(b.style==='jschool'){ // school and bursa: one storey, pilasters, entrance annex (drawn on the 1778 plan) with a two-tier baroque gable and the school bell
   boxAt(w,f,-L,L,-W,W,base,H);hip(rf,f,-L,L,-W,W,H,R);for(const s of[-1,1]){for(const [p,q] of s<0?[[-L+1,-5.4],[5.4,L-1]]:[[-L+1,L-1]])row(f,p,q,s*W,s,y+1.2,1,1.7,3.6);boxAt('trim',f,-L-.15,L+.15,Math.min(s*W,s*(W+.2)),Math.max(s*W,s*(W+.2)),H-.45,H)}
   for(let i=0;i<=8;i++){const u=-L+.35+i*(2*L-.7)/8;if(Math.abs(u)>5.2)boxAt('trim',f,u-.3,u+.3,-W-.22,-W,y,H-.4)}for(const s of[-1,1])winU(f,s*L,0,s,y+1.2,1,1.7);
   const g=fr(...(p=>[p[0],p[2]])(f(0,0,-W)),b.a-Math.PI/2),D0=4.6,G=4.4,h=H+.6;boxAt(w,g,-1,D0,-G,G,base,h);gable(rf,w,g,-W,D0-.3,-G,G,h,R+.6,.3);
   {const o=[[-G,h],[-G+.2,h+.7],[-3.1,h+1.1],[-2.5,h+2],[-2.4,h+3.1],[-2.1,h+3.3],[-1.9,h+4.3],[-1.2,h+5],[0,h+5.5]],P=[...o,...o.slice(0,-1).reverse().map(([a,c])=>[-a,c])],q=soup(w),n=P.length,V=(u,[a,c])=>g(u,c,a),c0=[0,h],hole=([a,c])=>1;
    for(const u of[D0+.05,D0-.55])for(let i=0;i+1<n;i++)q.tri(V(u,c0),V(u,P[i]),V(u,P[i+1]));for(let i=0;i+1<n;i++)q.quad(V(D0+.05,P[i]),V(D0+.05,P[i+1]),V(D0-.55,P[i+1]),V(D0-.55,P[i]));
    boxAt('trim',g,D0-.6,D0+.3,-G-.2,G+.2,h-.4,h+.05);boxAt('trim',g,D0-.6,D0+.25,-2.6,2.6,h+3,h+3.25);for(const v of[-G+.35,-1.7,1.7,G-.35])boxAt('trim',g,D0,D0+.22,v-.3,v+.3,y,h-.4);
    for(const v of[-1.9,1.9])boxAt('trim',g,D0,D0+.2,v-.22,v+.22,h+.05,h+3);arch(g,'u',D0+.05,0,1,h+.6,1.5,2.2,'glass',.05);lathe('brass',g,D0+.35,0,[[.5,h+1],[.42,h+1.15],[.3,h+1.6],[.22,h+1.95],[0,h+2.1]],10);boxAt('iron',g,D0+.05,D0+.6,-.06,.06,h+2.1,h+2.22);
    arch(g,'u',D0,0,1,y,2,3.2);for(const v of[-2.9,2.9])winU(g,D0,v,1,y+1.2,.9,1.6);cross(g,D0-.25,0,h+5.4,1.5)}
  }else if(b.style==='coll'){ // wing with the turret over the entrance, c.1841 drawing: eaves 9.2, ridge 13.7, turret top 19.7 m
   boxAt(w,f,-L,L,-W,W,base,H);hip(rf,f,-L,L,-W,W,H,R);for(const s of[-1,1])for(const k of[1.6,5.7])row(f,-L+1,L-1,s*W,s,y+k,1.1,1.8,3.6);
   for(const v of[-6,-3,3,6]){winU(f,L,v,1,y+1.6,1.1,1.8);winU(f,L,v,1,y+5.7,1.1,1.8)}winU(f,L,0,1,y,1.9,3.4);winU(f,L,0,1,y+5.7,1.1,1.8);
   boxAt('trim',f,L-.3,L+.3,-W-.2,W+.2,H-.5,H);boxAt(w,f,L-5,L+.1,-4.2,4.2,H-.5,y+17.6);boxAt('trim',f,L-5.3,L+.4,-4.5,4.5,y+13.4,y+13.9);boxAt('trim',f,L-5.3,L+.4,-4.5,4.5,y+17.4,y+17.9);
   for(const v of[-2.6,0,2.6]){v?arch(f,'u',L+.1,v,1,y+10,1.1,2.8,'trim'):winU(f,L+.1,v,1,y+10.2,1.1,2.7);{const q=soup('glass'),c=y+15.7,P=(d,r)=>[f(L+.1+d,c-r,v),f(L+.1+d,c,v+r),f(L+.1+d,c+r,v),f(L+.1+d,c,v-r)];soup('trim').quad(...P(.05,.95));q.quad(...P(.1,.65))}}for(const v of[-3.95,-1.35,1.35,3.95])boxAt('trim',f,L+.1,L+.28,v-.22,v+.22,H,y+17.4);
   { // clock on the side towards the church: it struck hours and quarters for the whole town
    const c=y+15.65,e=L-5,P=(a,r,d)=>f(e-d,c+r*Math.sin(a),r*Math.cos(a)),I=soup('iron'),t=soup('trim');for(let i=0;i<24;i++){const a=i*Math.PI/12,b=a+Math.PI/12;I.tri(P(0,0,.06),P(a,1.6,.06),P(b,1.6,.06));t.tri(P(0,0,.12),P(a,1.4,.12),P(b,1.4,.12))}for(let i=0;i<12;i++){const a=i*Math.PI/6;I.quad(P(a-.05,1.08,.17),P(a-.04,1.32,.17),P(a+.04,1.32,.17),P(a+.05,1.08,.17))}for(const[a,l]of[[1.2,1.05],[2.8,.7]])I.quad(P(a-1.57,.09,.2),P(a-.03,l,.2),P(a+.03,l,.2),P(a+1.57,.09,.2));for(const s of[-1,1])winU(f,e,s*3,-1,y+14.6,.9,1.6)}
  gable(rf,w,f,L-5,L+.1,-4.2,4.2,y+17.9,y+19.9,.3);
   for(const s of[-1,1])soup(w).tri(f(L,H,s*4.2),f(L,y+13.4,s*4.2),f(L,H,s*7.6)),soup(w).tri(f(L-.6,H,s*7.6),f(L-.6,y+13.4,s*4.2),f(L-.6,H,s*4.2));
  }else if(b.style==='trin'){ // c.1748 view (onion domes, baroque gable, big portal) with the cornice at 16 m of the 1833 facade sheet
   const T=2.85,G=R+1.6,gk=(W-2*T)/3.6;boxAt(w,f,-L,L-1,-W+.6,W-.6,base,H);gable(rf,w,f,-L,L-1.2,-W+.6,W-.6,H,R);boxAt(w,f,L-2*T,L-.3,-W,W,base,H);
   // giant order as on the photographs of 1936-49 and the corner drawn in 1833: pedestals, paired pilasters, entablature breaking forward over them
   const slab=(u0,u1,v0,v1)=>{for(const[p,a,b]of[[.28,y-.1,y+1.5],[.42,y+1.5,y+1.75],[.12,H-2.5,H-1.9],[.05,H-1.9,H-.95],[.4,H-.95,H-.5],[.65,H-.5,H]])boxAt('trim',f,u0-p,u1+p,v0-p,v1+p,Math.max(a,base),b)};
   slab(-L,L-1.1,-W+.6,W-.6);slab(L-1.6,L-.3,-W+2,W-2);
   const pil=(u0,u1,v0,v1)=>{for(const[p,a,b]of[[.42,base,y+1.5],[.56,y+1.5,y+1.75],[.38,y+1.75,y+2.15],[.24,y+2.15,H-3.4],[.38,H-3.4,H-3.1],[.27,H-3.1,H-2.85],[.45,H-2.85,H-2.5],[.32,H-2.5,H-.95],[.62,H-.95,H-.5],[.88,H-.5,H+.02]])boxAt('trim',f,u0-p,u1+p,v0-p,v1+p,a,b)};
   for(const s of[-1,1]){const V=s*(W-.6);for(const u of[10.6,22.6,28.6,34.4,41.3])pil(L-u-.6,L-u+.6,Math.min(V,V-s*.4),Math.max(V,V-s*.4))}
   {const q=soup(w),o=[[-3.6,H],[-3.4,H+2],[-2.2,H+3],[-1.7,H+5],[0,G],[1.7,H+5],[2.2,H+3],[3.4,H+2],[3.6,H]].map(p=>[p[0]*gk,p[1]]);for(const u of[L-.3,L-1])for(let i=1;i<o.length-1;i++)q.tri(f(u,o[0][1],o[0][0]),f(u,o[i][1],o[i][0]),f(u,o[i+1][1],o[i+1][0]));for(let i=0;i+1<o.length;i++)q.quad(f(L-.3,o[i][1],o[i][0]),f(L-.3,o[i+1][1],o[i+1][0]),f(L-1,o[i+1][1],o[i+1][0]),f(L-1,o[i][1],o[i][0]))}cross(f,L-.65,0,G,2.6);
   for(const s of[-1,1]){const v=s*(W-T),h2=y+23;boxAt(w,f,L-2*T,L,v-T,v+T,base,H);boxAt(w,f,L-2*T+.2,L-.2,v-T+.2,v+T-.2,H,h2);slab(L-2*T,L,v-T,v+T);for(const t of[-T+.75,T-.75])pil(L-.4,L,v+t-.6,v+t+.6);for(const u of[.75,2*T-.75])pil(L-u-.6,L-u+.6,s>0?W-.4:-W,s>0?W:-W+.4);boxAt('trim',f,L-2*T-.2,L+.2,v-T-.2,v+T+.2,h2-.5,h2+.2);
    for(const h of[3.6,8.6])arch(f,'u',L,v,1,y+h,1.3,2.8);arch(f,'u',L-.2,v,1,H+2,1.3,3);arch(f,'v',L-T,v+s*(T-.2),s,H+2,1.3,3);onion('copper',f,L-T,v,T*.95,h2+.2)}
   arch(f,'u',L-.3,0,1,y,3.4,6.2,'trim',.5);arch(f,'u',L-.3,0,1,y,2.7,5.7,'glass',.56);arch(f,'u',L-.3,0,1,y+8.2,1.9,3.9);
   for(const s of[-1,1])for(const[u,w]of[[8.2,1.5],[14.9,1.7],[18.3,1.7],[25.6,1.5],[31.5,1.5],[37.9,1.5]])arch(f,'v',L-u,s*(W-.6),s,y+6.6,w,5);
  }else if(b.style==='tgate'){ // main gate with two wickets, after the postcard of c.1910 and the plan of 1833; u+ = street
   const w='stone',g=fr(b.x,b.z,b.a+Math.PI/2),q=soup(w),o=1.45,sp=y+2.7,top=y+4.9,n=10;
   for(const s of[-1,1]){const B=(m,u,a,z,h0,h1)=>boxAt(m,f,-u,u,Math.min(s*a,s*z),Math.max(s*a,s*z),h0,h1);
    B(w,.55,o,2.75,base-1,top);B('trim',.68,1.75,2.6,base-1,top-.35);B(w,.3,2.75,4.9,base-1,y+3.2);B('trim',.42,4.5,4.9,base-1,y+3.2);
    gable('tile',w,g,s>0?-4.9:2.75,s>0?-2.75:4.9,-.3,.3,y+3.2,y+3.75,.25);
    for(const k of[-1,1])arch(f,'u',k*.3,s*3.6,k,y,1.05,2.3,'plank',.05);
    boxAt('plank',f,-1.9,-.5,Math.min(s*1.32,s*1.44),Math.max(s*1.32,s*1.44),y+.1,y+2.9)}   // open leaves
   for(let i=0;i<n;i++){const p=t=>[o*Math.cos(t),sp+o*Math.sin(t)],[a,c]=p(i/n*Math.PI),[e,d]=p((i+1)/n*Math.PI);
    for(const u of[-.55,.55]){q.quad(f(u,c,a),f(u,top,a),f(u,top,e),f(u,d,e));q.quad(f(u,d,e),f(u,top,e),f(u,top,a),f(u,c,a))}q.quad(f(-.55,c,a),f(.55,c,a),f(.55,d,e),f(-.55,d,e))}
   boxAt('trim',f,-.72,.72,-2.85,2.85,top-.35,top);gable('tile',w,g,-2.85,2.85,-.72,.72,top,top+1.1,.25);
  }else if(b.style==='gate'){for(const s of[-1,1])boxAt('stone',f,-.9,.9,s*2.7-.9,s*2.7+.9,base,y+4.2);boxAt('stone',f,-.7,.7,-3.6,3.6,y+3.6,y+4.6);gable('tile','stone',fr(b.x,b.z,b.a+Math.PI/2),-3.6,3.6,-.9,.9,y+4.6,y+6,.2);winU(f,.5,0,1,y,3.6,3.6);winU(f,-.5,0,-1,y,3.6,3.6)
  }else if(b.style==='well'){lathe('stone',f,0,0,[[1.3,base],[1.3,y+1],[0,y+1]],8);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78,u=2.2*Math.cos(a),v=2.2*Math.sin(a);boxAt('stone',f,u-.35,u+.35,v-.35,v+.35,base,H)}lathe('shingle',f,0,0,[[3.2,H],[0,R]],8);
  }else if(b.style==='chanc'){ // model project carried out in Orsha in 1778 (Rusiecki, p. 82); v+ = front to the square; U() turns px of the facade drawing into metres
   const U=x=>(x-812.5)*.02667,bays=[232,385,543,714,811,910,1085,1238,1395],q=soup(rf),e=.55,c=13.7;
   boxAt(w,f,-L,L,-W,W,base,H-.3);boxAt('trim',f,-L-.12,L+.12,-W-.12,W+.12,base,y+1.1);boxAt('trim',f,-L-.14,L+.14,-W-.14,W+.14,y+5.35,y+5.6);boxAt('trim',f,-L-.14,L+.14,-W-.14,W+.14,y+9.1,y+9.3);boxAt('trim',f,-L-e,L+e,-W-e,W+e,H-.35,H);
   q.quad(f(-L-e,H,W+e),f(L+e,H,W+e),f(c,R,0),f(-c,R,0));q.quad(f(L+e,H,-W-e),f(-L-e,H,-W-e),f(-c,R,0),f(c,R,0));q.tri(f(L+e,H,W+e),f(L+e,H,-W-e),f(c,R,0));q.tri(f(-L-e,H,-W-e),f(-L-e,H,W+e),f(-c,R,0));
   for(const s of[-1,1]){const v=(a,z)=>s>0?[W+a,W+z]:[-W-z,-W-a];
    bays.forEach((x,i)=>{const u=U(x);for(const[k,h]of[[2.2,1.9],[6.4,2.15]]){if(i===4&&k<3)continue;boxAt('trim',f,u-.8,u+.8,...v(0,.1),y+k-.25,y+k+h+.25);winV(f,u,s*(W+.1),s,y+k,1.1,h);}
     if(i<3||i>5)winV(f,u,s*(W+.12),s,y+.35,1,.45)});
    boxAt('trim',f,-1,1,...v(0,.14),y+1.1,y+4.7);winV(f,0,s*(W+.14),s,y+1.1,1.4,3.2);
    for(let i=0;i<7;i++)boxAt('stone',f,-6+i*.4,6-i*.4,...v(0,3-i*.4),base,y+.16*(i+1));}
   for(const x of[130,180,285,308,625,665,757,865,960,1000,1320,1343,1445,1493])boxAt('trim',f,U(x)-.32,U(x)+.32,W,W+.22,y+1.1,y+9.1);
   boxAt('trim',f,U(605),U(1025),W-.3,W+.4,H,H+.75);boxAt('trim',f,U(645),U(975),W-.25,W+.3,H+.75,H+1);
   for(const s of[-1,1]){for(const a of[-6,-2.6,2.1,5.6]){boxAt('trim',f,s>0?L:-L-.1,s>0?L+.1:-L,a-.8,a+.8,y+6.15,y+8.8);winU(f,s*(L+.1),a,s,y+6.4,1.1,2.15)}winU(f,s*L,0,s,y+2.2,1.1,1.9)}
   // wooden tower: named in the text, absent from the drawing; size assumed
   boxAt('wood',f,-2.3,2.3,-2.3,2.3,H+.5,y+18);boxAt('trim',f,-2.5,2.5,-2.5,2.5,y+17.8,y+18.1);for(const s of[-1,1]){winV(f,0,s*2.3,s,y+14.4,1.3,2.2);winU(f,s*2.3,0,s,y+14.4,1.3,2.2)}lathe('shingle',f,0,0,[[3.7,y+18.1],[1,y+20.4],[.8,y+21.8],[0,y+25]],4);
  }else if(b.style==='kazna'){ // stone office in the chancellery yard, look assumed: thick walls, small barred windows below, iron-shuttered ones above; v- = towards the chancellery
   boxAt(w,f,-L,L,-W,W,base,H);boxAt('trim',f,-L-.12,L+.12,-W-.12,W+.12,base,y+.7);boxAt('trim',f,-L-.12,L+.12,-W-.12,W+.12,y+3.35,y+3.6);boxAt('trim',f,-L-.35,L+.35,-W-.35,W+.35,H-.3,H);hip('tile',f,-L,L,-W,W,H,R,.6);
   for(const s of[-1,1]){const v=(a,z)=>s>0?[W+a,W+z]:[-W-z,-W-a];for(const u of[-7.2,-3.6,0,3.6,7.2]){
     if(!(s<0&&u===0)){winV(f,u,s*W,s,y+1.5,.8,1);for(const k of[-.25,0,.25])boxAt('iron',f,u+k-.03,u+k+.03,...v(.08,.13),y+1.5,y+2.5);boxAt('iron',f,u-.42,u+.42,...v(.08,.12),y+1.97,y+2.03)}
     winV(f,u,s*W,s,y+4.3,1,1.5);for(const k of[-.78,.78])boxAt('iron',f,u+k-.27,u+k+.27,...v(.02,.09),y+4.25,y+5.85)}
    for(const a of[-3,3]){winU(f,s*L,a,s,y+4.3,1,1.5);winU(f,s*L,a,s,y+1.5,.8,1)}}
   boxAt('trim',f,-.95,.95,-W-.12,-W,y+.2,y+2.9);boxAt('iron',f,-.65,.65,-W-.2,-W-.1,y+.3,y+2.6);for(let i=0;i<3;i++)boxAt('stone',f,-1.5+i*.2,1.5-i*.2,-W-1.5+i*.4,-W,base,y+.1*(i+1));boxAt('brick',f,L*.4-.5,L*.4+.5,-.5,.5,R-1.8,R+1);
  }else if(b.style==='bern'){ // two-tower front of c.1760 on the footprint of 1838; u+ = front (south), v- = viewer's right
   const s=soup(rf),e=[[-6.5,-4.6],[-9.2,-4.2],[-11,-1.9],[-11,1.9],[-9.2,4.2],[-6.5,4.6]],AH=H-1.2;
   boxAt(w,f,-6.5,8,-W,W,base,H);boxAt('trim',f,-6.7,8.1,-W-.2,W+.2,H-.45,H);gable(rf,w,f,-6.5,9.5,-W,W,H,R);
   for(let i=0;i<5;i++){const[a,c]=e[i],[p,q]=e[i+1];soup(w).quad(f(a,base,c),f(p,base,q),f(p,AH,q),f(a,AH,c));soup(w).quad(f(a,AH,c),f(p,AH,q),f(p,base,q),f(a,base,c));s.tri(f(a*1.02,AH,c*1.05),f(p*1.02,AH,q*1.05),f(-6.5,R-1.6,0));s.tri(f(p*1.02,AH,q*1.05),f(a*1.02,AH,c*1.05),f(-6.5,R-1.6,0))}
   for(const k of[-1,1])for(const u of[-4.2,.2,4.6])winV(f,u,k*W,k,y+2.6,1.5,3.6);
   boxAt(w,f,8,10.4,-2.7,2.7,base,y+6.4);boxAt('trim',f,8,10.6,-2.8,2.8,y+6.2,y+6.6);gable(rf,w,f,8,10.4,-2.7,2.7,y+6.6,y+8.8,.25);
   winU(f,10.4,0,1,y,1.7,3.4);for(const v of[-1.8,1.8])winU(f,10.4,v,1,y+3.9,.75,1.3);cross(f,10.2,0,y+8.7,1.8);
   for(const k of[-1,1]){const c=k*4.25,q=1.6;boxAt(w,f,7.9,11.1,c-q,c+q,base,y+17);for(const t of[6.6,11.8,16.8])boxAt('trim',f,7.65,11.35,c-q-.25,c+q+.25,y+t,y+t+.4);
    for(const t of[2,8.1,13.2]){winU(f,11.1,c,1,y+t,1.05,2.3);winU(f,7.9,c,-1,y+Math.max(t,8.1),1.05,2.3);winV(f,9.5,c+k*q,k,y+t,1.05,2.3);if(t>8)winV(f,9.5,c-k*q,-k,y+t,1.05,2.3)}
    lathe(rf==='tile'?'copper':rf,f,9.5,c,[[2.3,y+17.2],[2.05,y+18.3],[1.5,y+19.4],[.95,y+20]],8);lathe(w,f,9.5,c,[[.95,y+19.6],[.95,y+22.6]],8);lathe('copper',f,9.5,c,[[1.3,y+22.5],[1.25,y+23.3],[.8,y+24.3],[0,y+24.9]],10);cross(f,9.5,c,y+24.7,2.8)}
   boxAt(w,f,-6.3,-3.9,-3.4,-1,H,H+4.2);boxAt('trim',f,-6.45,-3.75,-3.55,-.85,H+4,H+4.3);winV(f,-5.1,-3.4,-1,H+2.2,.6,1);lathe(w,f,-5.1,-2.2,[[.9,H+4.2],[.9,H+5.9]],8);lathe('copper',f,-5.1,-2.2,[[1.25,H+5.8],[1.15,H+6.6],[.6,H+7.6],[0,H+8.1]],10);cross(f,-5.1,-2.2,H+8,2);cross(f,-6.3,0,R,1.8);
  }else if(b.style==='fchurch'){ // u+ = front (street), one tower; low aisles from the plan's wider front part
   const N=5.75,T=10,E=-L,th=(T-E)/3;boxAt(w,f,E,T,-N,N,base,H);boxAt('trim',f,E-.2,T+.2,-N-.22,N+.22,H-.55,H);gable(rf,w,f,E+.75,T-.1,-N,N,H,R,.35);
   for(const k of[-1,1]){for(let i=0;i<=3;i++){const u=Math.min(Math.max(E+i*th,E+.45),T-.45);boxAt('trim',f,u-.45,u+.45,k>0?N:-N-.16,k>0?N+.16:-N,y,H-.5)}for(let i=0;i<3;i++)arch(f,'v',E+(i+.5)*th,k*N,k,y+6,1.55,4.1);
    const v0=k*N,v1=k*W,q=soup(rf),g=soup(w);boxAt(w,f,-5.6,T,Math.min(v0,v1),Math.max(v0,v1),base,y+3.9);const a=f(-6,y+3.75,v1+k*.35),b2=f(T+.35,y+3.75,v1+k*.35),c=f(T+.35,y+5.8,v0),d=f(-6,y+5.8,v0);k>0?q.quad(b2,c,d,a):q.quad(a,d,c,b2);
    for(const u of[-5.6,T]){const p1=f(u,y+3.9,v1),p2=f(u,y+3.9,v0),p3=f(u,y+5.7,v0);g.tri(p1,p2,p3);g.tri(p3,p2,p1)}for(const u of[-3,2.2,7.4])arch(f,'v',u,v1,k,y+1.5,.9,1.6);pin(w,f,T-.5,k*5.3,.5,H,H+2);pin(w,f,E+.5,k*5.25,.5,H,H+1.9)}
   slab(w,f,E,E+.6,[[-4.7,H],[-4.5,H+.5],[-3.3,H+2.6],[-2.3,H+4.5],[-1.75,H+4.8],[-1.3,H+5.7],[0,H+6.15],[1.3,H+5.7],[1.75,H+4.8],[2.3,H+4.5],[3.3,H+2.6],[4.5,H+.5],[4.7,H]]);
   for(const v of[-1.9,0,1.9])arch(f,'u',E,v,-1,H+.7+(v?0:.2),1.05,2.3,'trim');arch(f,'u',E,0,-1,H-3,.9,.9);boxAt('trim',f,E-.12,E,-.75,.75,H+4,H+5.1);cross(f,E+.3,0,H+6.1,1.3);
   const c=(T+L)/2,ts=[[3.2,base,y+6.2],[3.05,y+6.2,H],[2.9,H,y+18]];for(const[q,a,e]of ts){boxAt(w,f,c-q,c+q,-q-.35,q+.35,a,e);boxAt('trim',f,c-q-.3,c+q+.3,-q-.65,q+.65,e-.35,e+.1)}
   arch(f,'u',c+3.2,0,1,y,1.7,3.3);arch(f,'u',c+3.2,0,1,y+3.9,.95,1.7,'trim');for(const k of[-1,1]){arch(f,'u',c+k*3.05,0,k,y+7.6,1.2,2.5,'trim');arch(f,'v',c,k*3.4,k,y+7.6,1.2,2.5,'trim');arch(f,'u',c+k*2.9,0,k,y+13,1.7,3.4);arch(f,'v',c,k*3.25,k,y+13,1.7,3.4)}
   lathe(rf,f,c,0,[[5.1,y+18],[3.2,y+19.6],[1.35,y+22]],4);lathe(w,f,c,0,[[1,y+21.6],[1,y+23.2]],8);lathe(rf,f,c,0,[[1.35,y+23.1],[.8,y+24.1],[0,y+25.6]],8);cross(f,c,0,y+25.4,2.2);
  }else if(b.style==='fhouse'){ // surviving house: u+ = north gable, v+ = side to the church, lean-to at the north-west
   const s=soup(rf),o=.45,q=W*.95,a=f(-L-o,H-.25,-W-o),b2=f(L-.4,H-.25,-W-o),c=f(L-.4,H-.25,W+o),d=f(-L-o,H-.25,W+o),e=f(-L+q,R,0),g=f(L-.4,R,0);boxAt(w,f,-L,L,-W,W,base,H);boxAt('trim',f,-L-.2,L+.2,-W-.22,W+.22,H-.6,H-.05);
   s.quad(a,e,g,b2);s.quad(c,g,e,d);s.tri(d,e,a);slab(w,f,L-.5,L,[[-W,H],[-W,H+.9],[-W+1.2,H+.9],[0,R+.45],[W-1.2,H+.9],[W,H+.9],[W,H]]);for(const k of[-1,1])pin(w,f,L-.5,k*(W-.45),.5,H+.5,H+1.7);
   for(const v of[-1.1,1.1])arch(f,'u',L,v,1,H+1.4,.7,1.2);{const g=H+.9,em=(a,p)=>slab('trim',f,L-.05,L+a,p.map(([v,h])=>[v,g+h])); // Franciscan emblem on the gable, from the 1913 photograph: cross and two crossed arms
    em(.1,[[-.75,0],[-.75,.5],[-.55,1.3],[.55,1.3],[.75,.5],[.75,0]]);em(.2,[[-.19,1.2],[-.19,5.2],[0,5.45],[.19,5.2],[.19,1.2]]);
    for(const k of[-1,1])em(.2,[[0,4.08],[0,4.42],[k*.8,4.65],[k*.8,3.85]]); // the slab is a fan: convex pieces only
    for(const[k,a]of[[1,.28],[-1,.36]])for(const p of[[[-1.5,1.55],[-1.35,2.2],[-.1,2.95],[.3,2.5],[-.95,1.4]],[[-.1,2.85],[.62,3.55],[.88,3.3],[.2,2.5]],[[.55,3.45],[.6,3.95],[1.05,3.95],[1.12,3.5],[.85,3.25]]])em(a,p.map(([v,h])=>[k*v,h]))}
   
   for(let i=0;i<9;i++){const u=-L+2.6+i*(2*L-5.2)/8;arch(f,'v',u,W,1,y+4.9,1,1.75);winV(f,u,W,1,y+1.1,.9,1.5);if(u<L-14&&i!==4){arch(f,'v',u,-W,-1,y+4.9,1,1.75)}}winV(f,0,-W,-1,y+.6,1.3,2.3);
   winU(f,L,-3.2,1,y+4.7,1.1,1.8);winU(f,L,-3.6,1,y+.1,1.3,2.3);winU(f,L,2.8,1,y+1.1,.9,1.3);for(const v of[-3,3])arch(f,'u',-L,v,-1,y+4.9,1,1.75);
   const v0=-W,v1=-W-5.8,u0=L-12.7;boxAt(w,f,u0,L,v1,v0,base,y+4.4);boxAt('trim',f,u0-.1,L+.15,v1-.18,v0,y+4,y+4.4);const A=f(u0-.3,y+4.3,v1-.4),B2=f(L+.3,y+4.3,v1-.4),C=f(L+.3,H-.75,v0),E2=f(u0-.3,H-.75,v0);s.quad(A,E2,C,B2);
   for(const u of[u0,L]){const t=soup(w),p1=f(u,y+4.4,v1),p2=f(u,y+4.4,v0),p3=f(u,H-.85,v0);t.tri(p1,p2,p3);t.tri(p3,p2,p1)}winU(f,L,-W-3,1,y+1.2,1,1.4);for(const u of[L-3,L-9])winV(f,u,v1,-1,y+1.2,.9,1.4);
   for(const u of[-11,-3,5,13])boxAt('brick',f,u-.45,u+.45,-1.9,-1,R-3,R+1);
  }else if(b.style==='wdom'){ // wooden church without towers: body, narrower altar end (u-), ridge turret
   const B=-L+4.5,s=soup(rf),m=b.sm,AH=H-.8,hw=m?3.6:4.1,e=[[B,-hw],[-L+1.6,-hw],[-L,-hw*.45],[-L,hw*.45],[-L+1.6,hw],[B,hw]],pk=[B,m?R-3.2:R-4,0];
   boxAt('stone',f,B-.12,L+.12,-W-.12,W+.12,base,y+.45);boxAt(w,f,B,L,-W,W,base,H);if(m)hip(rf,f,B,L,-W,W,H,R,.7);else gable(rf,w,f,B,L,-W,W,H,R,.7);
   for(let i=0;i<5;i++){const[a,c]=e[i],[p,q]=e[i+1];soup(w).quad(f(a,base,c),f(p,base,q),f(p,AH,q),f(a,AH,c));soup(w).quad(f(a,AH,c),f(p,AH,q),f(p,base,q),f(a,base,c));const A=f(a-.3,AH-.1,c*1.1),C=f(p-.3,AH-.1,q*1.1),T=f(...pk);s.tri(A,C,T);s.tri(C,A,T)}
   const n=m?4:6;for(const k of[-1,1])for(let i=0;i<=n;i++){const u=B+.2+(L-B-.4)*i/n;boxAt('plank',f,u-.17,u+.17,k>0?W:-W-.14,k>0?W+.14:-W,y+.45,H-.75)}
   for(const k of[-1,1])for(let i=0;i<n;i++)winV(f,B+.2+(L-B-.4)*(i+.5)/n,k*W,k,y+(m?1.7:2.3),m?.9:1.1,m?1.5:2.2);for(const k of[-1,1])winV(f,B-1.4,k*hw,k,y+2.2,.9,1.7);
   winU(f,L,0,1,y+.3,m?1.4:1.9,m?2.4:3);for(const v of m?[-4,4]:[-5,5])winU(f,L,v,1,y+(m?1.9:2.5),1,m?1.5:2);
   if(!m){for(const v of[-2.6,0,2.6])winU(f,L+.72,v,1,y+7.4,.8,1.4);for(const k of[-1,1])boxAt('plank',f,L+.9,L+1.2,k*1.7-.14,k*1.7+.14,base,y+3.7);gable(rf,w,f,L,L+1.3,-2,2,y+3.7,y+5.1,.2);cross(f,L-.2,0,R,1.7)}
   const tu=m?(B+L)/2:B+(L-B)*.42,q=m?.8:1.1,th=m?1.3:2;boxAt(w,f,tu-q,tu+q,-q,q,R-1.4,R+th);for(const k of[-1,1])winU(f,tu+k*q,0,k,R+.3,.6,m?.7:1.1);lathe(rf,f,tu,0,[[q*1.75,R+th-.1],[q*1.35,R+th+.7],[q*.55,R+th+1.5],[0,R+th+(m?2.4:3.2)]],8);cross(f,tu,0,R+th+(m?2.2:3),m?1.3:1.8);
  }else if(b.style==='belf'){ // free-standing belfry at the street
   boxAt('stone',f,-L-.1,L+.1,-W-.1,W+.1,base,y+.4);boxAt(w,f,-L,L,-W,W,base,y+6);lathe(rf,f,0,0,[[L*1.62,y+5.9],[L*1.05,y+7.2]],4);boxAt(w,f,-L*.78,L*.78,-W*.78,W*.78,y+6,H);
   for(const k of[-1,1]){for(const t of[-1,1]){winU(f,k*L*.78,t*1.05,k,y+7.9,1.1,1.9);winV(f,t*1.05,k*W*.78,k,y+7.9,1.1,1.9)}boxAt('plank',f,-L*.8,L*.8,k*W*.79-.08,k*W*.79+.08,y+7.4,y+7.7)}
   winU(f,L,0,1,y+.3,1.4,2.3);lathe(rf,f,0,0,[[L*1.4,H-.1],[L*.75,H+1.7],[0,R]],4);cross(f,0,0,R-.1,1.7);
  }else if(b.style==='bcorp'){ // house of the friars, plans and front of 21 June 1838, 1 px = 0.0462 m; u+ north, v+ east (the drawn front)
   const X=q=>(q-943)*.0462,Z=q=>(q-1429)*.0462,flo=[1,4.9],win=(g,a,v,k)=>flo.forEach(t=>g(f,a,v,k,y+t,1.05,1.8));
   boxAt(w,f,-L,L,-1.8,W,base,H);boxAt(w,f,X(608),L,-W,-1.7,base,H);boxAt('trim',f,-L-.12,L+.12,W-.2,W+.12,base,y+.55);boxAt('trim',f,-L-.3,L+.3,W-.3,W+.3,H-.45,H);boxAt('trim',f,L-.3,L+.3,-W-.3,W+.3,H-.45,H);boxAt('trim',f,X(608),L,-W-.3,-W,H-.45,H);
   for(const u of[-L+.45,X(1080),L-.45])boxAt('trim',f,u-.45,u+.45,W,W+.16,y,H);hip(rf,f,-L,L,-W,W,H,R,.5);
   for(const q of[598,659,741,823,899,980,1133,1201,1271])win(winV,X(q),W,1);for(const q of[740,822,905,985])win(winV,X(q),-W,-1);for(const v of[-1.8,1.7])win(winU,L,v,1);win(winU,-L,1.5,-1);
   winV(f,X(660),-W,-1,y+.2,1.2,2.3);boxAt('stone',f,X(660)-1.2,X(660)+1.2,-W-2.2,-W,base,y+.2);
   const a0=X(1010),a1=X(1215),v0=Z(935);boxAt(w,f,a0,a1,v0,-W+.1,base,H);boxAt('trim',f,a0-.25,a1+.25,v0-.25,-W,H-.45,H);{const g=fr(...(p=>[p[0],p[2]])(f((a0+a1)/2,0,0)),b.a+Math.PI/2),h=(a1-a0)/2;gable(rf,w,g,v0,-.5,-h,h,H,R-.1,.4)}
   for(const q of[1010,1070,1140,1220,1300])win(winU,a0,Z(q),-1);for(const q of[1020,1215,1300])win(winU,a1,Z(q),1);winU(f,a1,Z(1140),1,y+.2,1.2,2.3);winU(f,a1,Z(1140),1,y+4.9,1.05,1.8);
   const c=X(1050);boxAt(w,f,c-1.55,c+1.55,W,Z(1597),base,y+7);boxAt(w,f,c-1.55,c+1.55,Z(1597),Z(1655),y+3.6,y+7);boxAt(w,f,c-1.7,c+1.7,Z(1655),Z(1750),base,y+7);{const g=fr(...(p=>[p[0],p[2]])(f(c,0,0)),b.a+Math.PI/2);gable(rf,w,g,W-1.5,Z(1750),-1.7,1.7,y+7,y+8.5,.25)}for(const k of[-1,1])winV(f,c,Z(1750),1,y+5+k*0,.6,.9),winU(f,c+k*1.55,Z(1625),k,y+4.7,.8,1.2);
   for(const[u,v]of[[-12,-1],[-2,-1],[13,-1],[7.8,-14]])boxAt('brick',f,u-.45,u+.45,v-.45,v+.45,R-2,R+.9);
  }else if(b.style==='zchurch'){ // Pokrovskaya church: u+ = front, towers v+-, chancel u-
   const C=(m,u,v,c,pr)=>{const s=soup(m),P=(q,h)=>{const k=q*c;return[[q,-q+k],[q,q-k],[q-k,q],[-q+k,q],[-q,q-k],[-q,-q+k],[-q+k,-q],[q-k,-q]].map(p=>f(u+p[0],h,v+p[1]))};
     for(let j=0;j+1<pr.length;j++){const A=P(...pr[j]),B=P(...pr[j+1]);for(let i=0;i<8;i++){const n=(i+1)%8;s.quad(A[i],B[i],B[n],A[n])}}const T=P(...pr[pr.length-1]);for(let i=1;i<7;i++)s.tri(T[0],T[i+1],T[i])},
    N=5.2,F=17.1,t0=-7,t1=2.4,band=(u0,u1,v0,v1)=>{boxAt('trim',f,u0-.3,u1+.3,v0-.3,v1+.3,H-.55,H);boxAt('trim',f,u0-.12,u1+.12,v0-.12,v1+.12,base,y+2.7);boxAt('trim',f,u0-.22,u1+.22,v0-.22,v1+.22,y+2.7,y+3)};
   // nave with chancel, transept, their roofs
   boxAt(w,f,-L,F-.6,-N,N,base,H);boxAt(w,f,t0,t1,-W,W,base,H);band(-L,t0,-N,N);band(t0,t1,-W,W);
   gable(rf,w,f,-L+.6,F-.8,-N,N,H,R,.25);{const g=fr(b.x,b.z,b.a+Math.PI/2),m=(t0+t1)/2,h=(t1-t0)/2;gable(rf,w,(u,Y,v)=>g(u,Y,v-m),-W+.6,W-.6,-h,h,H,R-.1,.2)
    // curved gables of the transept (in the turned frame u -> v)
    const pr=[[-h,H],[-h,H+1.1],[-h+.6,H+1.2],[-2.7,H+2.1],[-1.9,H+3.2],[-1,H+3.6],[1,H+3.6],[1.9,H+3.2],[2.7,H+2.1],[h-.6,H+1.2],[h,H+1.1],[h,H]];
    for(const k of[-1,1]){slab(w,(u,Y,v)=>f(m+v,Y,u),Math.min(k*W,k*(W-.6)),Math.max(k*W,k*(W-.6)),pr);boxAt('trim',f,m-.75,m+.75,k*(W-.3)-.42,k*(W-.3)+.42,H+3.5,H+4.3);
     for(const p of[t0+.55,m-2.1,m+2.1,t1-.55])boxAt('trim',f,p-.4,p+.4,k>0?W:-W-.17,k>0?W+.17:-W,y+3,H-.5);
     arch(f,'v',m,k*W,k,y+4.2,1.4,2.8);arch(f,'v',m,k*W,k,y+8.6,1.4,3);boxAt('trim',f,m-1.9,m+1.9,k>0?W:-W-.14,k>0?W+.14:-W,H+.9,H+1.15)}}
   slab(w,f,-L,-L+.6,[[-N,H],[-N,H+1],[-3.3,H+1.9],[-2.2,H+3.3],[-1,H+3.8],[1,H+3.8],[2.2,H+3.3],[3.3,H+1.9],[N,H+1],[N,H]]);
   // low lean-to rooms: between transept and tower, and beside the chancel
   for(const k of[-1,1])for(const[a,e,wd]of[[t1,11.3,W-.8],[-10.8,t0,W-.8]]){const v0=k*N,v1=k*wd,E=y+6.6,T=y+9.3,g=soup(w),q=soup(rf);boxAt(w,f,a,e,Math.min(v0,v1),Math.max(v0,v1),base,E);boxAt('trim',f,a-.02,e+.02,Math.min(v1,v1+k*.12),Math.max(v1,v1+k*.12),base,y+2.7);boxAt('trim',f,a-.02,e+.02,Math.min(v1,v1+k*.25),Math.max(v1,v1+k*.25),E-.35,E);
    const o=a<t0?.3:0,A=f(a-o,E-.1,v1+k*.45),B2=f(e,E-.1,v1+k*.45),c2=f(e,T,v0),d=f(a-o,T,v0);k>0?q.quad(B2,c2,d,A):q.quad(A,d,c2,B2);for(const u of[a,e]){const p1=f(u,E,v1),p2=f(u,E,v0),p3=f(u,T-.1,v0);g.tri(p1,p2,p3);g.tri(p3,p2,p1)}
    const n=a<t0?1:2;for(let i=0;i<n;i++)arch(f,'v',a+(e-a)*(i+.5)/n,v1,k,y+3.7,1.1,1.8);if(n>1)for(const s of[.27,.73])arch(f,'v',a+(e-a)*s,v0,k,y+9.8,1,2.7,'trim')}
   for(const k of[-1,1])arch(f,'v',-14.2,k*N,k,y+7.5,1.4,3.4);arch(f,'u',-L,0,-1,y+8,1.4,3,'trim');
   // front between the towers: three slightly projecting bays, two windows, door, curved gable with a block
   boxAt(w,f,F-1.2,F,-3.8,3.8,base,H+1.9);boxAt(w,f,F,F+.3,-1.75,1.75,base,H+1.9);boxAt('trim',f,F-.2,F+.35,-3.7,3.7,H-.55,H);boxAt('trim',f,F,F+.65,-2,2,H-.55,H);boxAt('trim',f,F-.2,F+.3,-3.7,3.7,H+1.7,H+2);boxAt('trim',f,F,F+.55,-1.95,1.95,H+1.7,H+2);
   boxAt('trim',f,F,F+.12,-3.7,3.7,y,y+3);boxAt('trim',f,F,F+.42,-1.85,1.85,y,y+3);for(const k of[-1,1])boxAt('trim',f,F+.3,F+.46,k*1.4-.33,k*1.4+.33,y+3,H-.5);
   slab(w,f,F-.6,F,[[-3.7,H+1.9],[-3.3,H+2.3],[-2.6,H+3.6],[-2,H+3.9],[-1.2,H+3.4],[1.2,H+3.4],[2,H+3.9],[2.6,H+3.6],[3.3,H+2.3],[3.7,H+1.9]]);boxAt(w,f,F-.75,F+.1,-.75,.75,H+3.2,H+4.9);boxAt('trim',f,F-.9,F+.25,-.95,.95,H+4.8,H+5.1);cross(f,F-.35,0,H+5.1,1.8);
   arch(f,'u',F+.42,0,1,y,1.5,2.9);arch(f,'u',F+.3,0,1,y+4.4,1.35,2.9);arch(f,'u',F+.3,0,1,y+8.6,1.35,3.1);
   // towers
   for(const k of[-1,1]){const u=14.3,v=k*6.8,q=3.2;C(w,u,v,.3,[[q,base],[q,H+2.1]]);C('trim',u,v,.3,[[q+.12,base],[q+.12,y+2.7],[q+.22,y+2.7],[q+.22,y+3],[q,y+3]]);C('trim',u,v,.3,[[q,H-.7],[q+.35,H-.45],[q+.35,H],[q,H+.05]]);C('trim',u,v,.3,[[q,H+1.8],[q+.22,H+1.9],[q+.22,H+2.15],[2.5,H+2.4]]);
    C(w,u,v,.42,[[2.65,H+2.1],[2.6,y+23]]);C('trim',u,v,.42,[[2.6,y+22.4],[2.95,y+22.7],[2.95,y+23.05],[2.5,y+23.1]]);C(w,u,v,.42,[[2.5,y+23],[2.45,y+24.4],[2.1,y+25.2],[1.75,y+25.5],[1.7,y+26.5],[1.25,y+26.7]]);C('trim',u,v,.42,[[1.75,y+26.3],[1.9,y+26.4],[1.9,y+26.65],[1.2,y+26.75]]);
    C(w,u,v,.42,[[1.2,y+26.7],[1.15,y+29.2]]);C('trim',u,v,.42,[[1.15,y+28.9],[1.45,y+29.1],[1.45,y+29.35],[1,y+29.4]]);lathe('copper',f,u,v,[[1.5,y+29.3],[1.55,y+30],[1.2,y+30.8],[.5,y+31.4],[.22,y+32],[0,y+32.6]],8);cross(f,u,v,y+32.4,2.2);
    for(const[ax,p,c,s,o]of[['u',u+q,v,1,1],['v',v+k*q,u,k,1],['u',u-q,v,-1,0],['v',v-k*q,u,-k,0]]){const e=ax==='u'?u+s*2.6:v+s*2.6,d=ax==='u'?u+s*1.15:v+s*1.15,m=ax==='u'?u+s*2.45:v+s*2.45,A=(z,...r)=>ax==='u'?arch(f,'u',z,c,s,...r):arch(f,'v',u,z,s,...r);
     if(o)A(p,y+8.3,1.1,3.7);A(e,H+3.3,1.05,3.2,o?'glass':'trim',.1);A(e,y+21,1,1,'trim',.1);A(m,y+23.3,1.2,1.2,'trim',.12);A(d,y+27.1,.75,1.5);
     for(const t of[-1.25,1.25]){const a=e+s*.1;ax==='u'?boxAt('trim',f,a-.13,a+.13,c+t-.22,c+t+.22,H+2.4,y+22.5):boxAt('trim',f,u+t-.22,u+t+.22,a-.13,a+.13,H+2.4,y+22.5);if(o){const g=p+s*.08,z=t*1.45;ax==='u'?boxAt('trim',f,g-.1,g+.1,c+z-.3,c+z+.3,y+3,H-.5):boxAt('trim',f,u+z-.3,u+z+.3,g-.1,g+.1,y+3,H-.5)}}
     // scrolls on the crowning tier
     for(const t of[-1,1]){const a=ax==='u'?u+s*2.15:v+s*2.15;ax==='u'?boxAt('trim',f,a-.35,a+.45,c+t*1.35-.25,c+t*1.35+.25,y+23,y+25.1):boxAt('trim',f,u+t*1.35-.25,u+t*1.35+.25,a-.35,a+.45,y+23,y+25.1)}}}
   cross(f,(t0+t1)/2,0,R-.1,2);
  }else if(b.style==='zhouse'){ // surviving house: u+ = east (river), v+ = south front; wing to the north at the river end
   const s=soup(rf),o=.45,z0=-29.05,a0=L-14,am=L-7,e1=H-.2,win=(g,a,v,k)=>{for(const t of[1,4.8])g(f,a,v,k,y+t,1.05,1.75)},nic=(ax,p,c,k,t)=>ax==='v'?boxAt('trim',f,p-.4,p+.4,k>0?c:c-.07,k>0?c+.07:c,y+t,y+t+1.5):boxAt('trim',f,k>0?c:c-.07,k>0?c+.07:c,p-.4,p+.4,y+t,y+t+1.5),low=y-5;
   boxAt(w,f,-L,L,-W,W,low,H);boxAt(w,f,a0,L,z0,-W+.1,low,H);
   for(const[a,e]of[[y-.05,y+.15],[y+3.75,y+4.05],[H-.5,H]]){const d=a>H-1?.28:.12;boxAt('trim',f,-L-d,L+d,W-.1,W+d,a,e);boxAt('trim',f,-L-d,-L+.1,-W-d,W+d,a,e);boxAt('trim',f,-L-d,a0,-W-d,-W+.1,a,e);boxAt('trim',f,L-.1,L+d,z0-d,W+d,a,e);boxAt('trim',f,a0-d,a0+.1,z0-d,-W,a,e);boxAt('trim',f,a0-d,L+d,z0-d,z0+.1,a,e)}
   // roofs: the north wing hipped at both ends, the long wing with a gable to the church
   {const g=fr(b.x,b.z,b.a+Math.PI/2);hip(rf,(u,Y,v)=>g(u,Y,v-am),z0,W,-7,7,e1,R+.3,o)}
   const A=f(-L-o,e1,-W-o),B2=f(a0+.3,e1,-W-o),C=f(a0+.3,e1,W+o),E=f(-L-o,e1,W+o),G=f(-L-o,R,0),J=f(am,R,0);s.quad(A,G,J,B2);s.quad(C,J,G,E);
   {const g=soup(w),p=f(-L,H,-W),q=f(-L,H,W),r=f(-L,R-.15,0);g.tri(p,q,r);g.tri(r,q,p)}for(const v of[-.6,.6])winU(f,-L,v,-1,H+.9,.7,1);
   const n=14,st=(2*L-1.6)/n;for(let i=0;i<n;i++){const u=-L+.8+(i+.5)*st;if(i===10){winV(f,u,W,1,y+.2,1.3,2.6);winV(f,u,W,1,y+4.8,1.05,1.75)}else win(winV,u,W,1);if(i<9)win(winV,u,-W,-1);if(i%2)boxAt('trim',f,u+st/2-.35,u+st/2+.35,W,W+.15,y,H-.45);else if(i<n-1)for(const t of[1.1,4.9])nic('v',u+st/2,W,1,t)}
   for(const u of[-L+.45,L-.45])boxAt('trim',f,u-.45,u+.45,W,W+.15,y,H-.45);for(const v of[-W+.45,0,W-.45])boxAt('trim',f,-L-.15,-L,v-.45,v+.45,y,H-.45);
   win(winU,-L,-2.9,-1);for(const t of[1.1,4.9])nic('u',2.7,-L,-1,t);
   for(let i=0;i<9;i++){const v=z0+2+i*3.75;win(winU,L,v,1);if(v<-W-1.5)win(winU,a0,v,-1);if(i%2)boxAt('trim',f,L,L+.15,v+1.5,v+2.2,y,H-.45)}for(const u of[am-4,am,am+4])win(winV,u,z0,-1);
   {const u=-L+.8+10.5*st;for(let i=0;i<4;i++)boxAt('stone',f,u-1.5,u+1.5,W,W+.6+i*.5,base,y+.15-i*.28)}
   for(const[u,v]of[[-16,1.2],[-4,1.2],[7,1.2],[am+1,-22],[am+1,-12]])boxAt('brick',f,u-.45,u+.45,v-.45,v+.45,R-1.4,R+.9);
  }else if(b.style==='ncross'){ // wooden cross-shaped church on the 1778 outline: u+ = entrance (west), altar u-
   const n=5.15,m=4.9,g=fr(b.x,b.z,b.a+Math.PI/2),P=(ax,p,c,s)=>ax==='v'?boxAt('plank',f,p-.17,p+.17,s>0?c:c-.14,s>0?c+.14:c,y+.5,H-.35):boxAt('plank',f,s>0?c:c-.14,s>0?c+.14:c,p-.17,p+.17,y+.5,H-.35);
   for(const[a,e,c,d]of[[-L,L,-n,n],[-m,m,-W,W]]){boxAt('stone',f,a-.12,e+.12,c-.12,d+.12,base,y+.5);boxAt(w,f,a,e,c,d,base,H)}
   gable(rf,w,f,-L,L,-n,n,H,R,.6);gable(rf,w,g,-W,W,-m,m,H,R-.2,.6);
   for(const k of[-1,1]){for(const t of[-1,1]){for(const q of[m+.3,L-.17])P('v',t*q,k*n,k);for(const q of[n+.3,W-.17])P('u',t*q,k*m,k)}
    for(const t of[-n+.17,-1.7,1.7,n-.17])P('u',t,k*L,k);for(const t of[-m+.17,-1.6,1.6,m-.17])P('v',t,k*W,k);
    winV(f,0,k*W,k,y+2.4,1.2,2.3);for(const t of[-1,1]){winV(f,t*8.2,k*n,k,y+2.4,1.1,2.1);winU(f,k*m,t*8,k,y+2.4,1.1,2.1)}
    winV(f,0,k*(W+.62),k,H+1.2,.8,1.2)}
   winU(f,L+.62,0,1,H+1.2,.8,1.2);winU(f,-L,0,-1,y+3.2,1,1.8);winU(f,L,0,1,y+.4,1.8,3);
   // porch
   for(const k of[-1,1])boxAt('plank',f,L+2.1,L+2.4,k*2.1-.15,k*2.1+.15,base,y+3.6);boxAt('plank',f,L,L+2.6,-2.4,2.4,base,y+.35);gable(rf,w,f,L,L+2.5,-2.4,2.4,y+3.6,y+5.3,.25);
   // central octagon with a stepped roof and lantern
   lathe(w,f,0,0,[[4,H+1],[4,R+2.6]],8);lathe('plank',f,0,0,[[4.1,R+2.3],[4.1,R+2.6]],8);for(let i=0;i<8;i+=1){const a=i*Math.PI/4,c=fr(...(p=>[p[0],p[2]])(f(0,0,0)),b.a+a);winU(c,4*Math.cos(Math.PI/8),0,1,R+.4,.9,1.5)}
   lathe(rf,f,0,0,[[4.7,R+2.5],[3.9,R+3.7],[2.6,R+5],[1.5,R+5.8]],8);lathe(w,f,0,0,[[1.25,R+5.6],[1.25,R+7.4]],8);lathe(rf,f,0,0,[[1.65,R+7.3],[1.6,R+7.9],[1,R+8.9],[.3,R+9.6],[0,R+10.2]],8);cross(f,0,0,R+10,2);
   for(const u of[-L+.4,L-.4])cross(f,u,0,R-.1,1.3);
  }else if(b.style==='mchurch'){ // wooden church on the 1778 outline: u+ = front, chancel u-; broad body read as a nave with low aisles
   const B=-L+10.3,N=5.5,C=4.9,s=soup(rf),g=soup(w),E=y+3.9,T=y+6.6,HC=H-1;
   boxAt('stone',f,B-.12,L+.12,-W-.12,W+.12,base,y+.45);boxAt('stone',f,-L-.12,B,-C-.12,C+.12,base,y+.45);
   boxAt(w,f,B,L,-N,N,base,H);gable(rf,w,f,B,L,-N,N,H,R,.6);boxAt(w,f,-L,B,-C,C,base,HC);hip(rf,f,-L,B+3.5,-C,C,HC,R-2.6,.6);
   for(const k of[-1,1]){const v0=k*N,v1=k*W;boxAt(w,f,B,L-.02,Math.min(v0,v1),Math.max(v0,v1),base,E);const a=f(B-.5,E-.2,v1+k*.5),b2=f(L+.5,E-.2,v1+k*.5),c=f(L+.5,T,v0),d=f(B-.5,T,v0);k>0?s.quad(b2,c,d,a):s.quad(a,d,c,b2);
    for(const u of[B,L-.02]){const p1=f(u,E,v1),p2=f(u,E,v0),p3=f(u,T-.1,v0);g.tri(p1,p2,p3);g.tri(p3,p2,p1)}
    for(let i=0;i<=5;i++){const u=B+.17+(L-B-.34)*i/5;boxAt('plank',f,u-.17,u+.17,k>0?W:-W-.14,k>0?W+.14:-W,y+.45,E-.35)}
    for(let i=0;i<5;i++)winV(f,B+.17+(L-B-.34)*(i+.5)/5,v1,k,y+1.5,1,1.5);
    winV(f,-L+5.2,k*C,k,y+2.4,1.1,2.2);for(const u of[-L+.17,-L+7.6])boxAt('plank',f,u-.17,u+.17,k>0?C:-C-.14,k>0?C+.14:-C,y+.45,HC-.35);
    for(const v of[N-.17,1.9])boxAt('plank',f,L,L+.14,k*v-.17,k*v+.17,y+.45,H-.3);boxAt('plank',f,L,L+.14,k*(W-.17)-.17,k*(W-.17)+.17,y+.45,E-.3);
    winU(f,L,k*3.6,1,y+2.8,1,2);winU(f,L,k*8.3,1,y+1.5,1,1.5);winU(f,L+.62,k*1.6,1,H+1.4,.8,1.3);boxAt('plank',f,L+2.4,L+2.7,k*2.2-.15,k*2.2+.15,base,y+3.7)}
   boxAt('plank',f,L-.02,L+.16,-N,N,H-.25,H+.05);winU(f,L,0,1,y+.4,1.9,3);winU(f,L,0,1,y+5.6,1.3,1.2);boxAt('plank',f,L,L+2.9,-2.6,2.6,base,y+.35);gable(rf,w,f,L,L+2.8,-2.5,2.5,y+3.7,y+5.3,.25);
   const t=L-6,q=1.15;boxAt(w,f,t-q,t+q,-q,q,R-1.4,R+2);for(const k of[-1,1])winU(f,t+k*q,0,k,R+.4,.7,1.1),winV(f,t,k*q,k,R+.4,.7,1.1);lathe(rf,f,t,0,[[q*1.75,R+1.9],[q*1.35,R+2.7],[q*.5,R+3.6],[0,R+5.4]],8);cross(f,t,0,R+5.2,1.7);cross(f,-L+4.6,0,R-2.7,1.3);
  }else if(b.style==='mhouse'){ // one-storey wooden house on the 1778 outline; v- = side to the yard
   boxAt('stone',f,-L-.1,L+.1,-W-.1,W+.1,base,y+.5);boxAt(w,f,-L,L,-W,W,base,H);hip(rf,f,-L,L,-W,W,H,R,.7);const n=Math.round(2*L/4.2),st=(2*L-1)/n,m=Math.floor(n/2),d=b.sm?1:-1;
   for(let i=0;i<n;i++){const u=-L+.5+(i+.5)*st;for(const k of[-1,1]){if(k===d&&i===m){winV(f,u,k*W,k,y+.4,1.3,2.3);const v0=k*W,v1=k*(W+2.3);boxAt('plank',f,u-2,u+2,Math.min(v0,v1),Math.max(v0,v1),base,y+.35);for(const t of[-1.8,1.8])boxAt('plank',f,u+t-.13,u+t+.13,v1-.13-k*.15,v1+.13-k*.15,y,y+3);
      const c=f(u,0,0),h=fr(c[0],c[2],b.a+Math.PI/2);gable(rf,w,h,k>0?W-1:-W-2.3,k>0?W+2.3:-W+1,-2,2,y+3,y+4.5,.2)}else winV(f,u,k*W,k,y+1.5,.95,1.4)}}
   for(const k of[-1,1])for(const v of[-4,0,4])winU(f,k*L,v,k,y+1.5,.95,1.4);for(const u of b.sm?[-5,6]:[-9,1,10])boxAt('brick',f,u-.45,u+.45,.6,1.5,R-1.4,R+.9);
  }else if(b.style==='twin'){const T=Math.min(W*.42,4),m=w==='wood';boxAt(w,f,-L,L-2*T,-W+1,W-1,base,H);gable(rf,w,f,-L,L-T,-W+1,W-1,H,R);
   boxAt(w,f,L-2*T,L,-W,W,base,H);lathe(w,f,-L,0,[[W*.62,base],[W*.62,H-1.5]],8);lathe(rf,f,-L,0,[[W*.7,H-1.5],[0,R-2]],8);
   soup(w).tri(f(L,H,-W+2*T),f(L,R-.5,0),f(L,H,W-2*T));soup(w).tri(f(L,H,W-2*T),f(L,R-.5,0),f(L,H,-W+2*T));
   for(const s of[-1,1]){const v=s*(W-T),k=m?1.35:1.5;boxAt(w,f,L-2*T,L,v-T,v+T,base,H+.5);boxAt('trim',f,L-2*T-.3,L+.3,v-T-.3,v+T+.3,H+.3,H+.9);boxAt(w,f,L-2*T+.4,L-.4,v-T+.4,v+T-.4,H,y+b.h*k);
    winU(f,L-.4,v,1,H+1.4,1.2,2.2);winV(f,L-T,v+s*(T-.4),s,H+1.4,1.2,2.2);winU(f,L,v,1,y+b.h*.45,1.1,2);baroque(m?'shingle':'copper',w,f,L-T,v,T*.86,y+b.h*k)}
   winU(f,L,0,1,y,1.8,3.4);winU(f,L,0,1,y+b.h*.6,1.4,2.4);cross(f,L-T,0,R-.3);for(const s of[-1,1])row(f,-L+1,L-2*T-1,s*(W-1),s,y+b.h*.45,1.3,3,4.6);
   if(!m)baroque('copper',w,f,-L*.35,0,1.6,R-1);
  }else if(b.style==='one'){const T=3.4;boxAt(w,f,-L,L,-W,W,base,H);gable(rf,w,f,-L+1,L,-W,W,H,R);lathe(w,f,-L,0,[[W*.65,base],[W*.65,H-1]],8);lathe(rf,f,-L,0,[[W*.73,H-1],[0,R-2]],8);
   boxAt(w,f,L-2*T,L+.6,-T,T,base,R+3);boxAt('trim',f,L-2*T-.3,L+.9,-T-.3,T+.3,R+2.7,R+3.3);baroque(w==='wood'?'shingle':'copper',w,f,L-T,0,T*.85,R+3.2);
   winU(f,L+.6,0,1,y,1.8,3.2);winU(f,L+.6,0,1,H-2.5,1.3,2.4);winU(f,L+.6,0,1,R-.6,1.3,2.2);for(const s of[-1,1])row(f,-L+1,L-2*T,s*W,s,y+b.h*.4,1.3,2.8,4.6);
  }else if(b.style==='nativ'){ // Nativity church: u+ = entrance (west), altar u-. Walls from the foundations dug in 1995-96 (Levko 2004, fig. 72): nave 11.5 m wide, ends 13.4 m, shallow apse; attic cube, dome with lantern, four corner cupolas and round dormers from photographs
   const q=5,N=5.75,A=H+2.7,g=fr(b.x,b.z,b.a+Math.PI/2),d='green',sh='shingle',AP=3.3,AD=1.6,arc=[-3,-2,-1,0,1,2,3].map(i=>[-L-AD*Math.cos(i*Math.PI/6),AP*Math.sin(i*Math.PI/6)]);
   const ar=v=>v.toArray?v.toArray():[...v],c0=ar(f(0,y+3,0)),two=(m,...p)=>{const[a,b,c]=p.map(ar),n=[0,1,2].map(i=>(b[(i+1)%3]-a[(i+1)%3])*(c[(i+2)%3]-a[(i+2)%3])-(b[(i+2)%3]-a[(i+2)%3])*(c[(i+1)%3]-a[(i+1)%3])),o=n.reduce((t,v,i)=>t+v*((a[i]+b[i]+c[i])/3-c0[i]),0);if(o<0)p.reverse();p.length===3?soup(m).tri(...p):soup(m).quad(...p)}; // one face, turned outwards
   for(const[m,o,y0,y1]of[[w,0,base,H],['stone',.15,base,y+.5],['trim',.12,H-1.5,H-1.25],['trim',.3,H-.55,H-.1]]){
    boxAt(m,f,-q-.1,q+.1,-N-o,N+o,y0,y1);for(const k of[-1,1])boxAt(m,f,k>0?q-o:-L-o,k>0?L+o:-q+o,-W-o,W+o,y0,y1);
    for(let i=0;i<6;i++){const a=arc[i],c=arc[i+1],e=1+o/AD,yt=Math.min(y1,H-.12),P=([u,v],Y)=>f(-L+(u+L)*e,Y,v*(1+o/AP));two(m,P(a,y0),P(c,y0),P(c,yt),P(a,yt));if(y1<H-1)two(m,P(a,y1),P(c,y1),f(-L,y1,0))}}
   // hipped roofs over the two ends, leaning on the attic; the apse under the same slope
   for(const k of[-1,1]){const E=k*(L+.45),V=W+.45,h=H-.1,t=H+2.45,c=k*q;two(sh,f(E,h,-V),f(E,h,V),f(c,t,3),f(c,t,-3));for(const v of[-1,1]){two(sh,f(E,h,v*V),f(c-k*.35,h,v*V),f(c-k*.35,t,v*3));two(sh,f(E,h,v*V),f(c-k*.35,t,v*3),f(c,t,v*3));two(w,f(c-k*.3,h,v*V),f(c-k*.3,t,v*3),f(c-k*.3,h,v*3))}}
   for(let i=0;i<6;i++){const a=arc[i],c=arc[i+1],P=([u,v])=>f(-L+(u+L)*1.28,H-.1,v*1.14);two(sh,P(a),P(c),f(-L+.9,H+.42,0))}
   // pediments over the middle of the long sides
   gable(sh,w,g,-N,N,-q,q,H,H+2.5,.35);
   for(const k of[-1,1]){const E=k*N;two(w,g(E+k*.38,H-.1,-q-.3),g(E+k*.38,H-.1,q+.3),g(E+k*.38,H+2.45,0));
    for(const t of[-1,1])two('trim',g(E+k*.4,H-.1,t*(q+.35)),g(E+k*.4,H+.35,t*(q+.35)),g(E+k*.4,H+2.75,0),g(E+k*.4,H+2.3,0));
    // side door, window over it, tall windows; pilasters
    winU(g,E,0,k,y+.1,1.4,2.2);boxAt('stone',g,Math.min(E,E+k*.9),Math.max(E,E+k*.9),-1.2,1.2,base,y+.12);winU(g,E,0,k,y+3.7,1.3,1.6);
    for(const v of[-2.7,2.7]){boxAt('trim',g,Math.min(E,E+k*.05),Math.max(E,E+k*.05),v-.85,v+.85,y+1.4,y+4.6);winU(g,E+k*.03,v,k,y+1.6,1.15,2.7)}
    for(const v of[-4.6,-1.45,1.45,4.6])boxAt('trim',g,Math.min(E,E+k*.13),Math.max(E,E+k*.13),v-.3,v+.3,y+.5,H-1.4);
    // ends: corner pilasters, blind panel and a small window
    for(const e of[-1,1]){const c=e*(L+q)/2,F=k*W;for(const u of[e*(L-.4),e*(q+.4)])boxAt('trim',f,u-.4,u+.4,Math.min(F,F+k*.13),Math.max(F,F+k*.13),y+.5,H-1.4);boxAt('trim',f,c-.95,c+.95,Math.min(F,F+k*.06),Math.max(F,F+k*.06),y+3.1,y+5.1);winV(f,c,F,k,y+1.1,.75,1.3);
     const G=e*L;boxAt('trim',f,Math.min(G,G+e*.13),Math.max(G,G+e*.13),k*(W-.4)-.4,k*(W-.4)+.4,y+.5,H-1.4);winU(f,G,k*(e>0?4.6:5),e,y+1.1,.75,1.3)}}
   // west door and the altar window
   winU(f,L,0,1,y+.1,1.7,2.8);boxAt('stone',f,L,L+1.2,-1.7,1.7,base,y+.12);winU(f,L,0,1,y+4,1.3,1.5);for(const v of[-2,2])boxAt('trim',f,L,L+.13,v-.35,v+.35,y+.5,H-1.4);
   winU(f,-L-AD-.02,0,-1,y+1.6,1.1,2.3);
   boxAt(w,f,-q,q,-q,q,H-.2,A);boxAt('trim',f,-q-.25,q+.25,-q-.25,q+.25,A-.35,A);
   const Rd=4.3,D0=A+.35;lathe('trim',f,0,0,[[Rd+.3,A-.05],[Rd+.3,D0],[Rd-.2,D0]],24);
   lathe(sh,f,0,0,[0,.16,.32,.48,.64,.8,.92].map(t=>[Rd*Math.cos(t*1.37),D0+Rd*.98*Math.sin(t*1.37)]),24);
   const T=D0+Rd*.9;lathe('trim',f,0,0,[[1.75,T-.3],[1.75,T+.2],[1.5,T+.35]],8);lathe(w,f,0,0,[[1.42,T],[1.42,T+3.5]],8);lathe('trim',f,0,0,[[1.45,T+3.2],[1.75,T+3.4],[1.75,T+3.6],[1,T+3.7]],8);
   for(const k of[-1,1]){winU(f,k*1.33,0,k,T+.9,.6,1.8);winV(f,0,k*1.33,k,T+.9,.6,1.8)}onion(d,f,0,0,1.45,T+3.55);
   for(const su of[-1,1])for(const sv of[-1,1]){const u=su*(q-1.05),v=sv*(q-1.05);boxAt(w,f,u-1.05,u+1.05,v-1.05,v+1.05,A-.1,A+.4);lathe(w,f,u,v,[[.92,A+.3],[.92,A+3]],8);lathe('trim',f,u,v,[[.95,A+2.75],[1.2,A+2.95],[1.2,A+3.1],[.6,A+3.2]],8);
    winU(f,u+su*.86,v,su,A+.8,.5,1.5);winV(f,u,v+sv*.86,sv,A+.8,.5,1.5);onion(d,f,u,v,.82,A+3.1)}
   for(const a of[f,g])for(const k of[-1,1]){const n=12,c=D0+1.25,E=k*(Rd+.12),p=(r,i,x)=>a(x,c+r*Math.sin(i/n*2*Math.PI),r*Math.cos(i/n*2*Math.PI));
    for(let i=0;i<n;i++){const s=soup('trim'),t=soup('glass'),z=k*2.6;s.quad(p(1,i,E),p(1,i,z),p(1,i+1,z),p(1,i+1,E));s.quad(p(1,i+1,E),p(1,i+1,z),p(1,i,z),p(1,i,E));s.quad(p(1,i,E),p(1,i+1,E),p(.62,i+1,E),p(.62,i,E));s.quad(p(.62,i,E),p(.62,i+1,E),p(1,i+1,E),p(1,i,E));t.tri(p(.64,i,E-k*.05),p(.64,i+1,E-k*.05),a(E-k*.05,c,0));t.tri(a(E-k*.05,c,0),p(.64,i+1,E-k*.05),p(.64,i,E-k*.05))}}
  }else if(b.style==='cross'){const q=Math.min(L,W)*.42,d='green';boxAt(w,f,-L,L,-q,q,base,H);boxAt(w,f,-q,q,-W,W,base,H);gable(rf,w,f,-L,L,-q,q,H,H+3);
   const g=fr(b.x,b.z,b.a+Math.PI/2);gable(rf,w,g,-W,W,-q,q,H,H+3);lathe(w,f,0,0,[[q*.85,H],[q*.85,R+1.5]],8);onion(d,f,0,0,q*.8,R+1.5);
   if(L>8.5)for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const r=q*.33;lathe(w,f,u*(L-q),v*(W-q),[[r,H],[r,H+4.4]],8);onion(d,f,u*(L-q),v*(W-q),r*1.05,H+4.4)}
   winU(f,L,0,1,y,1.5,2.6);for(const s of[-1,1]){winV(f,0,s*W,s,y+2,1.2,2);winV(f,L*.7,s*q,s,y+2,.9,1.7);winV(f,-L*.7,s*q,s,y+2,.9,1.7)}
  }else{ // synagogue, from two photos of 1901-18: box, roof and windows measured by fitting a camera to each photo; scale = the width on the 1778 plan. Brick annexes of c. 1870-75 left out
   const A=L+.45,B=W+.45,E=y+7.4,G=y+11.75,a=A-2.75,c=B-3.4,g=fr(b.x,b.z,b.a+Math.PI/2),q=soup('shingle'),two=(P,Q,X,Z)=>q.quad(P,Q,X,Z);
   boxAt('stone',f,-L-.1,L+.1,-W-.1,W+.1,base,y+.4);boxAt(w,f,-L,L,-W,W,base,E-.2);
   for(let h=.85;h<6.7;h+=.45)boxAt('beam',f,-L-.025,L+.025,-W-.025,W+.025,y+h,y+h+.07);   // log courses
   boxAt('plank',f,-L-.14,L+.14,-W-.14,W+.14,y+6.75,E-.25);boxAt('beam',f,-A+.08,A-.08,-B+.08,B-.08,E-.28,E-.04);   // cornice
   for(const k of[-1,1]){two(f(-A,E,k*B),f(-a,G,k*c),f(a,G,k*c),f(A,E,k*B));two(f(k*A,E,-B),f(k*a,G,-c),f(k*a,G,c),f(k*A,E,B));   // lower hipped tier
    two(f(-a-.35,G,k*c),f(-a-.35,R,0),f(a+.35,R,0),f(a+.35,G,k*c));   // upper tier, steep, two slopes
    const t=soup('plank');t.tri(f(k*a,G-.1,-c),f(k*a,G-.1,c),f(k*a,R-.05,0));
    for(let v=-c+.45;v<c-.2;v+=.45){const h=G+(R-G)*(1-Math.abs(v)/c)-.1;boxAt('beam',f,k*a-.04,k*a+.04,v-.03,v+.03,G,h)}
    for(const m of[-1,1]){const e=k*(a+.38),n=k*(a+.24),d=.34;for(const u of[e,n])t.quad(f(u,G-.05,m*c),f(u,R+.08,0),f(u,R-d*1.7,0),f(u,G-.05,m*(c-d)));t.quad(f(e,G-.05,m*(c-d)),f(e,R-d*1.7,0),f(n,R-d*1.7,0),f(n,G-.05,m*(c-d)))}}
   boxAt('plank',f,-a-.4,a+.4,-.16,.16,R-.12,R+.1);
   for(const[F,X,Y]of[[f,L,W],[g,W,L]])for(const k of[-1,1]){const at=(m,u0,u1,h0,h1,d)=>boxAt(m,F,u0,u1,Math.min(k*Y,k*(Y+d)),Math.max(k*Y,k*(Y+d)),y+h0,y+h1);
    for(const u of[-X+.12,-1.5,1.5,X-.12])at('plank',u-.24,u+.24,.4,6.8,.15);   // pilaster strips
    for(const o of[-3.05,3.05]){at('beam',o-1.3,o+1.3,3.8,6,.08);
     for(const i of[-.6,.6]){const u=o+i;arch(F,'v',u,k*Y,k,y+3.97,1,1.86,'trim',.1);arch(F,'v',u,k*Y,k,y+4.04,.86,1.72,'glass',.12);
      for(const t of[-.14,.14])at('trim',u+t-.025,u+t+.025,4.04,5.55,.15);for(let h=4.33;h<5.6;h+=.3)at('trim',u-.43,u+.43,h-.02,h+.02,.15)}}}
   boxAt('beam',f,-L-.12,-L,-1,1,y+.1,y+2.75);boxAt('plank',f,-L-.17,-L,-.78,.78,y+.1,y+2.5);boxAt('stone',f,-L-1.1,-L,-1.2,1.2,base,y+.14)}
 }
 const onIsl=h=>!h[6]&&h[0]>90&&h[0]<240&&h[1]>-10&&h[1]<170;const houses=H=>{for(const[x,z,a,l,w,h,src,y0,y1]of H){const f=fr(x,z,a),L=l/2,W=w/2,k=src?'log':'log2',y=(y0+y1)/2,H=y1+h;inf=!!src;boxAt(k,f,-L,L,-W,W,y0-2,H);
  const r=H+Math.min(w*.52,6.5);(l*w>150&&w>9?hip:(m,f,...r)=>gable(m,k,f,...r))(src?'thatch':'shingle',f,-L,L,-W,W,H,r);
  if(l>7)for(const s of[-1,1])row(f,-L+.8,L-.8,s*W,s,y1+1,.75,.9,3.6);winU(f,L,0,1,y1+1,.75,.9);boxAt('brick',f,L*.2-.45,L*.2+.45,-.45,.45,r-1.2,r+.9);inf=false}};houses(D.houses.filter(h=>!onIsl(h)&&!h[9]));
 const wall=(m,W,t,h,down=1)=>{for(const[x,z,X,Z,a,b]of W){const f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z);boxAt(m,f,-t/2,L+t/2,-t/2,t/2,a-down,b+h)}};
 { // Trinitarian wall: sloping, tiled, with piers; framed panels on the street front as on the postcard of c.1910
  const sb=(m,f,u0,u1,v0,v1,g,h0,h1)=>{const s=soup(m),a=f(u0,g(u0)+h0,v0),b=f(u1,g(u1)+h0,v0),c=f(u1,g(u1)+h0,v1),d=f(u0,g(u0)+h0,v1),A=f(u0,g(u0)+h1,v0),B=f(u1,g(u1)+h1,v0),C=f(u1,g(u1)+h1,v1),E=f(u0,g(u0)+h1,v1);s.quad(a,A,B,b);s.quad(b,B,C,c);s.quad(c,C,E,d);s.quad(d,E,A,a);s.quad(A,E,C,B)};
  for(const[x,z,X,Z,a,b,st]of D.trw){const f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z),g=u=>a+(b-a)*u/L,t=soup('tile');
   sb('stone',f,0,L,-.3,.3,g,-1.2,3.2);sb('trim',f,0,L,-.36,.36,g,3,3.2);sb('trim',f,-.32,.32,-.42,.42,g,-1.2,3.2);
   for(const s of[-1,1])s>0?t.quad(f(0,g(0)+3.15,.55),f(L,g(L)+3.15,.55),f(L,g(L)+3.75,0),f(0,g(0)+3.75,0)):t.quad(f(0,g(0)+3.75,0),f(L,g(L)+3.75,0),f(L,g(L)+3.15,-.55),f(0,g(0)+3.15,-.55));
   if(st&&L>2.4)for(const s of[-1,1]){const p=(m,u0,u1,h0,h1,d)=>sb(m,f,u0,u1,Math.min(s*.3,s*(.3+d)),Math.max(s*.3,s*(.3+d)),g,h0,h1),i=.75,j=L-.75;   // frame with cut corners
    p('trim',i,j,.6,.72,.09);p('trim',i,j,2.58,2.7,.09);p('trim',i,i+.12,.6,2.7,.09);p('trim',j-.12,j,.6,2.7,.09);for(const u of[i,j-.32])for(const h of[.6,2.38])p('trim',u,u+.32,h,h+.32,.09)}}}
 wall('stone',D.walls.stone,.8,2.6);wall('fence',D.walls.fence.filter(r=>!r[6]),.2,1.8);
 D.walls.ruin.forEach((r,i)=>wall('boulder',[r],1.8,.5+2.2*Math.abs(Math.sin(i*2.3))));
 // Jesuit yard: herb beds, cobbled court
 for(const[x,z,a,i,y]of D.jes.beds){const f=fr(x,z,a);boxAt('soil',f,-1.6,1.6,-2.5,2.5,y-.6,y+.18);for(const s of[-1,1]){boxAt('plank',f,-1.7,1.7,s*2.55-.06,s*2.55+.06,y-.5,y+.26);boxAt('plank',f,s*1.65-.06,s*1.65+.06,-2.55,2.55,y-.5,y+.26)}for(let v=-2.2;v<2.3;v+=.62)for(let u=-1.3;u<1.4;u+=.62){const h=.25+.3*Math.abs(Math.sin(i*1.7+Math.round((v+2.2)/.62/2.4)));boxAt((i+Math.round((v+2.2)/1.6))%3?'leaf':(i%2?'bloom':'leaf2'),f,u-.2,u+.2,v-.2,v+.2,y+.1,y+.15+h)}}
 D.jes.court.forEach(([x,z,y],i)=>{const k=(i*7%10)/10,f=fr(x,z,k*.12-.06);boxAt(k<.5?'boulder':'cobble',f,-.54,.54,-.54,.54,y-.8,y+.05+k*.05)});
 // dam, bridge, ferry
 for(const[[[x,z],[X,Z]],w]of D.apron){const f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z),y=D.damY+.35;for(let u=0;u<L;u+=1.1)boxAt('plank',f,u,Math.min(u+1.02,L),-w,w,y-.25,y);boxAt('wood',f,.3,L-.3,-w+.4,w-.4,-2.5,y-.25)} // timber apron between dam and mills, drawn on the plan
 {const[[x,z],[X,Z]]=D.dam,f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z);const y=D.damY+1;boxAt('earth',f,-6,L+6,-5.5,5.5,-3,y-.1);boxAt('plank',f,-6,L+6,-3.6,3.6,y-.1,y+.2);for(const s of[-1,1]){boxAt('plank',f,-5,L+5,s*3.5-.1,s*3.5+.1,y+1,y+1.2);for(let u=-5;u<L+5;u+=5)boxAt('plank',f,u-.12,u+.12,s*3.5-.12,s*3.5+.12,y,y+1.2)}}
 {const[x,z]=D.ferry,f=fr(x,z,-1.15);boxAt('plank',f,-7,7,-3,3,-.3,.6);boxAt('plank',f,-7,7,-3.1,-2.9,.6,1.4);boxAt('plank',f,-7,7,2.9,3.1,.6,1.4)}
 const M={stone:['#ddd3bd',.95],white:['#efeadd',.95],trim:['#f3ecdb',.9],wood:['#8d7354',1],log:['#8a6f50',1],log2:['#6f5338',1],tile:['#a5573d',.9],shingle:['#7c7263',1],thatch:['#a08c5d',1],green:['#5f8069',.7],copper:['#6d9483',.65],slate:['#5b7590',.7],glass:['#2c2f33',.4],iron:['#35312c',.6],brick:['#9a5743',1],fence:['#80705a',1],boulder:['#958d80',1],earth:['#8e7c5d',1],plank:['#a38a64',1],beam:['#5a4631',1],soil:['#5b4632',1],leaf:['#5f7d3c',1],leaf2:['#7f9a4a',1],bloom:['#b48ab0',1],cobble:['#a79f90',1],brass:['#7a6234',.45]};
 for(const k of['glass','brick','wood','iron'])M[k+'_i']=M[k];
 const nm={glass_i:'glass_inferred',brick_i:'brick_inferred',wood_i:'wood_inferred',iron_i:'iron_inferred',log:'houses_inferred',log2:'houses_on_plan',thatch:'roofs_inferred',shingle:'roofs_shingle'};
 const mk=(k,g)=>{const tx=M[k][2];if(tx){const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const X=n.getX(i),Z=n.getZ(i),l=Math.hypot(X,Z);uv[2*i]=(l>.3?(p.getZ(i)*X-p.getX(i)*Z)/l:p.getX(i))/3.2;uv[2*i+1]=(l>.3?p.getY(i):p.getZ(i))/3.2}g.setAttribute('uv',new THREE.BufferAttribute(uv,2))}
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:M[k][0],map:tx||null,roughness:M[k][1],metalness:0,side:THREE.DoubleSide,name:k}));m.castShadow=m.receiveShadow=true;return m};
 const city=new THREE.Group();city.name='City_1778';for(const k in S){const m=mk(k,S[k].geo());m.name=nm[k]||k;city.add(m)}root.add(city);
 // castle 1560 as separate hypothetical layer
 // upper Orshitsa: houses assumed for 1778 and, instead of them, what the plan of 1783 draws there
 const grp=(n,pre,vis)=>{const g=new THREE.Group();g.name=n;for(const k in S){const m=mk(k,S[k].geo());m.name=pre+(nm[k]||k);g.add(m)}g.visible=vis;root.add(g);for(const k in S)delete S[k];return g};
 for(const k in S)delete S[k];
 houses(D.houses.filter(h=>h[9]===1));const up78=grp('Upper_Orshitsa_1778_inferred','up78_',true);
 Object.assign(M,{pond:['#5f8690',.18],bank:['#7d7a4c',1],ditch:['#4d4a33',1]});
  const strip=(m,s,v0,v1,d0,d1)=>{for(const[x,z,X,Z,a,b]of s){const f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z),q=soup(m),P=(u,v,y)=>f(u,y,v),A=a+d1,B=b+d1,w=(v1-v0)*.25;
    q.quad(P(0,v0+w,A),P(0,v1-w,A),P(L+.2,v1-w,B),P(L+.2,v0+w,B));q.quad(P(0,v0,a+d0),P(0,v0+w,A),P(L+.2,v0+w,B),P(L+.2,v0,b+d0));q.quad(P(0,v1-w,A),P(0,v1,a+d0),P(L+.2,v1,b+d0),P(L+.2,v1-w,B))}};
 {const U=D.up83,ps=soup('pond'),T=THREE.ShapeUtils.triangulateShape(U.pond.map(p=>new THREE.Vector2(...p)),[]);for(const t of T)ps.tri(...t.map(i=>V(U.pond[i][0],U.level,U.pond[i][1])));
  for(const[x,z,X,Z,a,b]of U.dam){const f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z),y=U.level+.9,q=soup('earth'),lo=Math.min(a,b)-3;const w=1.6+(y-Math.min(a,b))*1.1;
   q.quad(f(-.3,y,-1.6),f(-.3,y,1.6),f(L+.3,y,1.6),f(L+.3,y,-1.6));for(const s of[-1,1])q.quad(f(-.3,y,s*1.6),f(-.3,lo,s*(1.6+(y-lo)*1.1)),f(L+.3,lo,s*(1.6+(y-lo)*1.1)),f(L+.3,y,s*1.6));for(const u of[-.3,L+.3])q.quad(f(u,y,-1.6),f(u,y,1.6),f(u,lo,1.6+(y-lo)*1.1),f(u,lo,-1.6-(y-lo)*1.1))}
  {const[x,z,X,Z]=U.race[0],f=fr(x,z,Math.atan2(Z-z,X-x)),y=U.level;for(const s of[-1,1])boxAt('wood',f,-3,3,s*1.5-.15,s*1.5+.15,y-2,y+1.5);boxAt('plank',f,-.12,.12,-1.4,1.4,y-2,y+1.1);boxAt('plank',f,-1,1,-2.2,2.2,y+1.4,y+1.55)}
  strip('pond',U.race,-1.2,1.2,.05,.25);
  strip('bank',U.ditch,-1.1,1.6,-.4,.9);strip('ditch',U.ditch,-3.6,-1.1,.02,.1);
  for(const[x,z,y,r]of U.trees){const f=fr(x,z,0);lathe('wood',f,0,0,[[.2,y+.3],[.14,y+2.6]],5);lathe(r>1.9?'leaf':'leaf2',f,0,0,[[0,y+2],[r*.75,y+2.5],[r,y+3.6],[r*.8,y+4.9],[r*.35,y+5.8],[0,y+6.1]],7)}
  for(const[x,z,X,Z,a,b]of U.yard){const f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z);boxAt('fence',f,0,L,-.1,.1,Math.min(a,b)-1,Math.max(a,b)+1.7)}
  for(const b of U.b){const f=fr(b.x,b.z,b.a),L=b.L/2,W=b.W/2,y=b.y,H=y+b.h,lo=b.lo-1.5,ck=(u,v,t)=>boxAt('brick',f,u-.45,u+.45,v-.45,v+.45,H,t);
   if(b.k==='court'){const w=7;for(const s of[-1,1]){boxAt('log2',f,-L,L,Math.min(s*W,s*(W-w)),Math.max(s*W,s*(W-w)),lo,H);hip('shingle',f,-L,L,Math.min(s*W,s*(W-w)),Math.max(s*W,s*(W-w)),H,H+4,.5);boxAt('log2',f,Math.min(s*L,s*(L-w)),Math.max(s*L,s*(L-w)),-W+w-.2,W-w+.2,lo,H-.02);
      {const g=fr(...(p=>[p[0],p[2]])(f(s*(L-w/2),0,0)),b.a+Math.PI/2);gable('shingle','log2',g,-W+w/2,W-w/2,-w/2,w/2,H,H+3.7,.45)}
      for(const k of[.9,3.3]){row(f,-L+1,L-1,s*W,s,y+k,.9,1.2,3.6);for(const v of[-10,-6.5,-3,3,6.5,10])winU(f,s*L,v,s,y+k,.9,1.2)}ck(-L*.4*s,s*(W-w/2),H+4.8);ck(L*.5*s,s*(W-w/2),H+4.8)}winU(f,L+.02,0,1,y,2.6,2.8)}
   else{const r=H+Math.min(b.L,b.W)*.5;b.L>=b.W?gable('shingle','log2',f,-L,L,-W,W,H,r,.6):gable('shingle','log2',fr(b.x,b.z,b.a+Math.PI/2),-W,W,-L,L,H,r,.6);boxAt('log2',f,-L,L,-W,W,lo,H);for(const s of[-1,1]){row(f,-L+.8,L-.8,s*W,s,y+1,.8,.95,3.6);winU(f,s*L,0,s,y+1,.8,.95)}ck(L*.2,0,r+.9);if(b.k==='mill')winV(f,-L*.5,-W-.02,-1,y+.05,2.2,2.5)}}}
 const up83=grp('Upper_Orshitsa_1783','up83_',false);
 houses(D.houses.filter(h=>h[9]===2));const p78=grp('Post_plot_1778','p78_',true);
 // post station, plan of 1798: house on the street (u-) inside a yard closed on three sides; stone (drawn black); outlines from the plan, look and use of the wings assumed
 {const P=D.post,f=fr(P.x,P.z,P.a),L=P.L/2,W=P.W/2,d=11.5,y=P.hi+.1,lo=P.lo-1,H=y+4.4,R=H+4.6;
  const seg=(g,u0,u1,v0,v1)=>{boxAt('stone',g,u0,u1,v0,v1,lo,H);boxAt('trim',g,u0-.1,u1+.1,v0-.1,v1+.1,lo,y+.35);boxAt('trim',g,u0-.25,u1+.25,v0-.25,v1+.25,H-.28,H)};
  const g=fr(...(p=>[p[0],p[2]])(f(L-d/2,0,0)),P.a+Math.PI/2);   // back range: along v
  seg(f,L-d,L,-W,W);hip('tile',g,-W,W,-d/2,d/2,H,R,.55);
  for(const s of[-1,1]){const a=Math.min(s*W,s*(W-d)),b=Math.max(s*W,s*(W-d));seg(f,-L,L-d+.05,a,b);hip('tile',f,-L,L-.6,a,b,H,R-.02,.55);
   row(f,-L+1.5,L-1.5,s*W,s,y+1.5,1,1.5,4.2);for(const v of[-3,0,3])winU(f,-L,s*(W-d/2)+v,-1,y+1.5,1,1.5);
   for(let i=0;i<4;i++){const u=-L+4+i*6;arch(f,'v',u,s*(W-d),-s,y,3,3.3);for(const k of[-1,1])boxAt('plank',f,u+k*2.25-.7,u+k*2.25+.7,s*(W-d)-(s>0?.16:-.02),s*(W-d)+(s>0?-.02:.16),y+.05,y+2.7)}}
  for(let i=0;i<8;i++){const v=-W+d+3+i*(2*W-2*d-6)/7;if(i===3||i===4)continue;arch(f,'u',L-d,v,-1,y,2,2.7,'glass')}
  arch(f,'u',L-d,0,-1,y,3.6,3.7);arch(f,'u',L,0,1,y,3.6,3.7);for(let i=0;i<11;i++){const v=-W+3+i*(2*W-6)/10;if(i!==5)winU(f,L,v,1,y+1.6,1,1.4)}
  // the house itself
  const u0=-L,u1=-L+15,v0=1.9-9.7,v1=1.9+9.7,h=y+7.2,m=1.9;boxAt('white',f,u0,u1,v0,v1,lo,h);boxAt('trim',f,u0-.12,u1+.12,v0-.12,v1+.12,lo,y+.6);boxAt('trim',f,u0-.12,u1+.12,v0-.12,v1+.12,y+3.7,y+3.95);boxAt('trim',f,u0-.35,u1+.35,v0-.35,v1+.35,h-.3,h);
  hip('tile',fr(...(p=>[p[0],p[2]])(f(-L+7.5,0,m)),P.a+Math.PI/2),-9.7,9.7,-7.5,7.5,h,h+4.4,.6);
  for(const[k,q]of[[1.3,1.6],[4.6,1.7]]){for(const s of[-1,1])for(const v of[-7.4,-3.7,0,3.7,7.4])if(k>3||v)winU(f,s<0?u0:u1,m+v,s,y+k,1.1,q);for(const s of[-1,1])row(f,u0+.8,u1-.8,s<0?v0:v1,s,y+k,1.1,q,3.4)}
  for(const s of[-1,1]){const p=s<0?u0:u1;boxAt('plank',f,p-.08,p+.08,m-.75,m+.75,y+.4,y+3);for(let i=0;i<3;i++)boxAt('stone',f,Math.min(p,p+s*(1.6-i*.4)),Math.max(p,p+s*(1.6-i*.4)),m-1.6+i*.2,m+1.6-i*.2,lo,y+.13*(i+1))}
  for(const v of[-4,4])boxAt('brick',f,u0+7,u0+8,m+v-.45,m+v+.45,h+2.4,h+5.2);
  // yard gates left and right of the house, on the street line
  for(const[a,b]of[[-W+d,v0],[v1,W-d]]){const c=(a+b)/2,w=Math.min(b-a-1.2,3.6)/2;for(const s of[-1,1]){boxAt('stone',f,-L,-L+.7,c+s*(w+.35)-.35,c+s*(w+.35)+.35,lo,y+3.4);boxAt('trim',f,-L-.1,-L+.8,c+s*(w+.35)-.45,c+s*(w+.35)+.45,y+3.4,y+3.65)}
   if(c-w-.7>a)boxAt('stone',f,-L+.15,-L+.55,a,c-w-.7,lo,y+2.3);if(b>c+w+.7)boxAt('stone',f,-L+.15,-L+.55,c+w+.7,b,lo,y+2.3);
   for(const s of[-1,1])boxAt('plank',f,-L+.3,-L+.3+w*.95,c+s*w-.06,c+s*w+.06,y+.15,y+2.8)}
  for(let i=0;i<5;i++){const v=-4+i*2.2;boxAt('plank',f,2.4,2.6,v-.1,v+.1,lo,y+1.2)}boxAt('plank',f,2.42,2.58,-4.4,5.2,y+1.1,y+1.22);
 }
 const post=grp('Post_station_1798','post_',false);
 // assumed shops: u+ faces the square; log stall under one shingled roof per row, counter and raised shutter, awning on posts
 D.shops.forEach(([x,z,a,lo,hi],i)=>{const f=fr(x,z,a),y=hi+.1,g=fr(x,z,a+Math.PI/2);boxAt(i%3?'log2':'log',f,-2.1,1.6,-2,2,lo-.8,y+2.7);
  boxAt('log2',f,1.55,1.7,-2.06,-1.9,lo-.5,y+2.7);
  {const s=soup('shingle');for(const[p,q]of[[[-2.6,y+2.5],[-.2,y+4.1]],[[-.2,y+4.1],[3.3,y+2.35]]])s.quad(f(p[0],p[1],-2.02),f(q[0],q[1],-2.02),f(q[0],q[1],2.02),f(p[0],p[1],2.02));const w=soup('log2');for(const v of[-1.99,1.99])w.tri(f(-2.1,y+2.7,v),f(1.6,y+2.7,v),f(-.2,y+4,v))}
  boxAt('wood',f,3,3.14,-2,-1.86,lo-.5,y+2.45);if(i===8||i===12)boxAt('wood',f,3,3.14,1.86,2,lo-.5,y+2.45);
  const n=i%7===3;   // some are shut
  if(n){boxAt('plank',f,1.6,1.68,-1.1,1.1,y+.85,y+2.1)}else{const q=soup('glass');q.quad(f(1.64,y+.95,-1.1),f(1.64,y+.95,1.1),f(1.64,y+2.1,1.1),f(1.64,y+2.1,-1.1));boxAt('plank',f,1.6,2.3,-1.2,1.2,y+.85,y+.95);const s=soup('plank');s.quad(f(1.66,y+2.15,-1.1),f(2.6,y+2.3,-1.1),f(2.6,y+2.3,1.1),f(1.66,y+2.15,1.1))}
  boxAt('plank',f,1.6,1.67,1.3,1.85,y,y+1.9);
  if(i%2===0)for(const[u,v,r]of[[2.5,-1.35,.32],[2.65,-.6,.28]].slice(0,1+i%4/2))lathe('wood',f,u,v,[[r*.8,lo-.1],[r,y+.4],[r*.8,y+.85],[0,y+.85]],8);});
 const shops=grp('Shops_inferred','shops_',true);
 // Rampart projected in 1778: bank and ditch by cross-sections; the ground over the ditch is cut away with an alpha map while the layer is on
 houses(D.houses.filter(h=>h[9]===3));wall('fence',D.walls.fence.filter(r=>r[6]),.2,1.8);const r78=grp('Rampart_plot_1778','r78_',true);
 Object.assign(M,{turf:['#7f8a4e',1],dug:['#7a6547',1]});
 {const O=D.okop,G=(m,R)=>{const q=soup(m),v=c=>V(c[0],c[2],c[1]);for(let i=0;i+1<R.length;i++)for(let j=0;j<3;j++)q.quad(v(R[i][j]),v(R[i][j+1]),v(R[i+1][j+1]),v(R[i+1][j]))};
  O.bank.forEach(R=>G('turf',R));O.ditch.forEach(R=>G('dug',R));
  for(const[,x,z,a,w,yi,y0,yb,yo,lo]of O.gates){const f=fr(x,z,a),y=Math.max(yi,y0)+.1,H=y+4.6,p=2.75;   // u+ = out of town
   for(const s of[-1,1]){boxAt('white',f,-.75,.75,s*(p+.55)-.6,s*(p+.55)+.6,lo-1,H);boxAt('trim',f,-.9,.9,s*(p+.55)-.75,s*(p+.55)+.75,lo-1,y+.5);boxAt('trim',f,-.95,.95,s*(p+.55)-.8,s*(p+.55)+.8,H-.3,H);lathe('tile',f,0,s*(p+.55),[[1.2,H],[0,H+1]],4);
    for(const k of[-1,1])arch(f,'u',k*.75,s*(p+.55),k,y+1,.55,2.2,'trim',.05);
    const c=s*(p-.1);boxAt('plank',f,-3.1,-.45,c-.06,c+.06,y+.2,y+2.9);for(const k of[.7,2.3])boxAt('iron',f,-3.05,-.45,c-s*.1-.03,c-s*.1+.03,y+k,y+k+.1)}
   boxAt('earth',f,-3.2,2.6,-p,p,lo-1,y);
   const u0=2.5,u1=w+1.6,Y=u=>y+.05+(yo+.42-y)*(u-u0)/(u1-u0),n=Math.max(8,Math.round((u1-u0)/.45)),d=(u1-u0)/n;for(let i=0;i<n;i++)boxAt('plank',f,u0+i*d,u0+(i+1)*d-.04,-2.6,2.6,Y(u0+i*d)-.36,Y(u0+i*d));
   const m=Math.max(2,Math.round((u1-u0)/3));for(let i=0;i<=m;i++){const u=u0+.1+(u1-u0-.2)*i/m;for(const s of[-1,1])boxAt('wood',f,u-.12,u+.12,s*2.5-.12,s*2.5+.12,Y(u)-2.6,Y(u)+1);if(i<m)for(const s of[-1,1]){const t=u+(u1-u0-.2)/m,q=soup('wood');for(const h of[.95,.5])for(const e of[-.06,.06])q.quad(f(u,Y(u)+h-.07,s*2.5+e),f(t,Y(t)+h-.07,s*2.5+e),f(t,Y(t)+h+.07,s*2.5+e),f(u,Y(u)+h+.07,s*2.5+e))}}}}
 const okop=grp('Project_rampart_1778','okop_',false);okop.children.forEach(m=>{if(/turf|dug/.test(m.name))m.castShadow=false});
 // toll bars: u+ = out of town, v = across the road; striped pole with a stone counterweight on a post, forked post opposite, striped sentry box
 for(const[,x,z,a,hw,y0,yp,yq,yb]of D.tolls){const f=fr(x,z,a),p=-hw-.7,q=hw+.7,Y=Math.max(y0,yp,yq)+1.25;
  boxAt('plank',f,-.17,.17,p-.17,p+.17,yp-.8,Y+.45);boxAt('plank',f,-.13,.13,q-.13,q+.13,yq-.8,Y-.09);for(const s of[-1,1])boxAt('plank',f,s*.11-.04,s*.11+.04,q-.13,q+.13,Y-.1,Y+.22);
  const n=Math.round((q-p+1.9)/.6),d=(q-p+1.9)/n;for(let i=0;i<n;i++)boxAt(i%2?'iron':'white',f,-.08,.08,p-1.6+i*d,p-1.6+(i+1)*d,Y-.08,Y+.08);boxAt('stone',f,-.24,.24,p-1.75,p-1.2,Y-.55,Y+.12);
  const u=-2.6,v=-hw-2.2,b=Math.max(...yb)+.12,lo=Math.min(...yb)-.5;boxAt('plank',f,u-.75,u+.75,v-.75,v+.75,lo,b);
  for(let i=0;i<8;i++){const m=i%2?'iron':'white',h0=b+i*.28,h1=h0+.28;boxAt(m,f,u-.6,u+.6,v-.6,v-.5,h0,h1);for(const s of[-1,1])boxAt(m,f,u+s*.55-.05,u+s*.55+.05,v-.5,v+.6,h0,h1)}
  lathe('shingle',f,u,v,[[1.05,b+2.24],[0,b+3.1]],4)}
 const toll=grp('Toll_bars','toll_',true);
 strip('ditch',D.alley,-.9,.9,.02,.07);for(const v of[-1.5,.9])strip('bank',D.alley,v,v+.6,-.2,.28);grp('Post_road_ditches','road_',true);
 houses(D.houses.filter(onIsl));
 {const[[x,z],[X,Z]]=D.bridge,f=fr(x,z,Math.atan2(Z-z,X-x)),L=Math.hypot(X-x,Z-z),e=13.5,N=16,[ya,yb]=D.bridgeY,Y=u=>{const t=(u+e)/(L+2*e);return Math.max(ya+(yb-ya)*t,2.4*Math.min(1,4*t,4*(1-t)))+.15},st=(L+2*e)/N;
 for(let k=0;k<N;k++){const u=-e+k*st,y=Y(u+st/2);boxAt('plank',f,u,u+st+.02,-3,3,y-.35,y+.1);for(const s of[-1,1])boxAt('plank',f,u,u+st+.02,s*2.9-.1,s*2.9+.1,y+1.1,y+1.3);if(k%2)for(const v of[-2.4,2.4])boxAt('plank',f,u-.2,u+.2,v-.2,v+.2,-3,y+1.2)}}
const isl=new THREE.Group();isl.name='Castle_island_1778';for(const k in S){const m=mk(k,S[k].geo());m.name='island_'+k;isl.add(m)}root.add(isl);
 for(const k in S)delete S[k];
 {const C=D.castle,BR=[.9,2.1,3.3,4.5,5.7],cs0=soup('gal'),rod=(m,a,b,r)=>{const s=soup(m),d=[0,1,2].map(i=>b[i]-a[i]),n=Math.hypot(...d),h=Math.hypot(d[0],d[2]),e=h>.01?[-d[2]/h,0,d[0]/h]:[1,0,0],g=[(d[1]*e[2]-d[2]*e[1])/n,(d[2]*e[0]-d[0]*e[2])/n,(d[0]*e[1]-d[1]*e[0])/n],P=(p,i,j)=>p.map((v,k)=>v+r*(i*e[k]+j*g[k])),c=[[-1,-1],[1,-1],[1,1],[-1,1]];
   for(let i=0;i<4;i++){const[p,q]=[c[i],c[(i+1)%4]];s.quad(P(a,...p),P(b,...p),P(b,...q),P(a,...q))}},pt=v=>v.toArray?v.toArray():[...v];
  // stone wall with timber breastwork («обланки») roofed with shakes
  for(const[x,z,X,Z,h0,h1,t0,t1]of C.prof){const L=Math.hypot(X-x,Z-z),f0=fr(x,z,Math.atan2(Z-z,X-x)),f=(u,y,v)=>f0(v*t0+u/L*(L-v*(t0+t1)),y+h0+(h1-h0)*u/L,v),A=r=>-.03,B=r=>L+.03; // ends mitred at the corners
   boxAt('stone2',f,A(1.05),B(1.05),-1.05,1.05,-6,6.5);for(const k of BR)boxAt('course',f,A(1.09),B(1.09),-1.09,1.09,k,k+.17);
   const a=A(1.8),b=B(1.8);boxAt('gal',f,a,b,-1.8,1.8,6.5,6.8);boxAt('gal',f,a,b,-1.8,-1.6,6.8,8.6);boxAt('gal',f,A(-1.5),B(-1.5),1.5,1.7,6.8,7.8);boxAt('beam',f,L/2-.12,L/2+.12,1.5,1.74,6.8,8.6);gable('shake','gal',f,a,b,-1.8,1.8,8.6,10.4,.02);winV(f,L/2,-1.8,-1,7.6,.5,.45)}
  // 101 timber compartments («городни») along the inside of the wall
  for(const[x,z,a,w,y]of C.cells){const f=fr(x,z,a),h=w/2;boxAt('gal',f,-h,h,-1.5,1.4,y-1.5,y+3.3);for(const u of[-h,h])boxAt('beam',f,u-.13,u+.13,1.4,1.62,y-1.5,y+3.4);winV(f,0,1.4,1,y+.1,.95,1.75);
   const s=soup('shake'),p=[f(-h,y+5.3,-1.6),f(h,y+5.3,-1.6),f(h,y+3.1,1.9),f(-h,y+3.1,1.9)];s.quad(p[0],p[3],p[2],p[1]);for(const u of[-h,h])soup('gal').tri(f(u,y+3.3,-1.5),f(u,y+5.2,-1.5),f(u,y+3.3,1.4))}
  // towers 2..5: timber, stone-clad to half their height; square like those of Trakai, Navahrudak and Vitebsk (plan and sizes assumed)
  C.towers.forEach(([x,z,y],i)=>{if(!i)return;let bx=0,bz=0;for(const[a,b,A,B]of C.prof)for(const[p,q,P,Q]of[[a,b,A,B],[A,B,a,b]])if(Math.hypot(p-x,q-z)<1.5){const l=Math.hypot(P-p,Q-q);bx+=(P-p)/l;bz+=(Q-q)/l}
   const f=fr(x,z,Math.atan2(bz,bx)),r=4.7,h=7.4,o=r+.75,t=r-.3;boxAt('stone2',f,-r,r,-r,r,y-6,y+h);for(const k of BR)boxAt('course',f,-r-.04,r+.04,-r-.04,r+.04,y+k,y+k+.17);
   boxAt('gal',f,-t,t,-t,t,y+h,y+11.6);for(let k=0;k<5;k++)boxAt('beam',f,-t-.05,t+.05,-t-.05,t+.05,y+h+.5+k*.75,y+h+.6+k*.75);
   boxAt('gal',f,-o,o,-o,o,y+11.6,y+14.8);for(const u of[-t,0,t])for(const s of[-1,1]){boxAt('beam',f,u-.14,u+.14,Math.min(s*t,s*o),Math.max(s*t,s*o),y+11.3,y+11.6);boxAt('beam',f,Math.min(s*t,s*o),Math.max(s*t,s*o),u-.14,u+.14,y+11.3,y+11.6)}
   hip('shake',f,-o,o,-o,o,y+14.8,y+21,.7);for(const s of[-1,1]){for(const v of[-3,0,3]){winU(f,s*o,v,s,y+12.8,.8,.6);winV(f,v,s*o,s,y+12.8,.8,.6)}winU(f,s*t,0,s,y+9,.6,.5);winV(f,0,s*t,s,y+9,.6,.5);winU(f,s*r,0,s,y+4.9,.45,.9)}});
  // gate tower: all timber, passage, drawbridge on two chains over the ditch, trestle bridge to the dam end
  {const[x,z,a,y,G]=C.gate,f=fr(x,z,a),q=5.2,F=y+1.3,g=u=>G[Math.min(G.length-1,Math.max(0,Math.round(u/2)))];
   for(const s of[-1,1])boxAt('gal',f,-q,q,s>0?1.9:-q,s>0?q:-1.9,y-4,F+4);boxAt('gal',f,-q,q,-q,q,F+3.6,y+11);boxAt('plank',f,-q-.2,q,-1.9,1.9,y-1,F);
   for(let k=0;k<13;k++)for(const s of[-1,1]){boxAt('beam',f,-q-.05,q+.05,s*q-.06,s*q+.06,y+.4+k*.8,y+.5+k*.8);for(const u of[-q,q])k<6?boxAt('beam',f,u-.06,u+.06,s>0?1.9:-q,s>0?q:-1.9,y+.4+k*.8,y+.5+k*.8):boxAt('beam',f,u-.06,u+.06,-q,q,y+.4+k*.8,y+.5+k*.8)}
   for(const s of[-1,1]){const p=s*1.75;boxAt('plank',f,q-2.2,q-.2,Math.min(p,p+s*.12),Math.max(p,p+s*.12),F,F+3.4)} // leaves of the gate, open
   boxAt('gal',f,-q-.7,q+.7,-q-.7,q+.7,y+11,y+14);hip('shake',f,-q-.7,q+.7,-q-.7,q+.7,y+14,y+20.5,.7);
   winU(f,q,0,1,F+4.6,1,.9);for(const v of[-3.4,0,3.4]){winU(f,q+.7,v,1,y+12.2,.7,.6);winU(f,-q-.7,v,-1,y+12.2,.7,.6);for(const s of[-1,1])winV(f,v,s*(q+.7),s,y+12.2,.7,.6)}
   // ramp behind the gate
   for(let k=0;k<6;k++)boxAt('plank',f,-q-1.2*(k+1),-q-1.2*k,-1.9,1.9,y-1.5,F-(k+1)*.2);
   const e=q+6.6,E=36.5;boxAt('plank',f,q,e,-1.8,1.8,F-.2,F);for(let u=q+.6;u<e;u+=.9)boxAt('beam',f,u,u+.08,-1.82,1.82,F-.05,F+.03);
   for(const s of[-1,1])rod('iron',pt(f(q,F+5.6,s*1.6)),pt(f(e-.3,F,s*1.6)),.09);
   const top=u=>{const t=(u-e)/(E-e);return F*(1-t)+(g(E)+.15)*t};for(let u=e;u<E;u+=1.02){boxAt('plank',f,u,u+.98,-2,2,top(u)-.3,top(u))}for(let u=e+.2;u<E-3;u+=4.4)for(const s of[-1,1])boxAt('beam',f,u,u+.35,s*1.7-.18,s*1.7+.18,g(u)-2,top(u)+1.1);
   for(const s of[-1,1])rod('beam',pt(f(e+.3,top(e)+1,s*1.7)),pt(f(E-3,top(E-3)+1,s*1.7)),.08);
   // great bell on a porch by the breastwork, next to the gate tower
   const w=C.prof[1],h=fr(w[0],w[1],Math.atan2(w[3]-w[1],w[2]-w[0])),b=w[4]+6.5;boxAt('gal',h,1.4,5,1.5,4.6,b,b+.25);for(const u of[1.6,4.8])for(const v of[1.8,4.4])boxAt('beam',h,u-.12,u+.12,v-.12,v+.12,b-(v>3?6.5:0),b+3.4);hip('shake',h,1.4,5,1.5,4.7,b+3.4,b+5,.3);boxAt('beam',h,1.6,4.8,3,3.2,b+3,b+3.2);
   lathe('bronze',h,3,3.1,[[.75,b+1.25],[.62,b+1.5],[.45,b+2.1],[.38,b+2.6],[0,b+2.85]],12);boxAt('iron',h,4.2,4.3,2.7,3.5,b+1.9,b+2.05);rod('iron',pt(h(4.25,b+2.05,3.1)),pt(h(4.25,b+3,3.1)),.03)}
  // houses
  for(const[x,z,a,l,w,y]of C.houses){const f=fr(x,z,a),h=2.6;boxAt('gal',f,-l/2,l/2,-w/2,w/2,y-1.5,y+h);gable('shake','gal',f,-l/2,l/2,-w/2,w/2,y+h,y+h+w*.55);winU(f,l/2,0,1,y+1,.7,.7);winV(f,0,w/2,1,y+.1,.9,1.7)}
  // the royal court, building by building
  for(const[n,x,z,a,l,w,h,y]of C.court){const f=fr(x,z,a),L=l/2,W=w/2,B=y-1.5,H=y+h;
   if(n==='svir'){boxAt('log3',f,-L,L,-W,W,B,y+2.5);boxAt('log3',f,-L-.4,L+.4,-W-.4,W+.4,y+2.5,H);gable('shake','log3',f,-L-.4,L+.4,-W-.4,W+.4,H,H+3.2,.6);winV(f,0,W,1,y,1.1,1.9);winV(f,0,W+.4,1,y+2.8,1,1.8);for(let k=0;k<9;k++)boxAt('beam',f,-L+.2+k*.32,-L+.5+k*.32,W+.4,W+1.4,y-.5,y+.3+k*.3);boxAt('beam',f,-L+3,L,W+.4,W+1.4,y+2.5,y+2.75);continue}
   if(n==='pivn'){boxAt('log3',f,-L,L,-W,W,B,H);gable('shake','log3',f,-L,L,-W,W,H,H+2);winU(f,L,0,1,y,1,1.3);continue}
   boxAt('log3',f,-L,L,-W,W,B,H);gable('shake','log3',f,-L,L,-W,W,H,H+w*.6);
   const chim=(u,m='trim')=>boxAt(m,f,u-.4,u+.4,-.4,.4,H+w*.3,H+w*.6+1.1),door=u=>winV(f,u,W,1,y+.05,1,1.8),win=(u,s=1)=>winV(f,u,s*W,s,y+1.15,.8,.9),cut=u=>{for(const s of[-1,1])boxAt('beam',f,u-.13,u+.13,s*W-.14,s*W+.14,y,H)}; // yard side = +v
   if(n==='svet1'){for(const u of[-11.2,-9.4,-7.6])win(u);winU(f,-L,-1.4,-1,y+1.15,.8,.9);winU(f,-L,1.4,-1,y+1.15,.8,.9);win(-9.4,-1);cut(-6.2);door(-4);cut(-2);for(const u of[-1.1,.4,1.9])win(u);win(.4,-1);cut(2.9);door(4.3);cut(5.8);for(const u of[7,9,11])win(u);winU(f,L,0,1,y+1.15,.8,.9);chim(-7);chim(-3);chim(1.8);chim(7)}
   if(n==='svet2'){for(const u of[-5,-3.2,-1.4])win(u);winU(f,-L,0,-1,y+1.15,.8,.9);cut(1);door(3.4);chim(0)}
   if(n==='pek'){for(const u of[-5.2,-3.6,-2,-.4])win(u);win(-3,-1);cut(1.4);door(3.6);chim(-4.4);chim(.6)}
   if(n==='kuh'){door(-3.4);chim(-2.2);cut(-.6);for(const u of[1.4,3.8])win(u);door(5.1)}
   if(n==='izba'){win(-1.6);win(1.6);door(0)}
   if(n==='klet')door(0);
   if(n==='kon')for(const u of[-4,0,4])winV(f,u,-W,-1,y+.05,1.6,2)}
  {const[x,z,a,l,w,g0,g1]=C.garden,f0=fr(x,z,a),y=0,f=(u,Y,v)=>f0(u,Y+(g0+g1)/2+(g1-g0)*u/l,v);for(let k=0;k<10;k++){const u=-l/2+k*l/10;boxAt('soil',f,u+.1,u+.95,-w/2,w/2,y-1,y+.22);for(let v=-w/2+.3;v<w/2;v+=.55)boxAt(k<5?'leaf':'leaf2',f,u+.25,u+.8,v,v+.36,y+.2,y+(k<5?.42:.85))}}
  // church: the inventory only counts it; body, polygonal ends, steep roof and small spire after D. Strukov's drawing of the 17th-c. church on the old castle
  {const[x,z,a,y]=C.church,f=fr(x,z,a),L=6.4,W=3.9,H=y+5,T=y+11.2,s=soup('gal'),r=soup('shake'),P=k=>[[L,-1.7],[L,1.7],[3.6,W],[-3.6,W],[-L,1.7],[-L,-1.7],[-3.6,-W],[3.6,-W]].map(([u,v])=>[u*k,v*k]),p=P(1),e=P(1.07);
   for(let i=0;i<8;i++){const[A,B]=p[i],[C1,E]=p[(i+1)%8];s.quad(f(A,y-1.5,B),f(A,H,B),f(C1,H,E),f(C1,y-1.5,E));const[g,h]=e[i],[k,l]=e[(i+1)%8],R=u=>f(Math.sign(u)*2.6,T,0);
    Math.sign(g)===Math.sign(k)?r.tri(f(g,H-.3,h),R(g),f(k,H-.3,l)):r.quad(f(g,H-.3,h),R(g),R(k),f(k,H-.3,l));boxAt('beam',f,A-.16,A+.16,B-.16,B+.16,y-1.5,H)}
   lathe('gal',f,0,0,[[.55,T-.8],[.55,T+.6]],8);lathe('shake',f,0,0,[[.6,T+.6],[.85,T+1],[.7,T+1.5],[.22,T+2],[.12,T+4.4],[0,T+4.5]],8);cross(f,0,0,T+4.3,1.6);
   winU(f,-L,0,-1,y,1.3,2.3);for(const q of[-1,1])for(const u of[-1.7,1.7])winV(f,u,q*W,q,y+2.8,.7,.9)}
  // footbridge over the inner ditch
  {const[x,z,a,l,p,q]=C.dbr,f=fr(x,z,a),y=u=>p+(q-p)*(u/l+.5)+.25;for(let u=-l/2;u<l/2-.01;u+=1)boxAt('plank',f,u,u+.94,-1.3,1.3,y(u)-.2,y(u));for(const s of[-1,1]){for(let k=0;k<=6;k++){const u=-l/2+.3+k*(l-.6)/6;boxAt('beam',f,u-.12,u+.12,s*1.2-.12,s*1.2+.12,y(u)-4,y(u)+1)}rod('beam',pt(f(-l/2,y(-l/2)+1,s*1.2)),pt(f(l/2,y(l/2)+1,s*1.2)),.07)}}
  // mouth of the secret passage to the Dnieper
  {const[x,z,a,y]=C.passage,f=fr(x,z,a);for(const s of[-1,1])boxAt('beam',f,-6,.4,s*1.1-.2,s*1.1+.2,y-1,y+1.9);boxAt('beam',f,-6,.6,-1.4,1.4,y+1.9,y+2.2);boxAt('earth',f,-7,-.2,-1.9,1.9,y+2.2,y+2.6);winU(f,.35,0,1,y,1.9,1.9)}
  // mill of 1560 below the dam: two working wheels, a third not finished
  {const y=D.damY+.35,f=fr(25.3,76.5,1);for(const u of[-3.6,0,3.6])for(const v of[-2.6,2.6])boxAt('beam',f,u-.2,u+.2,v-.2,v+.2,-3,y);boxAt('gal',f,-4,4,-2.9,2.9,y-.3,y+3);gable('shake','gal',f,-4,4,-2.9,2.9,y+3,y+6.2);winU(f,-4,0,-1,y,1.1,1.9);
   const wheel=(v,done)=>{const c=2.4,R=2.3,P=(t,r,s)=>pt(f(r*Math.cos(t),c+r*Math.sin(t),v+s)),n=16;for(let i=0;i<n;i++){const t=i*2*Math.PI/n,t2=t+2*Math.PI/n;if(i%4===0)for(const s of[-.5,.5])rod('beam',P(t,0,s),P(t,R,s),.07);if(!done&&i>4)continue;for(const s of[-.5,.5])rod('plank',P(t,R,s),P(t2,R,s),.11);if(done)rod('plank',P(t,R-.45,0),P(t,R+.12,0),.42)}};
   wheel(-3.9,1);wheel(3.9,1);wheel(6.1,0);boxAt('beam',f,-.18,.18,-4.8,7,2.22,2.58);boxAt('beam',f,-.2,.2,6.8,7.2,-3,2.4);boxAt('beam',f,-.2,.2,-5,-4.6,-3,2.4);
   for(const v of[-3.9,3.9]){boxAt('plank',f,-7.5,-.2,v-.6,v+.6,4.75,4.85);boxAt('race',f,-7.5,-.1,v-.55,v+.55,4.85,5);for(const s of[-1,1]){boxAt('plank',f,-7.5,-.2,v+s*.6-.05,v+s*.6+.05,4.75,5.2);boxAt('beam',f,-3.6,-3.3,v+s*.5-.1,v+s*.5+.1,-3,4.75)}}}
 }
 Object.assign(M,{shake:['#7d7466',1],race:['#6f97a0',.3],course:['#a08069',1],beam:['#54422f',1],dark:['#241f19',1],bronze:['#7a6234',.45],log3:['#8c6c46',1],soil:['#5b4632',1],leaf:['#5f7d3c',1],leaf2:['#7f9a4a',1]});
 M.stone2=['#ffffff',1,rubble];M.gal=['#7a6044',1];M.roof2=['#6f6656',1];
 const cs=new THREE.Group();cs.name='Castle_1560_hypothesis';for(const k in S){const m=mk(k,S[k].geo());m.name='castle_'+k;cs.add(m)}cs.visible=false;root.add(cs);
 // the long house itself, as on the plan
 for(const k in S)delete S[k];
 {const b=D.B.find(b=>b.n==='old'),f=fr(b.x,b.z,b.a),y=b.y,L=b.L/2,W=b.W/2;boxAt('log2',f,-L,L,-W,W,y-2.5,y+b.h);hip('shingle',f,-L,L,-W,W,y+b.h,y+b.ridge);for(const s of[-1,1]){row(f,-L+1,L-1,s*W,s,y+1,.8,1,3.6);for(const v of[-4,0,4])winU(f,s*L,v,s,y+1,.8,1)}boxAt('brick',f,L*.3-.45,L*.3+.45,-.45,.45,y+b.ridge-1.2,y+b.ridge+.9)}
 {const b=D.B.find(b=>b.n==='old'),f=fr(b.x,b.z,b.a),y=b.y,W=b.W/2,s=soup('shingle');boxAt('dark',f,-.7,.7,-W-.08,-W+.1,y+.5,y+2.6);boxAt('plank',f,-2,2,-W-2.4,-W,y-2,y+.45);for(const u of[-1.9,1.9])boxAt('log2',f,u-.12,u+.12,-W-2.4,-W-2.16,y+.4,y+2.9);
  s.quad(f(-2.4,y+2.8,-W-2.8),f(0,y+4.2,-W-2.8),f(0,y+4.2,-W+.6),f(-2.4,y+2.8,-W+.6));s.quad(f(2.4,y+2.8,-W+.6),f(0,y+4.2,-W+.6),f(0,y+4.2,-W-2.8),f(2.4,y+2.8,-W-2.8));soup('log2').tri(f(-2.2,y+2.85,-W-2.5),f(2.2,y+2.85,-W-2.5),f(0,y+4.05,-W-2.5));for(let i=0;i<3;i++)boxAt('plank',f,-1.2,1.2,-W-2.7-i*.35,-W-2.4,y-2,y+.3-i*.18)}
 const old=new THREE.Group();old.name='Long_house_on_plan';for(const k in S){const m=mk(k,S[k].geo());m.name='old_'+k;old.add(m)}root.add(old);

 // town hall of 1620, hypothesis: stands in place of the long house; form from the description of the timber hall in Smolyany (1742): square, two storeys, gallery with balusters, shingled, cupola, gates on two sides, at the end of the shops; clock and bell are recorded for Orsha
 for(const k in S)delete S[k];
 {const b=D.B.find(b=>b.n==='old'),f=fr(b.x,b.z,b.a),y=b.y,c=-14.6,q=6.5,g=5.1,B=y-2.5;
  boxAt('wood',f,c+q,21.3,-4.6,4.6,B,y+3.3);gable('shingle','wood',f,c+q,21.3,-6.9,6.9,y+3,y+7.6,.2);
  for(const s of[-1,1])for(let u=c+q+1.6;u<21;u+=3.4){boxAt('plank',f,u-1.5,u-1.3,s*6.6-.1,s*6.6+.1,B,y+3);boxAt('plank',f,u-.9,u+1.2,Math.min(s*4.6,s*5.5),Math.max(s*4.6,s*5.5),y+.95,y+1.1);winV(f,u+.15,s*4.6,s,y+1.15,1.9,1.4)}
  boxAt('wood',f,c-q,c+q,-q,q,B,y+4.2);boxAt('plank',f,c-q-1,c+q+1,-q-1,q+1,y+4.2,y+4.45);boxAt('wood',f,c-g,c+g,-g,g,y+4.4,y+8);
  const e=q+.8,N=6;for(let i=0;i<=N;i++){const t=-e+2*e*i/N;for(const s of[-1,1])for(const[u,v]of[[t,s*e],[s*e,t]])boxAt('plank',f,c+u-.13,c+u+.13,v-.13,v+.13,y+4.4,y+7.6)}
  for(let t=-e;t<=e;t+=.42)for(const s of[-1,1])for(const[u,v]of[[t,s*e],[s*e,t]])boxAt('trim',f,c+u-.06,c+u+.06,v-.06,v+.06,y+4.4,y+5.4);
  for(const s of[-1,1]){boxAt('plank',f,c-e,c+e,s*e-.1,s*e+.1,y+5.4,y+5.55);boxAt('plank',f,c+s*e-.1,c+s*e+.1,-e,e,y+5.4,y+5.55);
   winV(f,c,s*q,s,y,3.4,3.5);boxAt('plank',f,c-3.5,c-1.75,s*(q+.12)-.1,s*(q+.12)+.1,y,y+3.4);boxAt('plank',f,c+1.75,c+3.5,s*(q+.12)-.1,s*(q+.12)+.1,y,y+3.4);
   row(f,c-g+.6,c+g-.6,s*g,s,y+5.5,1,1.5,3);for(const v of[-3,0,3])winU(f,c+s*g,v,s,y+5.5,1,1.5)}
  for(const v of[-3.2,3.2])winU(f,c-q,v,-1,y+1.4,1.1,1.3);
  hip('shingle',f,c-e,c+e,-e,e,y+7.5,y+13.2,.7);
  boxAt('wood',f,c-1.9,c+1.9,-1.9,1.9,y+10,y+17);boxAt('trim',f,c-2.05,c+2.05,-2.05,2.05,y+16.8,y+17.1);
  const disc=(ax,s)=>{const t=soup('trim'),h=soup('iron'),P=(a,r,d)=>ax?f(c+s*(1.9+d),y+13.6+r*Math.sin(a),r*Math.cos(a)):f(c+r*Math.cos(a),y+13.6+r*Math.sin(a),s*(1.9+d));for(let i=0;i<20;i++){const a=i*Math.PI/10,b=a+Math.PI/10;h.tri(P(0,0,.06),P(a,1.4,.06),P(b,1.4,.06));t.tri(P(0,0,.12),P(a,1.2,.12),P(b,1.2,.12))}for(const[a,l]of[[1.2,1],[2.8,.7]])h.quad(P(a-1.57,.08,.18),P(a,l,.18),P(a,l,.18),P(a+1.57,.08,.18))};
  for(const s of[-1,1]){disc(0,s);disc(1,s);winV(f,c,s*1.9,s,y+15.2,1.5,1.4);winU(f,c+s*1.9,0,s,y+15.2,1.5,1.4)}
  lathe('shingle',f,c,0,[[3,y+17],[2.5,y+18.2],[1.2,y+19.4],[.7,y+20],[.7,y+20.8],[0,y+22]],8);boxAt('iron',f,c-.07,c+.07,-.07,.07,y+21.8,y+24);boxAt('gold',f,c-.05,c+.95,-.05,.05,y+23,y+23.8)}
 M.gold=['#c9a13b',.4];
 const th=new THREE.Group();th.name='Town_hall_hypothesis';for(const k in S){const m=mk(k,S[k].geo());m.name='hall_'+k;th.add(m)}th.visible=false;root.add(th);
 for(const k in S)delete S[k];
 // Crown stores: long timber granary on posts, blind log walls, vents, loading doors, wide eaves; look assumed
 for(const[t,x,z,L0,W0,lo,hi]of D.mag){const f=fr(x,z,Math.PI/2),L=L0/2,W=W0/2-1.1,y=hi+.7;for(let u=-L+.3;u<=L;u+=(2*L-.6)/8)for(const v of[-W+.3,0,W-.3])boxAt('plank',f,u-.22,u+.22,v-.22,v+.22,lo-.8,y);boxAt('plank',f,-L,L,-W,W,y-.12,y+.12);boxAt('log2',f,-L,L,-W,W,y+.12,y+4);gable('shingle','log2',f,-L,L,-W,W,y+4,y+8.6,1.1);
  for(const s of[-1,1]){for(let u=-L+2;u<L;u+=(2*L-4)/5)winV(f,u,s*W,s,y+3.1,.7,.3);}
  for(const u of[-L*.5,L*.5]){boxAt('dark',f,u-1.05,u+1.05,W-.02,W+.06,y+.15,y+2.6);boxAt('plank',f,u-2.1,u-1.05,W+.02,W+.12,y+.15,y+2.6);boxAt('plank',f,u+1.05,u+2.1,W+.02,W+.12,y+.15,y+2.6);boxAt('plank',f,u-1.8,u+1.8,W,W+2,y-.1,y+.1);for(const k of[-1.7,1.7])boxAt('plank',f,u+k-.12,u+k+.12,W+1.75,W+2,lo-.8,y);const q=soup('plank');q.quad(f(u-1,y+.1,W+2),f(u+1,y+.1,W+2),f(u+1,lo,W+5),f(u-1,lo,W+5));q.quad(f(u-1,lo,W+5),f(u+1,lo,W+5),f(u+1,y+.1,W+2),f(u-1,y+.1,W+2))}}
 const mags=new THREE.Group();mags.name='Crown_stores_1781_1798';for(const k in S){const m=mk(k,S[k].geo());m.name='mag_'+k;mags.add(m)}mags.visible=false;root.add(mags);
 // trees
 const tr0=[],t2=[],t3=[],okT=new Set(D.okop.trees);const col=(g,c)=>{const n=g.attributes.position.count,a=new Float32Array(n*3),q=new THREE.Color(c);for(let i=0;i<n;i++)q.toArray(a,i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');return g.index?g.toNonIndexed():g};
 const pal=['#6d8a45','#5e7d40','#7b9450','#58743d'];const hidT=new Set(D.post.trees);D.trees.forEach(([x,z,s,y],i)=>{const tr=hidT.has(i)?t2:okT.has(i)?t3:tr0;const a=col(new THREE.IcosahedronGeometry(s*.55,1),pal[i%4]);a.scale(1,1.15,1);a.translate(x,y+s*.95,z);tr.push(a);const b=col(new THREE.CylinderGeometry(s*.05,s*.08,s*.6,5),'#6b5640');b.translate(x,y+s*.25,z);tr.push(b)});
 const tm=new THREE.Mesh(mergeGeometries(tr0),new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,name:'trees'}));tm.name='trees';tm.castShadow=true;root.add(tm);
 if(t2.length){const m=new THREE.Mesh(mergeGeometries(t2),tm.material);m.name='p78_trees';m.castShadow=true;p78.add(m)}
 if(t3.length){const m=new THREE.Mesh(mergeGeometries(t3),tm.material);m.name='r78_trees';m.castShadow=true;r78.add(m)}
 // terrain
 const n=D.nx*D.nz,dec=b=>{const bin=atob(b),o=new Float32Array(n);for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|bin.charCodeAt(2*i+1)<<8;if(v>32767)v-=65536;o[i]=v/100}return o},hs=dec(D.hgt),pd=dec(D.pond);
 const[x0,z0,x1,z1]=D.ext,p=new Float32Array(n*3),uv=new Float32Array(n*2),ix=[];
 for(let j=0;j<D.nz;j++)for(let i=0;i<D.nx;i++){const k=j*D.nx+i,s=i/(D.nx-1),t=j/(D.nz-1);p.set([x0+(x1-x0)*s,hs[k],z0+(z1-z0)*t],k*3);uv.set([s,t],k*2);if(i<D.nx-1&&j<D.nz-1){const a=k,b=k+1,c=k+D.nx,d=c+1;ix.push(a,c,b,b,c,d)}}
 const tg=new THREE.BufferGeometry();tg.setAttribute('position',new THREE.BufferAttribute(p,3));tg.setAttribute('uv',new THREE.BufferAttribute(uv,2));tg.setIndex(ix);tg.computeVertexNormals();
 const te=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({map:groundTex,roughness:1,name:'ground'}));te.name='terrain';te.receiveShadow=true;root.add(te);
 // mask of the projected ditch: black = no ground
 const setOkop=v=>{okop.visible=v;r78.visible=toll.visible=!v;const m=te.material;
  if(v&&!te.userData.mask){const c=document.createElement('canvas');c.width=c.height=4096;const g=c.getContext('2d'),X=q=>[(q[0]-x0)/(x1-x0)*4096,(q[1]-z0)/(z1-z0)*4096];g.fillStyle='#fff';g.fillRect(0,0,4096,4096);g.fillStyle='#000';
   for(const R of D.okop.ditch)for(let i=1;i+2<R.length;i++){const e=(r,j,k,t)=>[r[j][0]+(r[k][0]-r[j][0])*t,r[j][1]+(r[k][1]-r[j][1])*t],a=R[i],b=R[i+1],P=[e(a,0,1,.12),e(a,3,2,.12),e(b,3,2,.12),e(b,0,1,.12)].map(X);g.beginPath();P.forEach((p,j)=>j?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill();g.strokeStyle='#000';g.lineWidth=.6;g.stroke()}
   const t=new THREE.CanvasTexture(c);t.flipY=false;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;te.userData.mask=t}
  m.alphaMap=v?te.userData.mask:null;m.alphaTest=v?.5:0;m.needsUpdate=true};
 // skirt
 const sk=new Soup(),pt=(i,j)=>{const k=j*D.nx+i;return[p[k*3],p[k*3+1],p[k*3+2]]},B=-14,dn=q=>[q[0],B,q[2]];
 const edge=(a,b)=>sk.quad(a,dn(a),dn(b),b);for(let i=0;i<D.nx-1;i++){edge(pt(i+1,0),pt(i,0));edge(pt(i,D.nz-1),pt(i+1,D.nz-1))}for(let j=0;j<D.nz-1;j++){edge(pt(0,j),pt(0,j+1));edge(pt(D.nx-1,j+1),pt(D.nx-1,j))}
 const sm=new THREE.Mesh(sk.geo(),new THREE.MeshStandardMaterial({color:'#8b7558',roughness:1,side:THREE.DoubleSide,name:'skirt'}));sm.name='skirt';root.add(sm);
 const wa=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#5f8690',roughness:.18,metalness:.1,transparent:true,opacity:.82,name:'water'}));wa.position.set((x0+x1)/2,0,(z0+z1)/2);wa.name='water';wa.receiveShadow=true;root.add(wa);
 // Orshitsa above the mill dam: its own, higher surface
 {const pp=p.slice(),ii=[];for(let k=0;k<n;k++)pp[k*3+1]=pd[k];for(let i=0;i<ix.length;i+=3)if(pd[ix[i]]>0&&pd[ix[i+1]]>0&&pd[ix[i+2]]>0)ii.push(ix[i],ix[i+1],ix[i+2]);
 const use=new Map(),q=[],jj=ii.map(k=>{if(!use.has(k)){use.set(k,q.length/3);q.push(pp[k*3],pp[k*3+1],pp[k*3+2])}return use.get(k)});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(q,3));g.setIndex(jj);g.computeVertexNormals();const po=new THREE.Mesh(g,wa.material);po.name='orshitsa';po.receiveShadow=true;root.add(po)}
 return{root,okop,r78,toll,setOkop,post,p78,mags,shops,up78,up83,city,castle:cs,island:isl,hall:th,old,trees:tm,terrain:te,heightAt(x,z){const i=Math.round((x-x0)/(x1-x0)*(D.nx-1)),j=Math.round((z-z0)/(z1-z0)*(D.nz-1));return hs[Math.min(Math.max(j,0),D.nz-1)*D.nx+Math.min(Math.max(i,0),D.nx-1)]}};
}
