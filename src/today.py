import sys,os,json,math,numpy as np,cv2,rasterio
sys.path.insert(0,'src');from osm import load;from georef import EN,LAT0,LON0,KX,KY
N,W,R=load()
# window metres
E0,E1,N0,N1=-1300,1500,-1100,1500;s=.5
w,h=int((E1-E0)*s),int((N1-N0)*s)
ee,nn=np.meshgrid(np.linspace(E0,E1,w),np.linspace(N1,N0,h));lat,lon=LAT0+nn/KY,LON0+ee/KX
def smp(a,la0,lo0,dla,dlo):return cv2.remap(a.astype(np.float32),((lon-lo0)/dlo).astype(np.float32),((la0-lat)/dla).astype(np.float32),cv2.INTER_CUBIC)
d=rasterio.open('geo/cop30.tif');T=d.transform;A=d.read(1);print('cop',A.shape,T)
C=smp(A,T.f+T.e/2,T.c+T.a/2,-T.e,T.a)
B=np.fromfile('geo/srtm.hgt','>i2').reshape(3601,3601);S=smp(B,55,30,1/3600,1/3600)
np.save('geo/today_cop.npy',C)
print('cop range',C.min(),C.max(),'srtm',S.min(),S.max(),'mean diff',(S-C).mean().round(2),'sd',(S-C).std().round(2))
def draw(Z,fn):
    g=cv2.GaussianBlur(Z,(0,0),4);gy,gx=np.gradient(g);sh=np.clip(.55+gx*2.2+gy*2.2,0,1);t=np.clip((g-151)/(178-151),0,1)
    c=cv2.applyColorMap((255*t).astype(np.uint8),cv2.COLORMAP_TERRAIN if hasattr(cv2,'COLORMAP_TERRAIN') else cv2.COLORMAP_SUMMER).astype(np.float32);im=np.clip(c*(.45+.75*sh[...,None]),0,255).astype(np.uint8)
    for lv in range(152,180,3):
        cs,_=cv2.findContours((g>lv).astype(np.uint8),cv2.RETR_LIST,cv2.CHAIN_APPROX_NONE);cv2.drawContours(im,cs,-1,(90,90,90),1)
    P=lambda ids:np.int32([((EN(N[n]['lat'],N[n]['lon'])[0]-E0)*s,(N1-EN(N[n]['lat'],N[n]['lon'])[1])*s) for n in ids if n in N])
    for e in W.values():
        t=e.get('tags',{});p=P(e['nodes'])
        if len(p)<2:continue
        if 'building' in t:cv2.polylines(im,[p],True,(120,60,60),1)
        if t.get('waterway'):cv2.polylines(im,[p],False,(255,60,0),2)
        if t.get('natural')=='water' or t.get('waterway')=='riverbank':cv2.polylines(im,[p],False,(255,0,0),2)
        if t.get('highway') in('primary','secondary','tertiary','residential','unclassified'):cv2.polylines(im,[p],False,(255,255,255),1)
    for r in R.values():
        if r.get('tags',{}).get('natural')=='water':
            for m in r['members']:
                if m['type']=='way' and m['ref'] in W:cv2.polylines(im,[P(W[m['ref']]['nodes'])],False,(255,0,0),2)
    for n,la,lo in [('coll',54.50738,30.42271),('bursa',54.50729,30.42203),('trin',54.50953,30.4252),('dom',54.50538,30.41608),('ili',54.50276,30.4177),('fran',54.50487,30.41382),('bas',54.51187,30.41881),('bas2',54.512219,30.416952),('mill',54.50623,30.42137),('zamch',54.50534,30.41901),('nativ',54.50625,30.41753),('dukh',54.50631,30.41641),('michael',54.50638,30.41794)]:
        e,q=EN(la,lo);p=(int((e-E0)*s),int((N1-q)*s));cv2.circle(im,p,4,(0,0,255),-1);cv2.putText(im,n,(p[0]+5,p[1]-3),0,.45,(0,0,200),1)
    for x in range(-1000,1500,500):cv2.putText(im,str(x),(int((x-E0)*s),12),0,.4,(0,0,0),1)
    cv2.imwrite(fn,im)
draw(C,'/tmp/orsha.QF07/today.png');draw(S,'/tmp/orsha.QF07/today_srtm.png')
