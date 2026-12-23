# seamless texture of fitted boulders in lime mortar (castle walls of the 1560 layer); 1 tile = 3.2 m
import numpy as np,cv2
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
N=512;rng=np.random.default_rng(1560);R=8;pts=[]
for r in range(R):
    n=int(rng.integers(6,9));w=rng.uniform(.75,1.3,n);x=np.cumsum(w/w.sum());pts+=[((a-w[i]/w.sum()/2+rng.uniform(-.01,.01))*N,(r+.5+rng.uniform(-.14,.14))*N/R) for i,a in enumerate(x)]
pts=np.array(pts);n=len(pts);A=np.vstack([pts+[i*N,j*N] for i in(-1,0,1) for j in(-1,0,1)])
yy,xx=np.mgrid[:N,:N];warp=lambda s:gaussian_filter(rng.normal(size=(N,N)),s,mode='wrap')
a,b=warp(9),warp(9);xx=xx+a/a.std()*3;yy=yy+b/b.std()*3
d,i=cKDTree(A).query(np.c_[xx.ravel(),yy.ravel()],k=2);e=((d[:,1]-d[:,0])/2).reshape(N,N);i=(i[:,0]%n).reshape(N,N)
pal=np.array([[150,142,130],[128,122,114],[166,150,132],[150,126,112],[118,116,112],[172,162,146],[138,130,116]],float)
col=pal[rng.integers(0,len(pal),n)]*rng.uniform(.9,1.1,(n,1));img=col[i]
c=A[4*n:5*n][i];lo=np.clip(e/16,0,1);sh=.72+.36*np.sqrt(lo);sh+=-.004*(yy-c[...,1])*(abs(yy-c[...,1])<60)   # rounded stones, lit from above
g=warp(1.2);g2=warp(5);img=img*sh[...,None]*(1+.05*g/g.std()+.04*g2/g2.std())[...,None]
m=np.clip((4.2-e)/2.2,0,1)[...,None];mort=np.array([188,178,160.])*(1+.04*g/g.std())[...,None];img=img*(1-m)+mort*m
cv2.imwrite('src/rubble.jpg',np.clip(img,0,255)[...,::-1].astype('uint8'),[1,82])
