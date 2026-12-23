import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from warp import *
Fs=[];
for i in range(len(P)):
    m=np.arange(len(P))!=i;f=RBFInterpolator(P[m]/1000,Q[m],kernel='thin_plate_spline',smoothing=.004)
    e=np.hypot(*(f(P[i:i+1]/1000)[0]-Q[i]));Fs.append(e);print(C[i][2],C[i][0],round(e))
print('median',np.median(Fs))
