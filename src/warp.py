"""Plan pixels -> real metres: thin-plate warp through surviving buildings and river bends; samples the DEM on the plan grid."""
import os,sys,numpy as np,cv2,rasterio
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import grey_opening,gaussian_filter
from georef import EN,LAT0,LON0,KX,KY,way
C=[ # plan px , east/north m , kind
 ((2650,1843),way(62116482),'b'),((2734,2469),way(96989172),'b'),((3149,2411),way(102853426),'b'),((2728,2628),EN(54.50487,30.41382),'b'),((2322,1770),EN(54.50953,30.4252),'b'),((2164,2373),(-235,495),'b'),
 ((2921,1902),(75,-265),'r'),((2945,2345),(-275,-385),'r'),((2640,2025),(-45,-75),'r'),((2490,1950),(25,115),'r'),((1662,2425),(-215,925),'r'),((1162,2518),(-260,1390),'r'),
 ((2990,1900),(100,-320),'r'),((2900,1450),(455,-105),'r'),((2740,1385),(556,12),'r'),((2400,1180),(760,250),'r'),((2100,1000),(915,480),'r'),((1800,790),(1160,675),'r'),
 ((3020,2340),(-255,-430),'r'),((3160,2760),(-540,-720),'r'),((3330,2990),(-560,-965),'r')]
P=np.array([c[0] for c in C],float);Q=np.array([c[1] for c in C],float)
F=RBFInterpolator(P/1000,Q,kernel='thin_plate_spline',smoothing=.004)
def dem(X0,Y0,X1,Y1,S):
    g=12;xs=np.arange(X0,X1+g,g);ys=np.arange(Y0,Y1+g,g);xx,yy=np.meshgrid(xs,ys)
    en=F(np.c_[xx.ravel(),yy.ravel()]/1000).reshape(len(ys),len(xs),2)
    W,H=(X1-X0)//S,(Y1-Y0)//S;px,py=np.meshgrid(np.arange(W)*S/g,np.arange(H)*S/g);E,N_=[cv2.remap(en[...,k].astype(np.float32),px.astype(np.float32),py.astype(np.float32),cv2.INTER_LINEAR) for k in(0,1)]
    d=rasterio.open(os.path.join(HERE,'../geo/cop30.tif'));T=d.transform;A=d.read(1);r0=int((T.f-LAT0)/-T.e)-130;c0=int((LON0-T.c)/T.a)-180;A=A[r0:r0+260,max(c0,0):c0+360].astype(float);c0=max(c0,0)
    # resample to 10 m metric grid, strip buildings and trees (opening ~90 m), smooth
    e=np.arange(-3000,3000,10.);n=np.arange(2800,-2800,-10.);ee,nn=np.meshgrid(e,n);co=((ee/KX+LON0-T.c)/T.a-.5-c0).astype(np.float32);ro=((T.f-(nn/KY+LAT0))/-T.e-.5-r0).astype(np.float32)
    raw=cv2.remap(A.astype(np.float32),co,ro,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    yy,xx=np.mgrid[-4:5,-4:5];disk=xx**2+yy**2<=18;op=grey_opening(gaussian_filter(raw,1),footprint=disk);gr=gaussian_filter(np.maximum(op,np.minimum(raw,op+.8)),2.2)
    s=lambda Z:cv2.remap(Z.astype(np.float32),((E+3000)/10).astype(np.float32),((2800-N_)/10).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
    gx=np.gradient(E,S,axis=1);gy=np.gradient(E,S,axis=0);hx=np.gradient(N_,S,axis=1);hy=np.gradient(N_,S,axis=0);J=gx*hy-gy*hx
    return s(gr),s(raw),J
if __name__=='__main__':
    r=np.hypot(*(F(P/1000)-Q).T);print('residual m: rms',r.mean().round(1),'max',r.max().round(1))
    X0,Y0,X1,Y1=1080,880,3960,3340;G,Rw,J=dem(X0,Y0,X1,Y1,2);print('jac sign ok',(J<0).mean().round(3),'scale m/px pct',np.sqrt(np.abs(np.percentile(J,[1,50,99]))).round(2));print('ground',G.min().round(1),G.max().round(1))
    # Dnieper level along the traced river axis
    ax=[(1800,800),(2100,1000),(2400,1180),(2740,1385),(2990,1700),(3010,2100),(3030,2560),(3160,2760),(3330,2990)];print('river raw',[round(float(Rw[(y-Y0)//2,(x-X0)//2]),1) for x,y in ax if Y0<=y<Y1]);
    for nme,(x,y) in dict(collegium=(2650,1843),market=(2505,1735),trin=(2300,1770),castle=(2830,2090),castleS=(2850,2220),dom=(2734,2469),fran=(2758,2617),basil=(2164,2373),bern=(2259,2059),ilya=(3149,2411),east=(3600,1300),mission=(1730,1302),sw=(2200,2950),nun=(1580,2272),synag=(2482,2260)).items():print(nme,round(float(G[(y-Y0)//2,(x-X0)//2]),1),end='; ')
    lo=151.;t=np.clip((G-lo)/26,0,1);gy,gx=np.gradient(cv2.GaussianBlur(G,(0,0),3));c=cv2.applyColorMap((255*t).astype(np.uint8),cv2.COLORMAP_SUMMER).astype(np.float32)*np.clip(.75+gx*6+gy*6,.3,1.3)[...,None]
    pl=cv2.resize(cv2.imread(os.path.expanduser('~/Downloads/orsha-plan-1778.jpg'))[Y0:Y1,X0:X1],(G.shape[1],G.shape[0]),interpolation=cv2.INTER_AREA).astype(np.float32)/235
    im=np.clip(c*pl,0,255).astype(np.uint8)
    for lv in range(152,182,2):
        cs,_=cv2.findContours((G>lv).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE);cv2.drawContours(im,cs,-1,(160,0,120) if lv%10==0 else (150,90,60),1)
    cv2.imwrite('/tmp/orsha.QF07/warp.png',im)
