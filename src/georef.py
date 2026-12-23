"""Fit plan pixels -> local metres (east,north about LAT0,LON0) from surviving buildings."""
import json,math,numpy as np,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from osm import load
LAT0,LON0=54.5075,30.4215
KX=111320*math.cos(math.radians(LAT0));KY=111250
def EN(lat,lon):return((lon-LON0)*KX,(lat-LAT0)*KY)
N,W,R=load()
def way(i):
    from shapely.geometry import Polygon
    p=Polygon([EN(N[n]['lat'],N[n]['lon']) for n in W[i]['nodes'] if n in N]);return(p.centroid.x,p.centroid.y)
C=[('collegium',(2650,1843),way(62116482)),('trinitarian wing',(2322,1770),EN(54.50953,30.4252)),('dominican church',(2734,2469),way(96989172)),('ilyinskaya',(3149,2411),way(102853426)),('franciscan cloister',(2728,2628),EN(54.50487,30.41382)),('basilian church',(2164,2373),EN(54.51182,30.4187)),('mill',(2636,2137),way(1226683783))]
def fit(S,kind='sim'):
    P=np.array([c[1] for c in S],float);Q=np.array([c[2] for c in S],float)
    if kind=='sim': # x'=a*x+b*y+c ; y'=b*x-a*y+d  (image y is down -> mirrored)
        A=[];B=[]
        for (x,y),(e,n) in zip(P,Q):A+=[[x,y,1,0],[-y,x,0,1]];B+=[e,n]
        a,b,c,d=np.linalg.lstsq(np.array(A),np.array(B),rcond=None)[0];return np.array([[a,b,c],[b,-a,d]])
    return np.linalg.lstsq(np.c_[P,np.ones(len(P))],Q,rcond=None)[0].T
ap=lambda M,p:M@np.array([p[0],p[1],1.])
if __name__=='__main__':
    for k in('sim','aff'):
        M=fit(C,k);r=[math.dist(ap(M,c[1]),c[2]) for c in C];print(k,'scale m/px',np.round(np.sqrt(abs(np.linalg.det(M[:,:2]))),4),'rms',round(float(np.sqrt(np.mean(np.square(r)))),1),{c[0]:round(v) for c,v in zip(C,r)})
        for i in range(len(C)):
            S=C[:i]+C[i+1:];M2=fit(S,k);print('   without',C[i][0],'-> predicted off by',round(math.dist(ap(M2,C[i][1]),C[i][2])),'m; scale',round(float(np.sqrt(abs(np.linalg.det(M2[:,:2])))),4))
    M=fit(C);print('plan up is bearing',round(math.degrees(math.atan2(*-M[:,1])),1),'compass arrow bearing',round(math.degrees(math.atan2(*(M[:,:2]@np.array([-188,-235])))),1))
    inv=np.linalg.inv(np.vstack([M,[0,0,1]]))
    for n,q in [('bursa',way(62116447)),('nativity',way(96989156)),('michael1998',way(96989169)),('zamchishche',EN(54.50534,30.41901)),('kutein stream end',EN(54.4990,30.4322))]:print(n,(inv@np.array([*q,1]))[:2].round())
