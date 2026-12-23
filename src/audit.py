"""Checks every building of trace.py against visible water, streets, the exported ground mesh and its neighbours.
usage: python src/audit.py [src/trace.py]"""
import sys,io,contextlib,math,os
p=sys.argv[1] if len(sys.argv)>1 else 'src/trace.py'
s=open(p).read().split('# ---- painted ground texture')[0].replace('os.path.abspath(__file__)',repr(os.path.abspath(p)))
ns={'__name__':'x'}
with contextlib.redirect_stdout(io.StringIO()):exec(compile(s,p,'exec'),ns)
import numpy as np,cv2
from shapely.geometry import box
from shapely import affinity
K,CX,CY,X0,Y0,X1,Y1,S,Hm=[ns[k] for k in('K','CX','CY','X0','Y0','X1','Y1','S','Hm')];rd,WL=ns['rd'],ns['WL']
st=5.;xs=np.linspace(X0,X1-S,int((X1-X0)/st)+1);ys=np.linspace(Y0,Y1-S,int((Y1-Y0)/st)+1)
m=lambda A:cv2.remap(cv2.GaussianBlur(A.astype(np.float32),(3,3),0),*[a.astype(np.float32) for a in np.meshgrid((xs-X0)/S,(ys-Y0)/S)],cv2.INTER_LINEAR)
G,Wg=m(Hm),m(WL)
def at(A,x,y):
    u,v=(x-xs[0])/(xs[1]-xs[0]),(y-ys[0])/(ys[1]-ys[0]);i,j=int(v),int(u);a,b=v-i,u-j;return (A[i,j]*(1-b)+A[i,j+1]*b)*(1-a)+(A[i+1,j]*(1-b)+A[i+1,j+1]*b)*a
R=[]
def rect(x,y,a,L,W):return affinity.translate(affinity.rotate(box(-L/K/2,-W/K/2,L/K/2,W/K/2),a,origin=(0,0),use_radians=True),x,y)
z=ns['z']
for i,r in enumerate(ns['houses']):
    q=rect(r[0],r[1],r[2],r[3],r[4]);v=[z(*c) for c in q.exterior.coords];R.append((('drawn','inferred')[r[6]]+str(i),q,min(max(v),min(v)+1.8),min(v)-2))
for b in ns['B']:R.append((b['n']+':'+b['style'],rect(b['x']/K+CX,b['z']/K+CY,b['a'],b['L'],b['W']),b['y'],b['y']-2.5))
n=dict(water=0,road=0,buried=0,floating=0,overlap=0)
for k,(nm,q,fl,ba) in enumerate(R):
    x0,y0,x1,y1=q.bounds;P=[(x,y) for x in np.arange(x0,x1,2) for y in np.arange(y0,y1,2) if q.contains(ns['Point'](x,y))]+list(q.exterior.coords)
    g=np.array([at(G,*c) for c in P]);w=np.mean([at(G,*c)<at(Wg,*c) for c in P]);o=q.intersection(rd).area/q.area
    ov=[R[j][0] for j in range(k) if R[j][1].intersection(q).area>.03*min(q.area,R[j][1].area)];f=[]
    if w>0:n['water']+=1;f.append(f'WATER {w:.0%}')
    if o>.02:n['road']+=1;f.append(f'ROAD {o:.0%}')
    if g.max()>fl+1.1:n['buried']+=1;f.append(f'BURIED {g.max()-fl:.1f}m')
    if g.min()<ba:n['floating']+=1;f.append(f'FLOATING {ba-g.min():.1f}m')
    if ov:n['overlap']+=1;f.append('OVER '+','.join(ov))
    if f:c=q.centroid;print(f'{nm:18s}({c.x:.0f},{c.y:.0f}) {math.sqrt(q.area)*K:.0f}m',' | '.join(f))
print(len(R),n)
