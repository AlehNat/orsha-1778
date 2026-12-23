"""Orsha 1778 plan -> metric scene data. All coordinates are pixels of orsha-plan-1778.jpg,
read off gridded crops (crop origin + position/1.4)."""
import json,math,random,base64,cv2,numpy as np
from shapely.geometry import Polygon,Point,LineString,box
from shapely.ops import unary_union
from shapely import affinity
random.seed(1778);rng=np.random.default_rng(1778)
K=213.36/283.4      # m per px: 100 sazhen = 283.4 px on the plan's own scale bar
CX,CY=2600,2050; X0,Y0,X1,Y1=1080,880,3960,3340
O=dict(nw=(2000,1050),ne=(2500,1050),sw=(1850,2050),se=(2500,2050))
def P(c,*p):ox,oy=O[c];return [(ox+x/1.4,oy+y/1.4) for x,y in p]
def PA(*p):return [(2140+x/2,1660+y/2) for x,y in p]
def poly(p):return Polygon(p).buffer(0)
# ---- water
north=[(1069,100),(1272,288),(1412,444),(1537,631),(1616,703),(1756,719),(1975,794),(2100,912),(2287,1037),(2321,1050),(2400,1105),(2443,1143),(2521,1189),(2614,1239),(2657,1282),(2721,1325),(2793,1354),(2893,1393),(2936,1429),(2975,1471),(3000,1507),(3025,1579),(3039,1693),(3039,1750),(3057,1829),(3054,1957),(3057,2100),(3071,2193),(3086,2300),(3054,2350),(3054,2407),(3075,2479),(3082,2529),(3114,2586),(3143,2657),(3193,2714),(3236,2793),(3271,2850),(3300,2914),(3357,2957),(3429,3021),(3500,3064),(3819,3190),(4040,3390)]
south=[(819,162),(1037,319),(1256,506),(1412,694),(1569,834),(1850,881),(2006,959),(2143,1050),(2207,1082),(2271,1129),(2321,1193),(2414,1261),(2500,1300),(2564,1343),(2607,1375),(2646,1389),(2686,1414),(2750,1439),(2793,1471),(2857,1500),(2900,1536),(2921,1579),(2936,1621),(2949,1646),(2936,1693),(2946,1750),(2957,1829),(2946,1886),(2921,1904),(2936,1956),(2961,1964),(2964,2050),(2957,2121),(2971,2186),(2988,2236),(2986,2264),(2957,2296),(2921,2318),(2871,2325),(2889,2379),(2932,2386),(2957,2429),(2975,2486),(2993,2550),(3029,2600),(3039,2657),(3071,2707),(3107,2750),(3118,2807),(3157,2871),(3200,2929),(3236,2986),(3271,3043),(3343,3086),(3421,3143),(3491,3178),(3694,3256),(3850,3412)]
dnieper=poly(north+south[::-1])
orsh=poly([(897,2625),(1037,2569),(1162,2506),(1412,2469),(1662,2412),(1787,2366),(1893,2351),(1957,2349),(2000,2354),(2057,2325),(2100,2282),(2136,2261),(2193,2218),(2243,2193),(2279,2154),(2314,2114),(2350,2093),(2379,2061),(2429,2021),(2464,1971),(2486,1936),(2514,1925),(2557,1939),(2600,1959),(2650,1971),(2595,2145),(2564,2118),(2507,2107),(2479,2086),(2443,2075),(2400,2086),(2350,2129),(2307,2161),(2279,2204),(2221,2243),(2157,2271),(2100,2307),(2057,2343),(1979,2375),(1850,2378),(1787,2388),(1662,2436),(1412,2492),(1162,2530),(1037,2592),(897,2650)])
armS=poly([(2622,2151),(2630,2143),(2639,2143),(2668,2182),(2689,2229),(2729,2271),(2800,2307),(2871,2325),(2925,2316),(2945,2388),(2889,2379),(2836,2368),(2786,2332),(2736,2300),(2679,2250),(2654,2204),(2640,2182),(2624,2166)])
armN=poly([(2630,2012),(2646,2016),(2714,2013),(2750,1991),(2793,1961),(2836,1946),(2886,1934),(2921,1900),(2945,1900),(2950,1964),(2857,1960),(2807,1975),(2757,2015),(2721,2031),(2650,2034),(2628,2030)])
bars=[poly([(2902,1939),(2930,1920),(2960,1910),(2978,1935),(2970,1943),(2940,1939)]),poly([(2886,2354),(2905,2351),(2925,2340),(2955,2357),(2932,2375)]),poly([(2505,2014),(2540,2015),(2575,2035),(2580,2045),(2540,2045),(2510,2028)])]
water=unary_union([dnieper,orsh,armS,armN]).difference(unary_union(bars))
# ---- relief: crest lines are the ragged brush edges of the plan; heights are assumed
town=poly([(900,700),(1300,700),(1550,900),(1850,950),(2071,1050),(2143,1100),(2236,1143),(2293,1207),(2343,1254),(2421,1314),(2500,1350),(2571,1386),(2629,1421),(2721,1471),(2807,1521),(2871,1564),(2896,1664),(2907,1764),(2907,1857),(2857,1900),(2793,1929),(2714,1940),(2686,1951),(2600,1940),(2514,1912),(2450,1960),(2400,1985),(2314,1986),(2230,1985),(2120,1960),(2050,1835),(1850,1840),(1412,1803),(1131,1741),(881,1600)])
midN=poly([(900,1500),(2500,1900),(2470,1945),(2400,2010),(2330,2075),(2290,2110),(2230,2150),(2130,2215),(2014,2290),(1900,2310),(1662,2385),(1500,2420),(1100,2470),(900,2550)])
southT=poly([(2321,2179),(2364,2143),(2443,2125),(2493,2136),(2564,2157),(2593,2193),(2607,2236),(2664,2264),(2736,2314),(2800,2364),(2843,2393),(2900,2443),(2943,2507),(2971,2607),(3029,2693),(3086,2764),(3107,2843),(3143,2907),(3164,2971),(3207,3000),(3250,3064),(3290,3130),(3500,3250),(3700,3330),(3800,3500),(900,3500),(1000,2950),(1381,2866),(1569,2850),(1850,2764),(1943,2707),(2100,2671),(2193,2643),(2271,2600),(2330,2540),(2300,2400)])
rav=unary_union([LineString([(2314,2560),(2300,2680),(2316,2770)]).buffer(17),LineString([(2690,2920),(2730,3000),(2780,3080),(2900,3110),(3050,3110),(3180,3080),(3260,3090)]).buffer(20)])
southT=southT.difference(rav)
midS=poly([(1000,2620),(1400,2520),(1662,2460),(1850,2405),(2000,2400),(2060,2370),(2160,2300),(2240,2265),(2330,2200),(2420,2400),(2340,2650),(1850,2800),(1000,2950)])
eastT=poly([(2857,1257),(2957,1336),(3000,1414),(3057,1507),(3079,1607),(3107,1729),(3093,1893),(3114,2036),(3136,2264),(3121,2493),(3179,2550),(3264,2671),(3350,2793),(3386,2879),(3500,2979),(3787,3115),(3944,2912),(4200,2900),(4200,600),(3100,600),(3014,1093),(2921,1150)])
eastH=poly([(3064,1157),(3143,1286),(3271,1393),(3293,1550),(3286,1657),(3386,1679),(3500,1571),(3700,1300),(3950,1200),(4200,1200),(4200,600),(3090,600)]).union(poly([(3300,1721),(3343,1814),(3429,1850),(3500,1886),(3600,2250),(4200,2250),(4200,1250),(3900,1250),(3700,1400),(3560,1590),(3420,1700)]))
nT=poly([(2100,820),(2486,1093),(2593,1143),(2686,1179),(2736,1207),(2757,1093),(2786,1050),(2760,850),(2700,600),(2000,600)]).union(poly([(2821,1050),(2829,1193),(2921,1150),(3014,1093),(3100,600),(2800,600)]))
castle=poly([(2670,2090),(2700,2050),(2760,2025),(2828,1985),(2893,1980),(2915,2010),(2915,2230),(2900,2285),(2860,2290),(2790,2255),(2735,2200),(2695,2140)])
castle=unary_union([castle,Polygon([(2694,2095),(2790,2012),(2827,1990),(2895,1991),(2895,2077),(2775,2129),(2694,2124)]).buffer(9)])   # level ground under the northern enclosure
dip=LineString([(2700,2148),(2780,2147),(2850,2122),(2925,2104)]).buffer(8)   # the ditch between the two parts of the hill, as shaded on the plan
S=2;W=(X1-X0)//S;H=(Y1-Y0)//S          # raster at 2 px
def ras(g):
    m=np.zeros((H,W),np.uint8)
    for q in getattr(g,'geoms',[g]):
        if q.geom_type!='Polygon' or q.is_empty:continue
        cv2.fillPoly(m,[np.int32(np.round((np.array(q.exterior.coords)-[X0,Y0])/S))],1)
        for i in q.interiors:cv2.fillPoly(m,[np.int32(np.round((np.array(i.coords)-[X0,Y0])/S))],0)
    return m
def sd(g):
    m=ras(g);return (cv2.distanceTransform(m,cv2.DIST_L2,5)-cv2.distanceTransform(1-m,cv2.DIST_L2,5))*S
def step(d,a,b):t=np.clip((d-a)/(b-a),0,1);return t*t*(3-2*t)
def lev(g,h,w=34):return h*step(sd(g),-w,4)
def noise(n):
    a=cv2.resize(rng.normal(size=(n*H//W+2,n)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC);return a
# heights: present-day Copernicus DEM (metres above the Dnieper, 150 m) read through the plan->map warp of warp.py
import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from warp import dem
RIVER=150.;h=dem(X0,Y0,X1,Y1,S)[0]-RIVER
# water levels: Dnieper and the castle arms 0; the Orshitsa above the mill dam about 4 m, rising upstream (DEM: 154..155.3)
dO,dR=sd(orsh),sd(water.difference(orsh.buffer(2)));up=dO>dR;xx=np.arange(W)*S+X0;pond=np.broadcast_to(4+1.3*np.clip((2600-xx)/1520,0,1),(H,W));WL=np.where(up,pond,0.)
h=np.maximum(h,WL+1.3+.2*noise(40))
isl=Polygon([(2640,2030),(2760,2000),(2880,1950),(2965,1950),(2990,2150),(2960,2345),(2860,2325),(2740,2275),(2660,2160)])   # castle island: steep edge as drawn, low ground round it
e=step(sd(castle),-22,4);foot=np.minimum(h,2.2);h=np.where(sd(isl)>0,foot+(h-foot)*e,h);h=h-3.4*step(sd(dip),-8,6)*(sd(castle)>-10)
dw=cv2.GaussianBlur(np.maximum(dO,sd(water)).astype(np.float32),(0,0),4);bank=step(-dw,2,26);h=np.where(dw>-1,WL-.17*np.clip(dw+1,0,13),WL+np.maximum((h-WL)*bank,.09*np.minimum(-dw-1,14)))   # an even slope through the waterline keeps the shore smooth
# the ravine on the road to Mogilev: crest lines are the ragged brush edges of the plan, the 30 m DEM (and the town of today) hardly shows it. Depth is assumed: about 5 m below the present surface at the road
gul=Polygon([(2677,2912),(2705,2925),(2740,2965),(2770,3005),(2800,3045),(2822,3070),(2862,3087),(2905,3100),(2950,3112),(2985,3120),(3020,3133),(3058,3143),(3090,3143),(3120,3133),(3150,3121),(3175,3105),(3200,3090),(3225,3082),(3240,3066),(3262,3052),(3300,3070),(3350,3108),(3395,3145),(3355,3160),(3325,3162),(3300,3172),(3270,3178),(3250,3190),(3225,3208),(3200,3222),(3170,3228),(3145,3236),(3120,3231),(3090,3237),(3075,3252),(3040,3272),(2990,3300),(2950,3318),(2907,3314),(2925,3290),(2950,3278),(2980,3258),(3010,3243),(3020,3228),(3021,3213),(3010,3197),(2985,3187),(2950,3183),(2925,3185),(2895,3172),(2860,3160),(2835,3145),(2810,3133),(2783,3123),(2770,3130),(2778,3150),(2790,3180),(2775,3178),(2760,3165),(2748,3150),(2725,3160),(2715,3180),(2690,3195),(2692,3165),(2710,3140),(2740,3118),(2762,3098),(2752,3085),(2725,3060),(2705,3020),(2692,2985),(2675,2945)])
_hz=lambda x,y:float(h[int(np.clip((y-Y0)/S,0,H-1)),int(np.clip((x-X0)/S,0,W-1))])
_main=[(2690,2930,.6),(2725,2990,2.8),(2765,3055,4.2),(2800,3100,4.8),(2870,3125,5),(2950,3148,5),(3040,3175,5),(3110,3180,5),(3195,3165,5)];_fz=[]
for x_,y_,d_ in _main:_fz.append(min(_hz(x_,y_)-d_,_fz[-1]-.3 if _fz else 99))
_ax=[[(x_,y_,f_) for (x_,y_,_),f_ in zip(_main,_fz)]+[(3260,3128,min(5.4,_fz[-1]-1)),(3320,3112,2.2)]]   # down to the river bank
_ax.append([(2925,3306,_hz(2925,3306)-.6),(2965,3290,_hz(2965,3290)-2.8),(3020,3252,_hz(3020,3252)-4.2),(3070,3205,_fz[7]+.6)]);_ax.append([(2700,3182,_hz(2700,3182)-.6),(2730,3142,_hz(2730,3142)-2.4),(2768,3110,_fz[3]+.4)])
_yy,_xx=np.mgrid[:H,:W];_yy=_yy*S+Y0;_xx=_xx*S+X0;_num=np.zeros((H,W));_den=np.zeros((H,W))
for a_ in _ax:
    bd=np.full((H,W),1e9);bf=np.zeros((H,W))
    for (x1_,y1_,f1_),(x2_,y2_,f2_) in zip(a_,a_[1:]):
        l2=(x2_-x1_)**2+(y2_-y1_)**2;t_=np.clip(((_xx-x1_)*(x2_-x1_)+(_yy-y1_)*(y2_-y1_))/l2,0,1);d_=np.hypot(_xx-x1_-t_*(x2_-x1_),_yy-y1_-t_*(y2_-y1_));m_=d_<bd;bd[m_]=d_[m_];bf[m_]=(f1_+t_*(f2_-f1_))[m_]
    w_=1/(bd+4)**3;_num+=w_*bf;_den+=w_
_fl=cv2.GaussianBlur((_num/_den).astype(np.float32),(0,0),4);_in=sd(gul);h=h-np.maximum(h-_fl,0)*step(_in,-3,29)
# the road goes down and up on ramps of about 1:8, cut into the slopes (assumed)
_rs=((_xx-3073)*.5883+(_yy-2980)*.8086)*K;_ro=np.abs(-(_xx-3073)*.8086+(_yy-2980)*.5883)*K;_rp=lambda s_:_hz(3073+.5883*s_/K,2980+.8086*s_/K)
_rf=_rp(160);_pr=np.interp(_rs,[118,154,170,207],[_rp(118),_rf,_rf,_rp(209)]);h=h+(_pr-h)*(1-step(_ro,6,17))*((_rs>118)&(_rs<207))
# the narrow ravine beside the road to Smolyany, open to the Orshitsa slope: outline from the plan, the DEM keeps only a 2 m dent; depth assumed (up to ~7 m)
gul2=Polygon([(2300,2765),(2305,2778),(2318,2779),(2330,2772),(2337,2750),(2330,2715),(2326,2680),(2328,2650),(2335,2625),(2348,2610),(2350,2580),(2345,2540),(2340,2505),(2295,2505),(2290,2540),(2285,2580),(2283,2620),(2279,2650),(2284,2690),(2293,2730)])
_f2=np.interp(_yy,[2490,2515,2545,2590,2640,2690,2735,2768],[22.6,25.8,27.4,29,30.6,32.2,34.2,36.8]);h=h-np.maximum(h-_f2,0)*step(sd(gul2),-3,19)
print('ravine floor m',[round(f_,1) for f_ in _fz],'surface',[round(_hz(x_,y_),1) for x_,y_,_ in _main])
# Basilians: church frame (m) from the 1778 outline, u+ = front (plan right, south), v+ = plan down (west); the house (OSM way 99725881) adjoins the front corner on the river side
def BZ(u,v):a=math.radians(-18);return 2166+(u*math.cos(a)-v*math.sin(a))/K,2374.6+(u*math.sin(a)+v*math.cos(a))/K
bzh=Polygon([BZ(*q) for q in((28.2,-10.2),(28.2,-60.9),(-6.2,-60.9),(-6.2,-46.9),(17.5,-46.9),(17.5,-10.2))]);bzc=Polygon([BZ(*q) for q in((22,-10),(22,10),(-18,10),(-18,-10))])
_g=10.3;h=h+(np.maximum(h,_g)-h)*step(sd(bzh),-10,0)   # the house stands on level ground at the very edge of the bank (photographs); the 30 m DEM smooths that edge away
Hm=h
def z(x,y):
    i=min(max(int((y-Y0)/S),0),H-1);j=min(max(int((x-X0)/S),0),W-1);return float(Hm[i,j])
# ---- plots and houses drawn on the plan
nw=lambda *p:P('nw',*p); ne=lambda *p:P('ne',*p); sw=lambda *p:P('sw',*p); se=lambda *p:P('se',*p)
plots=[nw(*p) for p in [[(620,402),(785,512),(735,575),(800,630),(645,765),(455,665)],[(880,565),(1215,745),(1220,790),(1165,800),(1115,742),(1058,735),(945,805),(820,650)],[(755,690),(870,755),(915,830),(860,905),(675,785)],[(975,870),(1143,810),(1195,870),(1228,940),(1020,990)],[(1030,1005),(1220,955),(1190,1060),(1140,1113),(1100,1110)],[(940,840),(1000,965),(860,1030),(830,980)],[(640,960),(690,925),(790,985),(800,1055),(590,1000)],[(640,1025),(800,1070),(725,1190),(700,1190),(695,1150),(610,1090)],[(1160,1110),(1262,1145),(1160,1222),(1090,1215)],[(470,1185),(680,1170),(685,1220),(525,1255),(515,1355),(462,1350)],[(115,1235),(395,1143),(445,1175),(130,1280)]]]
plots+=[sw(*p) for p in [[(683,162),(753,148),(780,160),(788,215),(755,300),(698,322)],[(803,155),(830,160),(890,235),(728,385),(690,330),(760,300),(805,215)],[(830,110),(880,130),(917,180),(873,193),(808,145)],[(925,172),(1000,185),(1030,260),(970,310),(910,235)],[(855,300),(880,328),(930,290),(957,320),(890,380),(850,418),(745,400)],[(735,410),(850,432),(887,488),(850,518),(805,475),(708,437)],[(890,398),(935,437),(893,470),(857,430)],[(700,453),(798,485),(783,597),(690,597)],[(808,490),(893,593),(795,594)],[(690,607),(895,607),(927,677),(705,685)],[(905,605),(998,620),(975,675),(925,650)],[(960,455),(1065,410),(1140,525),(1020,595),(990,500),(1008,480)],[(1025,605),(1125,578),(1165,590),(1225,685),(1080,763),(1040,660),(1012,650)],[(1005,660),(1030,670),(1060,745),(1003,765)],[(1130,345),(1285,485),(1185,565),(1095,435),(1075,390)],[(447,857),(592,842),(598,993),(455,1005)],[(738,837),(898,772),(903,800),(850,910),(743,950)]]]
plots+=[se(*p) for p in [[(345,688),(560,575),(615,640),(380,762)],[(405,775),(600,700),(635,750),(478,832)],[(487,845),(645,765),(750,915),(590,1005)],[(540,1055),(575,1040),(725,1270),(700,1290)],[(605,1015),(750,935),(835,1105),(710,1210)],[(872,90),(943,85),(965,245),(892,225)],[(1148,390),(1232,400),(1232,472),(1142,453)],[(1245,413),(1358,430),(1350,493),(1243,478)]]]
plots+=[ne(*p) for p in [[(1172,8),(1226,8),(1238,168),(1185,170)],[(780,608),(833,592),(853,668),(800,683)],[(828,857),(882,845),(900,950),(850,958)],[(910,125),(1065,107),(1065,145),(914,163)]]]
plots+=[nw(*p) for p in [[(893,75),(938,33),(1040,122),(995,170)],[(980,28),(1010,0),(1090,38),(1043,82)],[(1240,33),(1328,92),(1222,165),(1190,152)],[(1347,400),(1425,365),(1507,503),(1438,548)]]]
plots+=[[(2338,937),(2369,881),(2562,1047),(2522,1094)],[(1300,2662),(1647,2481),(1700,2637),(1341,2778)]]
gardens=[nw((270,590),(650,780),(575,895),(180,795)),nw((45,110),(370,305),(260,565),(160,525),(0,440)),nw((395,315),(597,405),(445,660),(270,590)),nw((180,805),(565,910),(495,1105),(250,1060),(80,1060)),
 se((985,255),(1230,215),(1235,390),(960,420)),se((1243,215),(1400,215),(1400,410),(1243,410)),se((960,475),(1230,500),(1220,622),(960,600)),se((885,625),(1215,645),(1210,680),(1285,690),(1310,840),(1115,930)),se((1125,950),(1300,870),(1400,1040),(1265,1140)),
 [(1378,2712),(1000,2640),(1000,2300),(1080,2300)],[(3440,2690),(3880,2720),(3790,3080),(3430,2850)]]
gardens=gardens[:-2]+gardens[-1:]
mon=dict(jes=nw((800,1070),(1000,985),(1115,1140),(1105,1180),(1040,1235),(960,1262),(725,1205)),dom=se((275,580),(395,490),(470,520),(555,555),(345,668)),fran=se((70,825),(325,700),(575,1015),(385,1125),(283,927),(188,975)),nik=sw((935,475),(998,606),(905,597),(855,528)),bern=[(2113,2063),(2272,2013),(2303,2083),(2154,2186)],basy=sw((350,445),(378,378),(455,365),(472,410),(465,460),(497,470),(533,577),(408,622)),basg=sw((45,555),(345,450),(405,620),(95,738)),nun=[(1164,2193),(1648,2118),(1609.5,2259),(1659.5,2275),(1625.5,2381),(1114,2350)],mis=[(1507.5,921.5),(1787.5,970),(1766.5,1046),(1836.5,1071.5),(1818,1161.5),(1832.5,1166),(1763.5,1500),(1727.5,1494),(1720,1503.5),(1439.5,1396.5)],ili=se((875,450),(960,455),(957,600),(873,595)))
drawn=[('nw',[[(820,532),(838,522),(868,550),(855,566)],[(755,650),(778,625),(803,632),(775,658)],[(795,680),(810,655),(835,675),(820,698)],[(700,682),(718,665),(745,690),(725,707)],[(640,680),(675,643),(687,655),(657,688)],[(748,715),(765,690),(798,712),(780,732)],[(645,760),(675,732),(685,745),(660,770)],[(520,795),(540,760),(550,767),(535,802)],[(838,797),(860,795),(858,830),(838,825)],[(870,790),(880,780),(925,825),(905,830)],[(905,765),(918,753),(932,768),(918,780)],[(930,800),(945,785),(960,800),(940,815)],[(960,850),(975,835),(988,848),(975,860)],[(1122,768),(1212,745),(1222,790),(1165,803),(1155,785),(1128,790)],[(1212,820),(1235,803),(1243,820),(1228,832)],[(1190,1082),(1248,1096),(1246,1106),(1192,1095)],[(1210,995),(1275,1005),(1230,1065),(1190,1060)],[(925,970),(965,950),(975,970),(935,988)],[(988,1012),(1005,1003),(1015,1018),(1000,1027)],[(605,960),(640,955),(640,1005),(610,1000)],[(670,920),(688,910),(697,925),(680,935)],[(785,1015),(808,1015),(803,1058),(785,1052)],[(550,1088),(605,1097),(590,1150),(575,1168),(545,1165),(540,1145)],[(612,1122),(675,1118),(670,1150),(608,1155)],[(780,1118),(810,1130),(780,1182),(752,1175)],[(955,1240),(985,1237),(992,1258),(957,1262)],[(1092,1215),(1112,1222),(1105,1243),(1090,1235)],[(105,972),(147,980),(122,1070),(80,1062)],[(33,1293),(55,1277),(68,1295),(45,1310)]]),
('ne',[[(1132,92),(1158,92),(1158,147),(1133,147)],[(1173,452),(1190,450),(1195,500),(1177,500)],[(1213,507),(1265,505),(1267,553),(1217,555)],[(1194,795),(1220,795),(1220,838),(1194,838)],[(1237,913),(1288,915),(1286,985),(1237,983)],[(1185,1002),(1219,1002),(1217,1075),(1187,1072)],[(1235,1048),(1266,1050),(1267,1097),(1235,1095)],[(1198,1118),(1218,1118),(1217,1172),(1198,1170)],[(1234,1150),(1251,1150),(1251,1167),(1234,1167)],[(817,1164),(863,1166),(863,1206),(817,1204)],[(942,1194),(971,1194),(971,1222),(943,1221)],[(895,1229),(926,1229),(925,1258),(895,1256)],[(1034,1205),(1056,1206),(1056,1227),(1035,1227)],[(1133,1238),(1157,1238),(1156,1285),(1133,1283)],[(1194,1336),(1220,1336),(1220,1355),(1194,1355)],[(1237,1308),(1280,1310),(1280,1356),(1237,1355)],[(1240,1417),(1267,1417),(1267,1462),(1240,1462)]]),
('se',[[(1243,130),(1268,130),(1268,195),(1243,193)],[(1207,183),(1222,183),(1222,200),(1207,199)],[(1240,262),(1269,262),(1269,285),(1240,285)],[(957,372),(996,378),(985,423),(947,415)],[(1018,382),(1070,390),(1060,438),(1010,430)],[(895,444),(917,446),(916,462),(895,462)],[(945,453),(965,453),(965,474),(945,473)],[(968,436),(1015,447),(1015,468),(968,462)],[(1220,487),(1256,495),(1250,523),(1216,516)],[(946,627),(967,627),(966,645),(946,645)],[(1008,650),(1027,650),(1026,668),(1008,667)],[(1057,669),(1074,669),(1074,688),(1057,687)],[(1106,713),(1132,703),(1142,724),(1116,738)],[(1248,714),(1286,713),(1287,747),(1248,745)],[(1267,804),(1294,804),(1298,842),(1270,850)],[(1275,880),(1300,870),(1337,920),(1310,935)],[(430,722),(497,686),(505,703),(435,737)],[(473,738),(522,711),(528,724),(483,747)],[(540,818),(580,795),(586,808),(546,828)],[(425,790),(438,775),(456,790),(440,803)],[(603,1015),(625,1007),(660,1070),(637,1085)],[(685,1157),(765,1103),(800,1140),(710,1208)],[(722,1222),(785,1175),(813,1225),(795,1240),(775,1213),(737,1240)],[(617,1118),(635,1105),(650,1140),(635,1150)],[(753,1310),(770,1298),(783,1318),(766,1328)],[(703,1345),(715,1330),(738,1350),(722,1365)],[(125,1213),(145,1195),(184,1235),(165,1253)],[(208,1305),(228,1290),(254,1317),(237,1332)],[(282,800),(300,790),(346,845),(330,856)],[(393,550),(410,540),(418,553),(440,533),(457,550),(435,595),(415,580)],[(352,522),(378,505),(386,515),(360,533)],[(145,153),(157,145),(167,160),(153,168)]]),
('sw',[[(1065,175),(1085,185),(1105,235),(1077,265),(1052,243),(1062,215)],[(1103,290),(1122,257),(1143,268),(1128,302)],[(955,135),(1000,140),(996,161),(952,158)],[(880,130),(900,115),(913,130),(895,147)],[(897,200),(910,190),(921,203),(910,213)],[(992,320),(1045,268),(1063,283),(1010,342)],[(1045,312),(1072,290),(1082,300),(1055,322)],[(1015,345),(1035,330),(1040,340),(1023,353)],[(942,375),(987,347),(1005,372),(962,403)],[(985,402),(1012,385),(1022,400),(1000,418)],[(1036,420),(1048,407),(1056,418),(1045,430)],[(1062,455),(1085,440),(1110,485),(1090,492)],[(1108,520),(1128,507),(1140,525),(1122,535)],[(1128,553),(1142,545),(1158,573),(1145,580)],[(638,378),(670,363),(680,388),(650,398)],[(632,300),(685,285),(690,330),(633,352)],[(370,412),(405,400),(410,413),(375,427)],[(335,470),(357,465),(367,497),(345,504)],[(362,545),(380,540),(388,558),(368,563)],[(35,542),(52,537),(55,553),(38,556)],[(1243,157),(1275,145),(1285,180),(1250,192)]])]
city=lambda *p:[(1630+x,900+y) for x,y in p]
houses=[]   # cx,cy(px),angle,length_m,width_m,wall_h,src(0 drawn,1 inferred)
occ=[]
def addrect(p,src,hh=None):
    q=poly(p);r=np.array(q.minimum_rotated_rectangle.exterior.coords)[:4]
    e=[r[1]-r[0],r[2]-r[1]];l=[np.hypot(*v) for v in e];i=int(l[1]>l[0]);a=math.atan2(e[i][1],e[i][0])
    c=r.mean(0);k=q.area/q.minimum_rotated_rectangle.area;k=math.sqrt(k) if k<.86 else 1;L,Wd=l[i]*K*k,l[1-i]*K*k   # keep the drawn area when the outline is not a rectangle
    if k<1:c=np.array(q.centroid.coords[0])
    houses.append([c[0],c[1],a,L,Wd,hh or (3.2 if Wd<9 else 3.8),src]);occ.append(q.buffer(4))
for c,l in drawn:
    for p in l:
        q=P(c,*p);m=np.mean(q,0)
        if math.dist(m,(2583,2266))<6:print('long house on the old market taken out of the plain ones',m);continue
        if math.dist(m,(2606,1630))<6:print('stone house of the chancellery taken out of the plain ones',m);continue
        if min(math.dist(m,q_) for q_ in[(2558,1873),(2715,1775),(2695,1942)])<8:print('Jesuit service building taken out of the plain ones',m);continue
        if min(math.dist(m,(2802,2452)),math.dist(m,(2724.5,2637.5)))<14:print('friars house taken out of the plain ones',m);continue
        if math.dist(m,(2617,2207))<14:   # angled house by the mill: two wings
            addrect([(2604,2179),(2614,2172),(2631,2201),(2620,2207)],0);addrect([(2601,2225),(2621,2207),(2639,2219),(2619,2240)],0);continue
        if math.dist(m,(3051,2921))<14:   # L-shaped house at the south gate
            addrect([(3016,2923),(3047,2900),(3056,2916),(3026,2936)],0);addrect([(3049,2899),(3061,2889),(3081,2925),(3068,2936)],0);continue
        addrect(q,0)
addrect([(3108,3182),(3125,3183.5),(3123.8,3213.5),(3107.3,3211.5)],0,3.4)   # lone building by the Mogilev road, down in the ravine; not named on the plan
addrect([(1754,1469),(1764,1470),(1758.5,1496),(1751,1495)],0)   # small house in the corner of the missionaries' plot
for x,y,l,w,a in [(1111,600,16,10,88),(1116.8,631.4,10.2,3.6,87),(1117.4,656,9.3,5.8,87),(1119.7,689.6,10.4,6.2,85),(1088,859.5,7.6,7,55),(1135,678,10,7,90),(1141,724,45,16,86),(1105,750,20,7,4),(1120.3,761,8.8,8,0),(1145,760,14,8,8),(1178,785,50,22,38),(1217,818,20,18,40)]:
    addrect(list(affinity.translate(affinity.rotate(box(-l/.64,-w/.64,l/.64,w/.64),a,origin=(0,0)),x/.32+100,y/.32+100).exterior.coords)[:4],0)   # far-east street, from the overview crop
addrect([(3431,2567),(3464,2567),(3464,2647),(3437,2647)],0);addrect([(3438,2650),(3464,2650),(3475,2673),(3462,2686)],0)   # bent house beyond the Dnieper
# ---- landmarks: rects cx,cy,deg,L,W in px
B=[] 
def blk(n,p,hh,roof,mat='stone'):
    q=poly(p);occ.append(q.buffer(5));c=q.representative_point();B.append(dict(k='blk',n=n,p=[[(x-CX)*K,(y-CY)*K] for x,y in list(q.exterior.coords)[:-1]],h=hh,roof=roof,mat=mat,y=min(z(x,y) for x,y in q.exterior.coords)))
def ch(n,style,cx,cy,deg,L,Wd,hh,ridge,mat='stone',**k):
    q=affinity.translate(affinity.rotate(box(-L/2,-Wd/2,L/2,Wd/2),deg,origin=(0,0)),cx,cy);occ.append(q.buffer(6))
    B.append(dict(k='ch',n=n,style=style,x=(cx-CX)*K,z=(cy-CY)*K,a=math.radians(deg),L=L*K,W=Wd*K,h=hh,ridge=ridge,mat=mat,y=min(z(x,y) for x,y in q.exterior.coords),**k))
def bar(n,cx,cy,deg,L,Wd,hh,ridge,mat='stone',**k):ch(n,'bar',cx,cy,deg,L,Wd,hh,ridge,mat,**k)
# Jesuits: general plan of c.1835 (1 px = 0.3387 m, bar of 10 sazhen = 63 px), church centre at (250,345) of that sheet; the church stands 4.5 deg askew on the sheet, turned back here, which also fits the black buildings of the 1778 plan
def J(x,y):
    a,b=(x-250)*.3387/K,(y-345)*.3387/K;a,b=a*.9969+b*.0785,b*.9969-a*.0785;return 2727.5-.891*a-.454*b,1877+.454*a-.891*b
def jb(x,y,deg,Lm,Wm,h,r,**k):ch('jes',k.pop('style','bar'),*J(x,y),deg,Lm/K,Wm/K,h,r,**k)
ch('jes','jes',2727.5,1877,63,46.4/K,33/K,18.5,25)
jb(349,368,153.9,35,8.8,4.5,7,style='jschool')   # school: 35 m on the 1778 plan, longer (up to the yard wall) on that of 1835
# covered passage: octagon with one corridor to the college and one to the presbytery (plan of 1835; Levko 2004, fig. 48b no. 4). Not drawn on the 1778 plan
jb(338.7,388,153,6.4,6.4,4.3,6.8,style='joct');jb(336,405,243,10,3,3.4,4.8);jb(312,386.5,153,14,3,3.4,4.8)
jb(331,478,244,44,16.5,9.2,14,style='coll');jb(411,515,152.8,38,12,9.2,13.7)
jb(288,499,153,13,8.5,5.3,8.3,ref=1)   # refectory, one storey (Levko p. 163, drawing of c.1841)
ch('jes','bar',2758.7,1912.5,-40,6/K,6/K,3.6,6.2)   # small black (stone) building in the south wall on the 1778 plan, use unknown
bar('jes',2596,1919,14.5,60,16,9.5,15,dorm=1)
# The yard. Grey (timber) buildings of the 1778 plan; uses after the numbered plan of the early 19th c. (Rusiecki p. 65). That later yard was larger, so only its order is followed
ch('jes','jserv',2558,1873,116.1,35.5/K,17.3/K,3.8,11,'wood',use='brew')
ch('jes','jserv',2715,1775,-31,10.8/K,10.2/K,3.8,8.5,'wood',use='pharm')
ch('jes','jserv',2695,1942,-6.5,18.9/K,11.9/K,3.8,8.5,'wood',use='gate')
# stable and forge are on the later plans only, along the far fence: places and sizes assumed
ch('jes','jserv',2636,1798,-24.2,30/K,7/K,3,6.8,'log',use='stable');ch('jes','jserv',2589,1818,-24.2,8.8/K,5.5/K,2.8,5.6,'log',use='forge')
jyard=[(2558,1873),(2715,1775),(2695,1942)]
jwall=[(2707,1940),(2738.7,1932.5),(2760,1906),(2789.5,1888),(2798.7,1868.7),(2796,1860),(2781,1850),(2745,1805),(2708.7,1753.7),(2571,1814),(2521,1910),(2564,1918),(2627.5,1935),(2684,1948.5)]   # yard wall, open at the gatehouse; black line of the 1778 plan, stone after Levko p. 163 (north side: only a thin line on that plan)
jgard=[(2684,1812),(2709,1787),(2724,1784),(2729,1781),(2788,1862),(2784,1886),(2771,1893),(2751,1845),(2722,1842),(2700,1850)]
jcourt=[(2636,1862),(2664,1850),(2680,1880),(2658,1890),(2640,1892)]
# Trinitarians: survey of 1833 (1 px = 0.166 m, from the 40-sazhen bar of its general plan), church centre at (824,410) of that sheet
def TR(x,y):
    u,v=(y-410)*.166/K,(824-x)*.166/K;a=math.radians(26);return 2338.8+u*math.cos(a)-v*math.sin(a),1717.5+u*math.sin(a)+v*math.cos(a)
ch('trin','trin',2338.8,1717.5,26,42/K,20/K,16,23)
ch('trin','bar',*TR(549,435),26,59/K,15/K,9.2,17);ch('trin','bar',*TR(676,332),116,28/K,11.3/K,9.2,15);ch('trin','bar',*TR(750,428),26,20.5/K,4.5/K,6.5,8)
ch('trin','well',*TR(397,518),26,5/K,5/K,3,5.5)
gw=LineString(nw((565,910),(495,1105)))
tgs=[]
for sx in (462,825):
    q=LineString([TR(sx,300),TR(sx,1300)]).intersection(gw)
    if not q.is_empty:ch('trin','tgate',q.x,q.y,math.degrees(math.atan2(*reversed(np.subtract(gw.coords[1],gw.coords[0]))))-90,2,9,4.9,6);print('gate',sx);tgs.append(gw.project(q)*K)
bar('trin',2256,1836,0,150,16,4.5,8);bar('trin',2184,1818,95,28,17,4.5,8);bar('trin',2322,1843,90,32,21,6,10)
# Government offices: outline measured on the 1778 plan (37.2 x 15.4 m, ratio 2.42); heights and front from the model project in Rusiecki p. 82 (ratio 2.36), scaled by the 37.2 m front
ch('chanc','chanc',2522.7,1685.3,25.2,37.2/K,15.4/K,10.3,12.7)
# Second building drawn black (= stone) in the chancellery yard on the plans of 1778 and 1798; Rusiecki counts two 2-storey offices of stone. Outline from the plan; use (treasury, archive) and look assumed
ch('kazna','kazna',2606,1630,math.degrees(-1.514),18.9/K,11.8/K,6.8,10.2);occ[-1]=affinity.translate(affinity.rotate(box(-18.9/K/2,-11.8/K/2,18.9/K/2,11.8/K/2),math.degrees(-1.514),origin=(0,0)),2606,1630).buffer(4)
# Bernardines. Church: place and axis from the 1778 plan, size from the site plan of 1838 (view px at 1800 high, 1 px = 0.194 m, bar of 40 sazhen), look from the view of c.1760
ch('bern','bern',2259,2059,-22,22/K,11.6/K,8.4,12.6);bar('bern',2280,2084,-24,27,14,7.5,12)
# Two-storey house (survives, OSM way 99726088): not on the 1778 plan; placed from the church by the 1838 site plan, church centre at (810,1290), altar to the north = sheet up
def BS(x,y):
    a,b=(x-810)*.194/K,(y-1290)*.194/K;return 2259-.375*a+.927*b,2059-.927*a-.375*b
_n,_s=BS(893,874),BS(923.8,1063);ch('bern','bcorp',(_n[0]+_s[0])/2,(_n[1]+_s[1])/2,math.degrees(math.atan2(_n[1]-_s[1],_n[0]-_s[0])),36.4/K,9.6/K,7.9,11.5)
occ.append(LineString([BS(800,935),BS(975,932)]).buffer(9.5/2/K+3))   # its west wing and the privy passage
# Church of the Nativity of the Virgin (1661, works finished 1781, brick; pulled down in the 1950s-60s). Place and axis from the 1778 plan, which draws a ~20 x 20 m cross;
# walls from the excavated foundations: 19 m long plus the apse, 11.5 m wide, 13.4 m at both ends (O. N. Levko 2004, pp. 161-163, fig. 72); domes from photographs of 1912-1943; the bell tower (after 1818) left out
ch('res','nativ',2646.3,2309.3,136,19/K,13.4/K,7.2,10,'white')
bar('res',2629,2288,131,24/K,7.8/K,5.6,9,'white');bar('res',2618.6,2292.6,221,11.2/K,7/K,5.6,8.6,'white')   # L-shaped house beside it, outline from the plan, use unknown
ch('nik','cross',2486,2425,-35,18,18,6,9,'wood');ch('nik','cross',2507,2443,-35,24,24,7,11,'wood')
# Dominicans: outlines from the 1778 plan, looks assumed (the wooden church of 1649; the present one is of 1780-1808)
ch('dom','wdom',2732.7,2467.5,49,29.3/K,16/K,6.2,14.4,'wood')
ch('dom','wdom',2775.5,2474,138,21.4/K,15.2/K,4.8,11,'wood',sm=1)
ch('dom','belf',2724,2496,56,6/K,6/K,11,16.5,'wood')
bar('dom',2798.5,2455,44.5,28.5/K,12/K,6.4,11,'wood');bar('dom',2809,2446,-36,20.5/K,12.6/K,6.4,11,'wood')
# Franciscans: places and church outline from the 1778 plan, looks from photographs of 1913-1949 (church, pulled down in the 1970s) and the surviving house (OSM way 99725984, 40 x 13.1 m; the plan gives 39.5)
ch('fran','fchurch',2756.4,2617.7,-38.5,32.4/K,18/K,11.5,16);ch('fran','fhouse',2724.5,2637.5,229.1,40/K,13.1/K,7.8,14.6);B[-1]['y']+=.7   # stands on a slope
# Basilians: church (blown up in the 1960s) on the 1778 outline, look from photographs of 1905-1943 without the wooden dome of the 1850s; house by its surviving walls
ch('basm','zchurch',*BZ(0,0),-18,35/K,20/K,14,17.8);ch('basm','zhouse',*BZ(22.85,-35.55),-108,50.7/K,10.7/K,7.7,11.2);occ.append(bzh.buffer(3))
bar('basm',2163,2480,-20,36/K,8.5/K,5,9)
# Basilian nuns: cross-shaped church, outline from the 1778 plan (about 23 x 22 m, arms 10 m), altar to the east (plan up); its look is assumed
ch('basf','ncross',1581.7,2274.7,99,23/K,22/K,6.8,11.6,'wood')
nyard=[(1609.5,2259),(1598,2299),(1611,2302),(1605,2329.5),(1521,2309),(1496,2370.5)]   # inner edge of the dark L-shaped yard; the plan draws no houses in it, so these go with the inferred ones
for x,y,a,l,w in((1632,2318,107.8,26,9),(1562,2361,4.6,30,9.5),(1516,2340,112,12,7)):
    houses.append([x,y,math.radians(a),l,w,3.4,1]);occ.append(affinity.translate(affinity.rotate(box(-l/K/2,-w/K/2,l/K/2,w/K/2),a,origin=(0,0)),x,y).buffer(5))
# Missionaries (founded 12 Aug 1752 by Jan Turski): outlines from the 1778 plan (church body 24 x 22 m, chancel 10 x 10), altar plan left; looks assumed
ch('mis','mchurch',1727,1303.7,11.3,34.5/K,22/K,7.4,14,'wood')
ch('mis','mhouse',1667.3,1299.7,103.5,38.5/K,15/K,4.4,11,'wood');ch('mis','mhouse',1715.7,1248.5,12,32.5/K,14.4/K,4,10,'wood',sm=1)
ch('ili','cross',3149,2411,0,28,28,7,11,'wood')
# synagogue (plan letter M): size and shape from two photos of 1901-18, scale from the plan; the plan draws it about 3.5 m longer
ch('syn','syn',2482,2260,-32,26,20,7.4,19.25,'wood');B[-1].update(L=15.9,W=15.1)
# Long grey house on the open place of Zaorshitsa; the plan sets what looks like a second letter of the chancellery beside it. Use is a guess, shape as a plain house
bar('old',2583,2266,-48.1,42.6/K,15.1/K,3.8,9.5,'wood')
bar('mill',2637,2136,-45,8.5,8,4.5,7.5,'wood')
# ---- streets: cheapest way over the plan's empty ground between hand-picked nodes; buildings are closed, plots dear
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
def foot():
    o=[affinity.translate(affinity.rotate(box(-r[3]/K/2,-r[4]/K/2,r[3]/K/2,r[4]/K/2),r[2],origin=(0,0),use_radians=True),r[0],r[1]) for r in houses]
    return o+[affinity.translate(affinity.rotate(box(-b['L']/K/2,-b['W']/K/2,b['L']/K/2,b['W']/K/2),b['a'],origin=(0,0),use_radians=True),b['x']/K+CX,b['z']/K+CY) for b in B]
G4=2;solid=unary_union(foot());_sh=lambda g:ras(g)[::G4,::G4]>0
_plots=unary_union([poly(p) for p in plots+gardens+list(mon.values())])
_sd=sd(solid)[::G4,::G4];_pd=sd(_plots)[::G4,::G4];_wd=sd(water)[::G4,::G4]
cost=1+4*np.exp(-np.maximum(-_sd,0)/7)+2*np.exp(-np.maximum(-_pd,0)/6);cost[_pd>0]=9;cost[_wd>-10]=40;cost[_sd>-5]=900;cost[_sd>-1]=1e5
def way(a,b):
    t=S*G4;h_,w_=cost.shape;ix=lambda p:(int(np.clip((p[1]-Y0)/t,0,h_-1)),int(np.clip((p[0]-X0)/t,0,w_-1)));A,Q=ix(a),ix(b)
    r0,r1=max(min(A[0],Q[0])-30,0),min(max(A[0],Q[0])+31,h_);c0,c1=max(min(A[1],Q[1])-30,0),min(max(A[1],Q[1])+31,w_);C=cost[r0:r1,c0:c1];n,m=C.shape;id_=np.arange(n*m).reshape(n,m);I,J,V=[],[],[]
    for dy,dx,l in((0,1,1),(1,0,1),(1,1,1.414),(1,-1,1.414)):
        y=slice(0,n-dy);y2=slice(dy,n);x,x2=(slice(0,m-dx),slice(dx,m)) if dx>=0 else (slice(1,m),slice(0,m-1))
        I.append(id_[y,x].ravel());J.append(id_[y2,x2].ravel());V.append((l*(C[y,x]+C[y2,x2])/2).ravel())
    g=coo_matrix((np.concatenate(V),(np.concatenate(I),np.concatenate(J))),shape=(n*m,n*m)).tocsr();k,e=id_[A[0]-r0,A[1]-c0],id_[Q[0]-r0,Q[1]-c0];_,pr=dijkstra(g,directed=False,indices=k,return_predecessors=True);o=[e]
    while o[-1]!=k:o.append(pr[o[-1]])
    return [(X0+(c0+q%m+.5)*t,Y0+(r0+q//m+.5)*t) for q in o[::-1]]
streets=[
 # to Dubrovno: the winding road of the plan. The straight double line beside it is left out: it starts at the projected (red) bridge and runs through a house. Ferry landing - road: assumed
 ([(2706,1303),(2790,1333),(2850,1289),(2945,1221),(3008,1200),(3061,1131),(3080,1053),(3145,963),(3187,926),(3262,880)],5,1),
 # from Mezhevo, as drawn, up to (1593,1486) where the surveyor stopped; the gap to the lane north of the Trinitarians, which points straight at it, is filled in
 ([(1080,1370),(1140,1395),(1190,1415),(1230,1452),(1325,1492),(1400,1474),(1460,1488),(1530,1482),(1593,1486),(1760,1527),(1950,1574),(2127,1617),(2221,1645),(2315,1669),(2409,1693)],4,1),
 ([(2690,1400),(2572,1502),(2464,1608),(2411,1697),(2400,1790),(2506,1908),(2648,1952)],8),([(2572,1502),(2664,1624),(2717,1739),(2801,1860),(2751,1977)],6),([(2751,1977),(2700,1961),(2648,1952)],4),([(2411,1697),(2580,1797),(2717,1742),(2885,1718)],7),
 ([(2587,2154),(2594,2234),(2543,2274),(2579,2304),(2607,2338),(2676,2441),(2735,2537),(2824,2641),(2913,2774),(2965,2871),(3032,2967),(3073,2981)],8),([(3073,2981),(3338.5,3345)],6,1),([(2735,2537),(2565,2611),(2440,2725),(2310,2800),(2200,2880),(2100,2935),(1990,2930),(1945,2980),(1930,3100),(1910,3340)],5),
 # Zaorshitsa: lanes left white between the plots of the plan
 ([(2538,2277),(2540,2294),(2514,2317),(2512,2322),(2468,2351),(2440,2348),(2408,2342),(2372,2335),(2338,2351),(2250,2372),(2207,2357)],4,1),([(2676,2441),(2612,2469),(2568,2489),(2500,2479),(2340,2480),(2243,2480)],4,1),([(2512,2322),(2527,2373),(2567,2482)],4,1),([(2568,2489),(2558,2512),(2554,2573),(2560,2612)],3.5,1),([(2538,2277),(2494,2222),(2411,2304),(2374,2334)],3.5,1),([(2207,2357),(2222,2400),(2243,2480)],3.5,1),
 # up the left bank of the Orshitsa past the male Basilians: red dashes of the plan of 1778 (continued in pencil), an existing road on the plan of 1783, a street on the map of 1937
 ([(2243,2480),(2000,2564),(1900,2605),(1840,2625),(1590,2712),(1350,2800),(1270,2826),(1190,2857),(1082,2893)],4,1),
 # to the Basilian nuns: drawn on the plan of 1783 only, from the western end of the town to the corner of their yard; carried over to the plan of 1778 by eye
 ([(2356,1862),(2328,1877),(2302,1871),(2276,1857),(2180,1888),(2076,1921),(2050,1936),(2010,1957),(1985,2010),(1935,2085),(1860,2165),(1760,2230),(1690,2278),(1645,2300)],4,1),
 # to the Bernardines' gate (its side as on the survey of 1838)
 ([(2342,2022),(2318,2040),(2289,2051)],3.5,1),
 # beyond the Dnieper: the dashed streets of the plan
 ([(3334,1100),(3334,1172),(3360,1390),(3377,1621),(3374,1809),(3376,1998),(3380,2192),(3385,2392),(3390,2425),(3424,2500),(3425.5,2558),(3428.8,2640),(3434,2659),(3459,2698),(3524,2792)],4,1),([(3194,2229),(3380,2201),(3606,2203)],4,1),([(3376,1945),(3585,1945),(3612,1840),(3624,1739),(3588,1468),(3553,1362),(3566,1279),(3519,1174),(3498,1079),(3508,942),(3527,880)],5,1),([(3590,1932),(3706,1851),(3871,1786),(3955,1682)],5,1),
 ([(3188,2356),(3382,2395),(3694,2445)],4),([(3129,2486),(3365,2501),(3416,2505)],4,1),([(3300,2721),(3438,2664)],4),([(3406,2874),(3524,2792),(3906,2709)],4,1)]
# ferry, dam, castle bridge; then the ends the plan itself shows: yards, the church of Elijah, ways down to the river
_cl=[]   # centre lines
KNOWN=[(2690,1400),(2706,1303),(2648,1952),(2587,2154),(2751,1977),(2885,1718),(3334,1100),(3194,2229),(3606,2203),(3188,2356),(3694,2445),(3129,2486),(3300,2721),(3406,2874),(3906,2709),(1645,2300),(2289,2051)]
_r=[]
for nodes,wd,*straight in streets:
    l=[nodes[0]]
    for a,b in zip(nodes,nodes[1:]):l+=[b] if straight and LineString([l[-1],b]).distance(solid)>1.5 else way(l[-1],b)[1:]
    ln=LineString(l).simplify(3.5);c=list(ln.coords)
    for _ in range(2):c=[c[0]]+[p for a,b in zip(c,c[1:]) for p in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]+[c[-1]]
    sm=LineString(c);sm=ln if sm.intersects(solid) else sm;print('street',nodes[0],'crosses a building' if sm.intersects(solid) else 'clear','gap m',round(sm.distance(solid)*K,1));_r.append(sm.buffer(wd));_cl.append(sm)
for (nodes,wd,*_),me in zip(streets,_r):   # every end must meet another street, the ferry or the edge of the model
    for e in(nodes[0],nodes[-1]):
        d=min(Point(e).distance(o) for o in _r if o is not me);m=min(e[0]-X0,X1-e[0],e[1]-Y0,Y1-e[1]);f=min(math.dist(e,q) for q in KNOWN)
        if min(d,m,f)>10:print('LOOSE END',e,'m to next street',round(d*K))
rd=unary_union(_r).difference(solid.buffer(1.5));occ.append(rd.buffer(2))
# ---- shops on the old market of Zaorshitsa: assumed. 36 shops in the whole town in 1802 (Severgin); two rows as in Kopys in 1759 ('in two rows'); on open ground along the plots
shops=[]
for (ax,ay),(bx,by),t0,n_ in(((2531,2280),(2482,2322),9,9),((2492.6,2332),(2521.6,2373.3),10,4)):
    L_=math.hypot(bx-ax,by-ay);u_=((bx-ax)/L_,(by-ay)/L_);v_=(-u_[1],u_[0]);v_=v_ if (2523-ax)*v_[0]+(2319-ay)*v_[1]>0 else (-v_[0],-v_[1])   # v_ faces the square
    for i in range(n_):
        t=t0+(i+.5)*4/K;shops.append((ax+u_[0]*t+v_[0]*4.6,ay+u_[1]*t+v_[1]*4.6,math.atan2(v_[1],v_[0])))
_sp=[affinity.translate(affinity.rotate(box(-2.1/K,-2/K,3.2/K,2/K),a,origin=(0,0),use_radians=True),x,y) for x,y,a in shops]
for q in _sp:
    if q.intersects(rd) or q.intersects(solid) or q.intersects(water) or any(q.intersection(poly(p)).area>1 for p in plots):print('SHOP in the way',q.centroid,'road',round(q.intersection(rd).area,1),'house',round(q.intersection(solid).area,1),'plot',[round(q.intersection(poly(p)).area,1) for p in plots if q.intersects(poly(p))])
    occ.append(q.buffer(2))
# ---- inferred ordinary houses on plot edges
occu=unary_union(occ);wat=water.buffer(8);added=0
def fill(p,src,sp,prob,seed):
    global occu,added
    rng=np.random.default_rng([1778,seed])   # own numbers for every plot: a change in one place does not reshuffle the others
    q=poly(p)
    if q.area<250:return
    if not q.exterior.is_ccw:q=Polygon(list(q.exterior.coords)[::-1])
    c=list(q.exterior.coords)
    for (ax,ay),(bx,by) in zip(c,c[1:]):
        L=math.hypot(bx-ax,by-ay)
        if L<16:continue
        ux,uy=(bx-ax)/L,(by-ay)/L;t=9+rng.uniform(0,5)
        while t<L-7:
            l,w=rng.uniform(8,13),rng.uniform(6,8);off=w/K/2+2.5+rng.uniform(0,2);g=rng.random()<.45
            if g:off=l/K/2+2.5
            x,y=ax+ux*t-uy*off,ay+uy*t+ux*off
            a=math.atan2(uy,ux)+(math.pi/2 if g else 0)+rng.normal()*.04
            r=affinity.translate(affinity.rotate(box(-l/K/2,-w/K/2,l/K/2,w/K/2),a,origin=(0,0),use_radians=True),x,y)
            if rng.random()<prob and q.buffer(1).contains(r) and not occu.intersects(r) and not wat.intersects(r) and np.ptp([z(*c_) for c_ in r.exterior.coords])<2.5:
                houses.append([x,y,a,l,w,rng.uniform(2.6,3.4),1]);occu=occu.union(r.buffer(3));added+=1
            t+=sp*rng.uniform(.8,1.25)
for i,p in enumerate(plots):fill(p,1,25,.55,i)
# ---- level ground under every building: the 30 m heights know nothing of yards cut into the slope
_dy={id(b):b['y']-min(z(*c) for c in q.exterior.coords) for b,q in zip(B,foot()[len(houses):])}   # hand-made corrections of single floors
F=foot();M_=np.zeros((H,W),np.int32);T_=[0.]
for q in F:
    v=[z(*q.interpolate(t,normalized=True).coords[0]) if 0 else z(*q.exterior.interpolate(t,normalized=True).coords[0]) for t in np.linspace(0,1,17)]+[z(*q.centroid.coords[0])];d=max(v)-min(v);T_.append(float(np.mean(v)) if d<2.5 else float(np.quantile(v,.35)))
    cv2.fillPoly(M_,[np.int32(np.round((np.array(q.exterior.coords)-[X0,Y0])/S))],len(T_)-1)
for i,b in enumerate(B):
    if b['n']=='basm' and b['style'][0]=='z':T_[len(houses)+1+i]=10.8   # church and house share one level on the photographs
T_=np.array(T_);dist,lab=cv2.distanceTransformWithLabels((M_==0).astype(np.uint8),cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
_id=np.zeros(lab.max()+1,np.int32);_id[lab[M_>0]]=M_[M_>0];near=_id[lab];tg=np.maximum(T_[near],WL+1.2);dist=dist*S
flat=cv2.GaussianBlur(tg.astype(np.float32),(0,0),2.5);flat=np.where(dist<5,tg,flat);w=1-step(dist,7,7+np.clip(8+3*np.abs(tg-Hm),8,34));w=w*np.maximum(1-step(dw,-13,-3),1-step(dist,2,8))
Hm=Hm+(flat-Hm)*w
for b,t in zip(B,np.maximum(T_[len(houses)+1:],0)):b['y']=float(t)+(_dy[id(b)] if _dy[id(b)]>.3 and b['style']!='fhouse' else 0)
# ---- trees
trees=[];pp=[poly(p) for p in plots+gardens+list(mon.values())];allp=unary_union(pp)
bad=unary_union([occu,wat,rd.buffer(3)])
from shapely.prepared import prep
pb=prep(bad);pg=prep(unary_union([poly(p) for p in gardens]+[poly(mon[k]) for k in('jes','fran','basg','nun','mis','bern')]));pp_=prep(allp);cz=prep(castle.buffer(15))
n=0
for _ in range(9000):
    x,y=rng.uniform(X0+15,X1-15),rng.uniform(Y0+15,Y1-15);pt=Point(x,y)
    pr=.42 if pg.contains(pt) else .22 if pp_.contains(pt) else 0 if cz.contains(pt) else .035
    if rng.random()<pr and not pb.contains(pt):trees.append([x,y,rng.uniform(3.2,5.5) if pr>.1 else rng.uniform(5,9)])
for _ in range(500):   # wood drawn in the lower left corner of the plan is outside the model; riverside willows
    x,y=rng.uniform(X0,X1),rng.uniform(Y0,Y1);pt=Point(x,y)
    if 9<-dw[int((y-Y0)/S)%H,int((x-X0)/S)%W]<26 and not pb.contains(pt) and not cz.contains(pt):trees.append([x,y,rng.uniform(3,6)])
# Jesuit garden: fruit trees in rows along the eastern fence, herb beds at the pharmacy, a few trees in the yard
_jy=poly(mon['jes']);trees=[t for t in trees if not _jy.buffer(3).contains(Point(t[0],t[1]))]
_rj=np.random.default_rng(1590);_jg=poly(jgard);_jb=unary_union([q.buffer(5) for q in foot()]);_ja=math.atan2(1862-1781,2788-2729);_ju=np.array([math.cos(_ja),math.sin(_ja)]);_jv=np.array([-_ju[1],_ju[0]])
jbeds=[]
for i in range(4):
    for j in range(2):c=np.array((2716,1792))+_ju*(i*5.2)+_jv*(j*7.5+3);jbeds.append([*c,_ja,i*2+j])
_jh=unary_union([Point(*b[:2]).buffer(6) for b in jbeds]);_n=len(trees)
for i in range(-12,24):
    for j in range(0,16):
        if i%6==3 or j==5:continue   # walks
        c=np.array((2729,1781))+_ju*(i*6.6+4)+_jv*(j*6.6+5)+_rj.normal(size=2)*.35;pt=Point(*c)
        if _jg.buffer(-3).contains(pt) and not _jb.contains(pt) and not _jh.contains(pt):trees.append([*c,_rj.uniform(2.9,3.7)])
print('garden trees',len(trees)-_n)
# the post road to Mogilev and Tolochin: W. Coxe (1778) saw 'a double row of trees planted on each side, and ditches'; the plan of 1783 draws the trees from the far side of the ravine on.
# The road itself is a straight double line, ~9 m wide, on the plan of 1778. Spacing, species and size (young, planted after 1772) are assumed
AL=[(3234,3203),(3335,3341)];_al=math.dist(*AL);_au=((AL[1][0]-AL[0][0])/_al,(AL[1][1]-AL[0][1])/_al);ap=lambda t,o:(AL[0][0]+(_au[0]*t-_au[1]*o)/K,AL[0][1]+(_au[1]*t+_au[0]*o)/K)
_as=LineString(AL).buffer(19/K);trees=[t for t in trees if not _as.contains(Point(t[0],t[1]))];_n=len(trees)
for o_ in(-14.5,-9.5,9.5,14.5):
    for i_ in range(40):
        t_=i_*6.5+(3.25 if abs(o_)>12 else 0);p_=ap(t_,o_)
        if p_[1]<Y1-7:trees.append([*p_,2.7+.35*math.sin(i_*2.3+o_)])
print('alley trees',len(trees)-_n)
# the post road to Dubrovno: the plan of 1783 draws trees on both sides from the edge of the suburb on; Coxe (1778) drove on along it. Planted along the winding road of the plan of 1778
_dl=_cl[0];_d0=_dl.project(Point(3076,1070))
def dp(t,o):   # t metres from the start of the planting, o metres to the side
    s_=_d0+t/K;a_,b_=[_dl.interpolate(v) for v in(max(s_-6,0),min(s_+6,_dl.length))];c_=_dl.interpolate(s_);l_=math.hypot(b_.x-a_.x,b_.y-a_.y);return c_.x-(b_.y-a_.y)/l_*o/K,c_.y+(b_.x-a_.x)/l_*o/K
_dn=(_dl.length-_d0)*K;_ds=LineString([dp(t,0) for t in np.arange(0,_dn-3,4)]).buffer(18/K);trees=[t for t in trees if not _ds.contains(Point(t[0],t[1]))];_n=len(trees)
for o_ in(-13.6,-8.6,8.6,13.6):
    for i_ in range(60):
        t_=i_*6.5+(3.25 if abs(o_)>12 else 0)
        if t_>_dn-2:break
        p_=dp(t_,o_)
        if p_[1]>Y0+8 and not solid.buffer(6).contains(Point(p_)):trees.append([*p_,2.7+.35*math.sin(i_*2.3+o_)])
print('Dubrovno trees',len(trees)-_n,'length m',round(_dn))
trees+=[[x,y,s] for x,y,s in[(2602,1880,5),(2623,1893,5.5),(2650,1925,5),(2727,1922,5.2),(2745,1914,4.8),(2590,1845,4.6)] if not _jb.contains(Point(x,y))]
# ---- three toll bars («Шлагбаумов на заставах три: у ворот витебских, у ворот могилевских, над рекой Днепром близ перевоза», Rusiecki p. 122, undated).
# Set where the model's roads come nearest to the three gates (No. 9) projected on the plan of 1778; look assumed
bars_=[];_bx=[]
for t_,g_,out_,wd_ in(('Застава у Витебских ворот',(1803,1540),(1700,1510),4),('Застава у Могилёвских ворот',(3082,2992),(3140,3070),6),('Застава у перевоза',(2655,1431),(2690,1400),8)):
    l_=min(_cl,key=lambda l:l.distance(Point(g_))+l.distance(Point(out_)));q_=l_.project(Point(g_));c_=l_.interpolate(q_);a_,b_=l_.interpolate(max(q_-5,0)),l_.interpolate(min(q_+5,l_.length));t0=math.atan2(b_.y-a_.y,b_.x-a_.x)
    if math.cos(t0)*(out_[0]-c_.x)+math.sin(t0)*(out_[1]-c_.y)<0:t0+=math.pi
    f_=affinity.translate(affinity.rotate(box(-6/K,-(wd_*K+3.6)/K,4/K,(wd_*K+3.6)/K),t0,origin=(0,0),use_radians=True),c_.x,c_.y);bars_.append([t_,c_.x,c_.y,t0,wd_*K]);_bx.append(f_)
    print('toll bar',t_,round(c_.x),round(c_.y),'deg',round(math.degrees(t0)),'from the mark px',round(c_.distance(Point(g_)),1),'house' if f_.intersects(solid) else 'clear','WATER' if f_.intersects(water) else 'dry')
trees=[t for t in trees if not any(f_.buffer(2/K).contains(Point(t[0],t[1])) for f_ in _bx)]
# ---- painted ground texture (1 texel = 1 px /1.4)
T=1/1.4;TW,TH=int((X1-X0)*T),int((Y1-Y0)*T)
def tr(g):
    m=np.zeros((TH,TW),np.uint8)
    for q in getattr(g,'geoms',[g]):
        if q.geom_type=='Polygon' and not q.is_empty:
            cv2.fillPoly(m,[np.int32((np.array(q.exterior.coords)-[X0,Y0])*T)],255)
            for i in q.interiors:cv2.fillPoly(m,[np.int32((np.array(i.coords)-[X0,Y0])*T)],0)
    return m
tex=np.zeros((TH,TW,3),np.float32);tex[:]=(118,139,84)
def nz(n):return cv2.resize(rng.normal(size=(n*TH//TW+2,n)).astype(np.float32),(TW,TH),interpolation=cv2.INTER_CUBIC)[...,None]
tex+=nz(30)*np.array([9,6,4])+nz(160)*np.array([4,4,3])
def paint(m,c,a=1.,b=5):
    global tex
    m=cv2.GaussianBlur(m,(b,b),0).astype(np.float32)[...,None]/255*a;tex=tex*(1-m)+np.array(c,np.float32)*m
hh=cv2.resize(Hm.astype(np.float32),(TW,TH));gy,gx=np.gradient(hh);hh=hh-cv2.resize(WL.astype(np.float32),(TW,TH));sl=np.clip((np.hypot(gx,gy)-.12)*3.2,0,1)
paint((np.clip((3.2-hh)/2,0,1)*255).astype(np.uint8),(112,143,102),.7)
paint((sl*255).astype(np.uint8),(152,134,96),.6);paint((np.clip((np.hypot(gx,gy)-.05)*7,0,1)*tr(unary_union([gul,gul2]).buffer(4))).astype(np.uint8),(146,134,88),.6)
urban=unary_union([poly(p).buffer(9) for p in plots[:26]]+[poly(p) .buffer(5) for p in (mon['jes'],mon['dom'],mon['fran'],mon['nik'])]).buffer(12).buffer(-12).difference(water.buffer(12))
paint(tr(urban),(170,150,116),.9,9);paint(tr(rd.difference(water)),(176,156,120),.95,7)
for i,p in enumerate(plots):paint(tr(poly(p)),[(134,137,86),(142,132,88),(126,136,80)][i%3],.9)
for i,p in enumerate(gardens):
    m=tr(poly(p));paint(m,(124,140,76),.7);yy,xx=np.mgrid[:TH,:TW];a=i*1.1+.4;st=((np.sin((xx*math.cos(a)+yy*math.sin(a))*.75)>0)*m).astype(np.uint8);paint(st,(140,128,80),.35,3)
for k,p in mon.items():paint(tr(poly(p)),(130,148,88),.9)
paint(tr(poly([(2574,1822),(2690,1772),(2703,1781),(2676,1812),(2655,1818),(2600,1846),(2612,1866),(2640,1905),(2690,1912),(2700,1935),(2683,1938),(2630,1912),(2585,1899),(2572,1880),(2588,1850)])),(166,148,112),.75,9)   # trodden service yard
paint(tr(poly(jgard)),(118,140,72),.8);paint(tr(LineString([(2700,1935),(2716,1922),(2745,1910)]).buffer(4)),(172,154,120),.85)
for a_,b_ in[((2729,1781),(2788,1862))]:
    for j_ in(5,):o_=_jv*(j_*6.6+5);paint(tr(LineString([np.array(a_)+o_,np.array(b_)+o_]).buffer(1.6).intersection(poly(jgard))),(176,158,120),.9,3)
for i_ in(-3,3,9):o_=np.array((2729,1781))+_ju*(i_*6.6+4);paint(tr(LineString([o_,o_+_jv*110]).buffer(1.6).intersection(poly(jgard))),(176,158,120),.9,3)
paint(tr(rd.difference(water)),(176,156,120),.9,5);paint(tr(water.buffer(11)),(196,180,138),.75,11);paint(tr(water.buffer(1)),(88,98,80),1,5)
cv2.imwrite('src/ground.jpg',cv2.cvtColor(np.clip(tex,0,255).astype(np.uint8),cv2.COLOR_RGB2BGR),[1,86])
# ---- post station of the plan of 1798 (letter K), layer. Corners of its block carried over to the block projected on the plan of 1778 (homography); the chancellery then falls within 3 m, the stone house within 30 m
PC,PA_,PL,PW=(2518,1568.8),math.radians(29.2),38.6,61.2
PQ=lambda u,v:(PC[0]+(u*math.cos(PA_)-v*math.sin(PA_))/K,PC[1]+(u*math.sin(PA_)+v*math.cos(PA_))/K)
prect=poly([PQ(-PL/2,-PW/2),PQ(PL/2,-PW/2),PQ(PL/2,PW/2),PQ(-PL/2,PW/2)])
pst_=unary_union([LineString(q_).buffer(6.5) for q_ in([(2572,1502),(2562,1530),(2508,1503),(2436,1655),(2411,1697)],[(2562,1530),(2656,1578)])])   # new streets west and north of the block, between the red lines of the project
_keep=tex.copy();_oldr=LineString([(2562,1512),(2512,1562),(2464,1608),(2437,1650)]).buffer(15).difference(pst_)
paint(tr(_oldr),(142,136,90),.95,9);paint(tr(pst_),(176,156,120),.95,7);paint(tr(prect.buffer(1)),(168,150,116),.9,5)
cv2.imwrite('src/ground98.jpg',cv2.cvtColor(np.clip(tex,0,255).astype(np.uint8),cv2.COLOR_RGB2BGR),[1,86]);tex=_keep
im=cv2.imread(os.path.expanduser('~/Downloads/orsha-plan-1778.jpg'))[Y0:Y1,X0:X1];cv2.imwrite('src/plan.jpg',cv2.resize(im,(TW,TH),interpolation=cv2.INTER_AREA),[1,80])
# ---- export
st=5;xs=np.linspace(X0,X1-S,int((X1-X0)/st)+1);ys=np.linspace(Y0,Y1-S,int((Y1-Y0)/st)+1)
G=cv2.remap(cv2.GaussianBlur(Hm.astype(np.float32),(3,3),0),*[a.astype(np.float32) for a in np.meshgrid((xs-X0)/S,(ys-Y0)/S)],cv2.INTER_LINEAR)
ij=np.clip(((ys-Y0)/S).round().astype(int),0,H-1)[:,None],np.clip(((xs-X0)/S).round().astype(int),0,W-1)[None]
_x,_y=np.meshgrid(xs,ys);_s=((_x-2650)*(2148-1968)-(_y-1968)*(2592-2650))/math.hypot(58,180)   # px east of the dam axis
PG=np.where(up[ij]&(dw[ij]>-14)&(_s<3),pond[ij],-99.)
M=lambda p:[[round((x-CX)*K,2),round((y-CY)*K,2)] for x,y in p]
names=dict(jes='Иезуитский костёл и коллегиум',trin='Тринитарский монастырь',chanc='Новая канцелярия (строится)',kazna='Каменный дом при канцелярии (казна?)',bern='Бернардинский монастырь',res='Церковь Рождества Богородицы',nik='Православная церковь (Никольская?)',dom='Доминиканский монастырь',fran='Францисканский монастырь',basm='Базилианский мужской монастырь',basf='Базилианский женский монастырь',mis='Миссионерский костёл',ili='Православная церковь (Ильинская)',syn='Синагога',mill='Плотина и мельница',old='Канцелярия на старом торгу (прежняя?)')
def gm(x,y):   # height of the exported ground mesh
    u,v=(x-xs[0])/(xs[1]-xs[0]),(y-ys[0])/(ys[1]-ys[0]);i,j=int(v),int(u);a,b=v-i,u-j;return (G[i,j]*(1-b)+G[i,j+1]*b)*(1-a)+(G[i+1,j]*(1-b)+G[i+1,j+1]*b)*a
_jc=poly(jcourt).difference(unary_union([q.buffer(.5) for q in foot()]));_q=np.array(jcourt);jstones=[]
for i,x in enumerate(np.arange(_q[:,0].min(),_q[:,0].max(),1.15/K)):
    for y in np.arange(_q[:,1].min()+(i%2)*.7,_q[:,1].max(),1.15/K):
        if _jc.contains(Point(x,y)):jstones.append([*M([(x,y)])[0],round(float(max(gm(x+a,y+b) for a in(-.7,0,.7) for b in(-.7,0,.7))),2)])
def hy(r):
    q=affinity.translate(affinity.rotate(box(-r[3]/K/2,-r[4]/K/2,r[3]/K/2,r[4]/K/2),r[2],origin=(0,0),use_radians=True),r[0],r[1]);v=[z(x,y) for x,y in q.exterior.coords];return min(v),min(max(v),min(v)+1.8)
hs=[]
for r in houses:
    a,b=hy(r);hs.append([round((r[0]-CX)*K,2),round((r[1]-CY)*K,2),round(r[2],3),round(r[3],1),round(r[4],1),round(r[5],1),r[6],round(a,2),round(b,2)])
# ---- upper Orshitsa as on the plan of 1783 (own layer): dammed pond, ditched square planted with trees, yard across the road, the nuns' buildings.
# Carried over by topology: the square is the upper plot of 1778, the pond the flat bowl by the brook. Uses are not named on the plan; heights and looks assumed
_u=lambda t,s,o,a,b:(o[0]+a[0]*t+b[0]*s,o[1]+a[1]*t+b[1]*s)
usq=[(1517,2533),(1637,2486),(1693,2633),(1563,2684)];_uh=[poly([(1515,2530),(1640,2478),(1702,2638),(1341,2780),(1298,2662),(1524,2582)]).buffer(28),poly(mon['nun'])]
for r,h in zip(houses,hs):h.append(int(r[6]==1 and any(p.contains(Point(r[0],r[1])) for p in _uh)))
def seg(p,st):
    o=[]
    for a,b in zip(p,p[1:]):
        n=max(1,round(math.dist(a,b)*K/st))
        for i in range(n):
            q=[(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in(i/n,(i+1)/n)];o.append([*M(q)[0],*M(q)[1],round(float(gm(*q[0])),2),round(float(gm(*q[1])),2)])
    return o
def ub(k,x,y,a,L,Wd,h):
    q=affinity.translate(affinity.rotate(box(-L/K/2,-Wd/K/2,L/K/2,Wd/K/2),a,origin=(0,0)),x,y);v=[float(gm(*c)) for c in q.exterior.coords]+[float(gm(x,y))];f=max(min(v)+.5*(max(v)-min(v)),max(v)-.9)
    print('1783',k,(round(x),round(y)),'slope m',round(max(v)-min(v),1),'on road',round(q.intersection(rd).area/q.area,2),'in water',q.intersects(water),'hits',[b['n'] for b,g_ in zip(B,foot()[len(houses):]) if g_.intersects(q)]);return dict(k=k,x=round((x-CX)*K,2),z=round((y-CY)*K,2),a=round(math.radians(a),4),L=L,W=Wd,h=h,y=round(f,2),lo=round(min(v),2))
_no=(1625,2381);_na,_nb=(-.998,-.06),(.305,-.952);_ra,_rb=(-.945,.328),(.328,.945);_ro=(1700,2674)
up83=dict(level=9.8,pond=M([(1083,2590),(1130,2553),(1170,2560),(1345,2556),(1392,2600),(1400,2660),(1360,2722),(1083,2722)]),dam=seg([(1084,2590),(1128,2556),(1175,2556),(1345,2550),(1392,2590)],5),race=seg([(1330,2549),(1352,2525),(1366,2497)],3),
 ditch=seg(usq[:1]+usq[1:]+usq[:1],4),trees=[[*M([p])[0],round(float(gm(*p)),2),round(1.9+.5*math.sin(i*2.4),2)] for i,p in enumerate([(a[0]+(b[0]-a[0])*(j+.5)/n,a[1]+(b[1]-a[1])*(j+.5)/n) for a,b in zip(usq,usq[1:]+usq[:1]) for n in[max(1,round(math.dist(a,b)*K/11))] for j in range(n)])],
 yard=seg([_u(-8,12,_ro,_ra,_rb),_u(-8,46,_ro,_ra,_rb),_u(158,46,_ro,_ra,_rb),_u(158,12,_ro,_ra,_rb)],6),
 b=[ub('mill',1352,2776,-19,20,11,3.6),ub('house',*_u(135,30,_ro,_ra,_rb),-19.1,22,10,3.4),ub('house',*_u(30,22,_ro,_ra,_rb),-19.1,30,9,3.4),
  ub('court',*_u(125,30,_no,_na,_nb),3.4,34,31,5.2),ub('house',*_u(44,24,_no,_na,_nb),3.4,28,11,3.4),ub('house',*_u(30,100,_no,_na,_nb),3.4,8,8,2.8),ub('house',*_u(198,24,_no,_na,_nb),3.4,16,12,3.2),ub('house',*_u(203,88,_no,_na,_nb),3.4,14,20,3.2),ub('house',*_u(240,48,_no,_na,_nb),3.4,22,10,3.2)],
 labels=[[t_,*M([p_])[0],h_] for t_,p_,h_ in[('Пруд с плотиной (1783)',(1230,2620),5),('Постройка у пруда (1783)',(1352,2776),12),('Участок со рвом и деревьями (1783)',(1600,2585),8),('Двор за дорогой (1783)',(1610,2735),13),('Монастырские постройки (1783)',(1500,2342),13)]])
def wall(p):
    o=[]
    for a,b in zip(p,p[1:]):
        n=max(1,int(math.dist(a,b)//8))
        for i in range(n):
            q=[(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t) for t in(i/n,(i+1)/n)];o.append([*M(q)[0],*M(q)[1],round(min(z(*q[0]),z(*q[1])),2),round(max(z(*q[0]),z(*q[1])),2)])
    return o
cl=lambda p:p+[p[0]]
_fc=affinity.translate(affinity.rotate(box(-16.2/K,-3.6/K,24/K,3.6/K),-38.5,origin=(0,0)),2756.4,2617.7).buffer(1.5).union(Point(1801,1318).buffer(4)).union(Point(1651.5,2298).buffer(4)).union(Point(2288,2049).buffer(4))   # no fence across the Franciscan church front
nofc=lambda w:[s for s in w if not LineString([(s[0]/K+CX,s[1]/K+CY),(s[2]/K+CX,s[3]/K+CY)]).intersects(_fc)]
nobz=lambda w:[s for s in w if not LineString([(s[0]/K+CX,s[1]/K+CY),(s[2]/K+CX,s[3]/K+CY)]).intersects(bzh.union(bzc))]
trw=nw((180,805),(565,910),(495,1105))
# Trinitarian wall, [x,z,X,Z,ground,ground,street front?]: thick line of the 1778 plan, open at the two gates (each gate carries 4.9 m of wall to either side), closed on the stone service building as on the survey of 1833
_ga=lambda d:tuple(gw.interpolate(d/K).coords[0])
tw33=[s_+[0] for s_ in seg(trw[:2],3.6)];_e=[0]+sum([[g_-4.9,g_+4.9] for g_ in sorted(tgs)],[])+[gw.length*K]
for a_,b_ in zip(_e[::2],_e[1::2]):print('trin wall',round(a_,1),round(b_,1));tw33+=[s_+[1] for s_ in seg([_ga(a_),_ga(b_)],3.6)] if b_-a_>.6 else []
tw33+=[s_+[0] for s_ in seg([trw[2],(2333,1841)],3.6)]
walls=dict(stone=wall(jwall)+nobz(wall(cl(mon['basy']))+wall(cl(mon['basg']))),fence=wall([trw[0],(2095,1727),(2090,1743)])+wall([(2087,1815),(2172,1833)])+nofc(sum([wall(cl(mon[k])) for k in('bern','fran','nun','mis','ili','dom')],[]))+wall(nyard[:2])+wall(nyard[2:]),ruin=wall([(2893,1994),(2893,2072),(2777,2128),(2692,2125)])+wall([(2808,2145),(2896,2142),(2896,2255)]))
# Castle wall round the whole hill, as in O. N. Levko's reconstruction (2004, fig. 34: old hillfort and the enclosed suburb, five towers, ditch inside), 4-5 m within the rim; clockwise from the gate.
# Order of the towers from the inventory: 2 to the left of the entrance, 3, 4 "up the Dnieper" with the passage to the water, 5
cv=[(2697,2125),(2681,2092),(2705,2057),(2763,2031),(2829,1990),(2895,1987),(2908,2012),(2908,2086),(2908,2228),(2895,2277),(2862,2283),(2794,2249),(2741,2196),(2702,2145)];cT=[0,2,5,7,9];nV=len(cv);tw=[cv[i] for i in cT]
# the 1560 inventory: 5 towers in order from the gate, 101 timber compartments along the wall, church, the royal court building by building, 28 houses. Layout and sizes are invented
tm_=[((x-CX)*K,(y-CY)*K) for x,y in cv];zm=lambda x,y:float(z(x/K+CX,y/K+CY));cP=Polygon(tm_);R2=np.random.default_rng(1560);GD=3.0
def trim(i):
    p,q,r=[np.array(tm_[(i+k)%nV]) for k in(-1,0,1)];u,v=(p-q)/np.hypot(*(p-q)),(r-q)/np.hypot(*(r-q));return max(6.2 if i==0 else 5.7 if i in cT else 0,(GD+1.3)/math.tan(math.acos(np.clip(u@v,-1,1))/2))
eds=[];
for i in range(nV):
    p,q=np.array(tm_[i]),np.array(tm_[(i+1)%nV]);L=np.hypot(*(q-p));eds.append((p,(q-p)/L,trim(i),L-trim((i+1)%nV)))
tot=sum(e[3]-e[2] for e in eds);nc=[int((e[3]-e[2])/tot*101) for e in eds]
for i in sorted(range(nV),key=lambda i:-((eds[i][3]-eds[i][2])/tot*101)%1)[:101-sum(nc)]:nc[i]+=1
cells=[]
for (p,u,t0,t1),n in zip(eds,nc):
    w=(t1-t0)/n
    for k in range(n):
        c=p+u*(t0+(k+.5)*w)+np.array([-u[1],u[0]])*(1.05+GD/2);cells.append([round(c[0],2),round(c[1],2),round(math.atan2(u[1],u[0]),4),round(w,3),round(zm(*c),2)])
rect_=lambda x,y,a,l,w:affinity.translate(affinity.rotate(box(-l/2,-w/2,l/2,w/2),a,origin=(0,0),use_radians=True),x,y)
q90=math.pi/2;_g,_f=[np.array(M([q])[0]) for q in((2895,2077),(2775,2129))];_u=(_f-_g)/np.hypot(*(_f-_g));sA=math.atan2(_u[1],_u[0])
al=lambda t,w:tuple(round(float(v),2) for v in _g+_u*t+np.array([-_u[1],_u[0]])*(1.05+GD+.7+w/2))   # t metres along the edge of the inner ditch, on the court's side
# name, x, z, angle, length, width, wall height
court=[('svet1',213.6,-23,q90,25,6.4,3.4),('svet2',213.6,-2.9,q90,12,6,3.2),('pek',212.4,11.2,q90,12.5,6,3),('kuh',*al(29,5.6),sA,11.5,5.6,2.8),('izba',*al(40.5,4.8),sA,5,4.8,2.6),
 ('svir',186.5,-31.5,-q90,6,5.6,6),('svir',186.5,-23,-q90,6,5.6,6),('klet',186.5,-14.4,-q90,5,4.6,2.8),('klet',186.5,-7.8,-q90,5,4.6,2.8),('klet',186.7,-1.6,-q90,4,3.8,2.5),('klet',186.7,3.6,-q90,3.4,3.4,2.4),('pivn',186.7,9.4,0.,4.6,4,1.2),('kon',*al(53,4.8),sA+math.pi,13,4.8,2.7)]
Dt=affinity.scale(affinity.translate(dip.buffer(5),-CX,-CY),K,K,origin=(0,0))   # inner ditch in metres
dA,dB=[tuple(M([q])[0]) for q in((2806,2121),(2817,2151))]   # footbridge over it, assumed
gard=(199.3,6.5,0.,12.5,8.5);chR=(140,8,-.05,15.5,7.4)
inn=cP.buffer(-(1.05+GD+.5)).difference(unary_union([Point(tm_[i]).buffer(6.4) for i in cT]));used=unary_union([rect_(*c[1:6]).buffer(1.2) for c in court]+[box(186,-36,212,14),rect_(*gard).buffer(.6),rect_(*chR).buffer(4),LineString([tm_[0],(118,24),(150,19),(196,17)]).buffer(2.5),LineString([(140,19),dA,dB,(176,120)]).buffer(2),Dt.buffer(3)])
for c in court:assert inn.contains(rect_(*c[1:6])),(c[0],c[1:3],rect_(*c[1:6]).difference(inn).area)
for i,c in enumerate(court):
    for d in [*court[:i],('gard',*gard)]:assert not rect_(*c[1:6]).buffer(.4).intersects(rect_(*d[1:6])),(c[0],d[0],c[1:3],d[1:3])
ch_=[];tries=0
while len(ch_)<28 and tries<60000:
    tries+=1;x,y=R2.uniform(66,232),R2.uniform(-46,174);e=min(eds,key=lambda e:abs(e[1][0]*(y-e[0][1])-e[1][1]*(x-e[0][0])));l,w=R2.uniform(5.5,8),R2.uniform(4.4,5.4);r=rect_(x,y,math.atan2(e[1][1],e[1][0])+q90*R2.integers(2),l,w)
    if inn.contains(r) and not used.intersects(r):used=used.union(r.buffer(2.2));ch_.append([round(x,2),round(y,2),round(math.atan2(e[1][1],e[1][0])+0,2),round(l,1),round(w,1),round(zm(x,y),2),r])
for c in ch_:
    o=max(((c[2]+d,rect_(c[0],c[1],c[2]+d,c[3],c[4]).symmetric_difference(c[6]).area) for d in(0,q90)),key=lambda t:-t[1]);c[2]=round(o[0],2);c.pop()
print('castle 1560: compartments',len(cells),'of',[round(f(c[3] for c in cells),2) for f in(min,max)],'m, houses',len(ch_),'tries',tries)
prof=[];pp0=[];tn=[]   # wall top follows the ground smoothly, round the whole circuit
for i in range(nV):
    p,q,r=[np.array(tm_[(i+k)%nV]) for k in(-1,0,1)];u,v=(q-p)/np.hypot(*(q-p)),(r-q)/np.hypot(*(r-q));tn.append(0 if i in cT else math.tan(math.acos(np.clip(u@v,-1,1))/2));n=max(2,int(np.hypot(*(r-q))//5));pp0+=[(q+(r-q)*k/n,i,k,n) for k in range(n)]
zz_=[zm(*a_[0]) for a_ in pp0];m_=len(pp0);Hs=[float(np.mean([zz_[(k+d)%m_] for d in range(-3,4)])) for k in range(m_)]
for k,(a_,i,c_,n) in enumerate(pp0):
    b_=pp0[(k+1)%m_][0];prof.append([*[round(float(v),2) for v in(*a_,*b_,Hs[k],Hs[(k+1)%m_])],round(tn[i],3) if c_==0 else 0,round(tn[(i+1)%nV],3) if c_==n-1 else 0])
print('castle wall m',round(cP.length),'ha',round(cP.area/1e4,2),'inside the rim px',[round(castle.exterior.distance(Point(q))*(1 if castle.contains(Point(q)) else -1),1) for q in cv])
def shore(p):   # way down to the Dnieper, eastwards
    r=8
    while zm(p[0]+r,p[1]+.12*r)>1.35 and r<150:r+=1
    return p[0]+r-1,p[1]+.12*(r-1)
pas=shore(tm_[cT[3]]);print('passage m',round(math.dist(pas,tm_[cT[3]])))
cas=dict(prof=prof,cells=cells,court=[[*c,round(zm(c[1],c[2]),2)] for c in court],garden=[*gard,round(zm(gard[0]-6.25,gard[1]),2),round(zm(gard[0]+6.25,gard[1]),2)],houses=ch_,church=[*chR[:3],round(zm(*chR[:2]),2)],towers=[[*M([t])[0],round(z(*t),2)] for t in tw],
 dbr=[*[round((p_+q_)/2,2) for p_,q_ in zip(dA,dB)],round(math.atan2(dB[1]-dA[1],dB[0]-dA[0]),4),round(math.dist(dA,dB),2),round(zm(*dA),2),round(zm(*dB),2)],
 gate=[*[round(v,2) for v in tm_[0]],round(math.pi,4),round(zm(*tm_[0]),2),[round(zm(tm_[0][0]-r,tm_[0][1]),2) for r in range(0,50,2)]],
 passage=[*[round(v,2) for v in pas],.12,round(zm(*pas),2)],
 labels=[['Воротная вежа, узвод на цепях',*tm_[0],24],['Вежа 2',*tm_[cT[1]],25],['Вежа 3: арсенал',*tm_[cT[2]],25],['Вежа 4, над Днепром',*tm_[cT[3]],25],['Вежа 5',*tm_[cT[4]],25],['Королевский двор',206,-10,14],['Церковь',140,8,17],['Тайник к Днепру',*pas,6],['Древнее городище',196,118,9],['Став и млын 1560 (место условное)',25.3,76.5,11]])
# Crown stores on the castle hill: Nos. 3 and 4 of the project of 1778 (corn; arsenal and salt), drawn on the plan of 1781 and named as standing in 1798 (No. 3)
mag=[]
for t_,q_ in(('Хлебный и соляной магазейн',[(2880,2193),(2895,2193),(2895,2225),(2880,2225)]),('Цейхгауз (проект)',[(2879,2049),(2894,2049),(2894,2079),(2879,2079)])):
    q_=[(x_-4,y_) for x_,y_ in q_];c_=np.mean(q_,0);h_=[z(*p_) for p_ in q_+[tuple(c_)]];mag.append([t_,*M([tuple(c_)])[0],(q_[2][1]-q_[1][1])*K,(q_[1][0]-q_[0][0])*K,round(min(h_),2),round(max(h_),2)]);print('store',t_,[round(v,1) for v in mag[-1][1:]])
_hid=unary_union([prect.buffer(3),pst_]);_nh=0
for r_ in hs:
    q_=affinity.translate(affinity.rotate(box(-r_[3]/K/2,-r_[4]/K/2,r_[3]/K/2,r_[4]/K/2),r_[2],origin=(0,0),use_radians=True),r_[0]/K+CX,r_[1]/K+CY)
    if q_.intersects(_hid):assert not r_[9];r_[9]=2;_nh+=1;print('gone by 1798',[round(v) for v in q_.centroid.coords[0]],'drawn' if not r_[6] else 'inferred')
_pg=[float(gm(*PQ(u,v))) for u in np.linspace(-PL/2,PL/2,9) for v in np.linspace(-PW/2,PW/2,13)]
post=dict(x=round((PC[0]-CX)*K,2),z=round((PC[1]-CY)*K,2),a=PA_,L=PL,W=PW,lo=round(min(_pg),2),hi=round(max(_pg),2),trees=[i for i,t in enumerate(trees) if _hid.buffer(2).contains(Point(t[0],t[1]))])
print('post',post);assert not prect.intersects(unary_union([affinity.translate(affinity.rotate(box(-b['L']/K/2,-b['W']/K/2,b['L']/K/2,b['W']/K/2),b['a'],origin=(0,0),use_radians=True),b['x']/K+CX,b['z']/K+CY) for b in B]))
def _bg(b,u,v):return round(float(gm(b[1]+(u*math.cos(b[3])-v*math.sin(b[3]))/K,b[2]+(u*math.sin(b[3])+v*math.cos(b[3]))/K)),2)
tolls=[[b[0],*M([(b[1],b[2])])[0],round(b[3],4),round(b[4],2),_bg(b,0,0),_bg(b,0,-b[4]-.7),_bg(b,0,b[4]+.7),[_bg(b,u,-b[4]-2.2) for u in(-3.4,-1.8)]] for b in bars_]
for t_ in tolls:print('toll ground',t_[5:])
from shapely.ops import nearest_points
# ---- rampart, ditch and gates (No. 9) projected on the plan of 1778 in red, layer. Lines read off the plan; heights, depth and the look of gates assumed
okN=[(2378,2063),(2250,2003),(2150,1956),(2050,1912),(1850,1824),(1700,1755),(1785,1575),(1870,1393),(1940,1248),(2012,1101),(2130,1166),(2300,1253),(2450,1329),(2600,1408),(2725,1470),(2880,1557),(2897,1640),(2910,1700),(2880,1772),(2840,1860),(2806,1922)]
okS=[(2256.5,2487.8),(2350,2532),(2495,2598),(2573,2638),(2650,2740),(2758,2888),(2900,2952),(3010,3005),(3062,2978),(3139,2930),(3078,2822),(3032,2712),(2950,2588),(2880,2470),(2833,2403),(2750,2335),(2655,2262)]
outN=[(2185,1997),(2050,1938),(1850,1850),(1677,1767),(1780,1550),(1862,1375),(2008,1076),(2300,1229),(2450,1302),(2720,1450),(2885,1538),(2925,1705),(2880,1810),(2822,1922)]
outS=[(2236,2488),(2350,2543),(2493,2611),(2566,2647),(2641,2746),(2751,2896),(2896,2963),(3010,3018),(3064,2990),(3152,2938)]
okG=[('Ворота № 9, северо-запад (проект 1778)',0,(1870,1393)),('Ворота № 9, к бернардинцам (проект 1778)',0,(2050,1912)),('Ворота № 9 у моста через Днепр (проект 1778)',0,(2725,1470)),('Ворота № 9 на Могилёв (проект 1778)',1,(3064,2977))]
GW,BB=3.4,3.2      # half gap for a gate, half base of the bank, m
okop=dict(bank=[],ditch=[],gates=[]);okgeo=[]
for li,(ln,ou,sg) in enumerate(((okN,outN,1),(okS,outS,-1))):
    L_=LineString(ln);O_=LineString(ou);cum=[L_.project(Point(p)) for p in ln]
    def nrm(a,b):d=math.dist(a,b);return sg*(b[1]-a[1])/d,-sg*(b[0]-a[0])/d
    nn=[nrm(a,b) for a,b in zip(ln,ln[1:])]
    def st_(s):   # point, unit offset vector (mitred at corners), distance to the outer line in m
        k=min(range(len(cum)),key=lambda i:abs(cum[i]-s))
        if abs(cum[k]-s)<1e-6:
            a,b=nn[max(k-1,0)],nn[min(k,len(nn)-1)];q=(a[0]+b[0],a[1]+b[1]);f=2/(q[0]**2+q[1]**2);n=(q[0]*f,q[1]*f)
        else:n=nn[max(i for i in range(len(nn)) if cum[i]<s)]
        p=L_.interpolate(s);r=LineString([(p.x,p.y),(p.x+n[0]*34,p.y+n[1]*34)]).intersection(O_);w=0
        if not r.is_empty:w=min(Point(g_).distance(p) for g_ in getattr(r,'geoms',[r]))/math.hypot(*n)*K
        return (p.x,p.y),n,w
    gs=[(t_,L_.project(Point(p_))) for t_,i_,p_ in okG if i_==li]
    def run(a,b):
        s=sorted({round(v,4) for v in [a,b,*[c for c in cum if a<c<b],*np.linspace(a,b,max(2,round((b-a)*K/4)+1))]});o=[s[0]]
        for v in s[1:]:
            if v-o[-1]>1 or any(abs(v-c)<1e-3 for c in cum) or v==s[-1]:
                if v-o[-1]<=1 and len(o)>1 and not any(abs(o[-1]-c)<1e-3 for c in cum):o.pop()
                o.append(v)
        return o
    at_=lambda p,n,o:(p[0]+n[0]*o/K,p[1]+n[1]*o/K)
    cut=[0]+[v for _,g_ in gs for v in(g_-GW/K,g_+GW/K)]+[L_.length];cut=sorted(cut)
    for a,b in zip(cut[::2],cut[1::2]):
        rows=[]
        ss=run(a,b);ss=[ss[0],ss[0]+1.2/K]+[v for v in ss[1:-1] if ss[0]+2/K<v<ss[-1]-2/K]+[ss[-1]-1.2/K,ss[-1]]
        for i,s in enumerate(ss):
            p,n,_=st_(s);h=0 if i in(0,len(ss)-1) else 1;q=[at_(p,n,o) for o in(-BB,-.8,.8,BB)];g=[float(gm(*c)) for c in q];top=max(g)+2.0 if h else 0
            rows.append([[*M([c])[0],round(y,2)] for c,y in zip(q,(g[0]-.12,top or g[1]+.35,top or g[2]+.35,g[3]-.12))])
        okop['bank'].append(rows)
    ss=[s for s in run(0,L_.length)];W_=[(s,*st_(s)) for s in ss];W_=[w for w in W_ if w[3]>5.5];rows=[]
    for i,(s,p,n,w) in enumerate(W_):
        d=0 if i in(0,len(W_)-1) else min(2.,(w-BB)*.36);o=(BB+.1,min(BB+.1+1.3*d,(BB+w)/2-.3),max(w-1.5*d,(BB+w)/2+.3),w);q=[at_(p,n,v) for v in o];g=[float(gm(*c)) for c in q]
        b_=[max(g[1]-d,.5),max(g[2]-d,.5)];rows.append([[*M([c])[0],round(y,2)] for c,y in zip(q,(g[0]-.06,*b_,g[3]-.06))])
    okop['ditch'].append(rows);print('ditch',li,'width m',round(min(w[3] for w in W_)-BB,1),round(max(w[3] for w in W_)-BB,1),'length',round((W_[-1][0]-W_[0][0])*K),'of',round(L_.length*K))
    okgeo+=[Polygon([at_(*st_(s)[:2],-BB) for s in ss]+[at_(*st_(s)[:2],BB) for s in ss][::-1]).buffer(0),L_.buffer(BB/K),Polygon([at_(w[1],w[2],BB) for w in W_]+[at_(w[1],w[2],w[3]) for w in W_][::-1]).buffer(0)]
    for t_,g_ in gs:
        p,n,w=st_(g_);okop['gates'].append([t_,*M([p])[0],round(math.atan2(n[1],n[0]),4),round(w,2),*[round(max(float(gm(*(p[0]+(n[0]*o-n[1]*v)/K,p[1]+(n[1]*o+n[0]*v)/K))) for v in(-3,0,3)),2) for o in(-4,0,BB,w+1.5)],round(min(float(gm(p[0]-n[1]*v/K,p[1]+n[0]*v/K)) for v in(-4.5,4.5)),2)]);print('gate',okop['gates'][-1][1:])
_oz=unary_union(okgeo);_oh=_oz.buffer(1.5/K);print('OKOP water',round(_oz.intersection(water).area*K*K),'m2 on roads',round(_oz.intersection(rd).area*K*K))
# roads led to the gates while the layer is on: inside along the streets of the project (between its red blocks), outside by the shortest free ground (assumed)
def _ge(i,o):   # point on the axis of gate i, o m outwards
    t,x,zz,a,*_=okop['gates'][i];return (x+math.cos(a)*o)/K+CX,(zz+math.sin(a)*o)/K+CY
def _gw(i):return okop['gates'][i][4]+1.6
_mz=min(_cl,key=lambda l:l.distance(Point(1804,1538)))
def _mp(x):
    q=_mz.intersection(LineString([(x,1400),(x,1600)]));return max((g_.coords[0] for g_ in getattr(q,'geoms',[q])),key=lambda c:c[1])
okR=[('Межево',[_mp(1690),_mp(1715),_mp(1740),_mp(1768),(1793,1500),(1803,1455),(1822,1400),_ge(0,_gw(0)+7),_ge(0,_gw(0)-2)]),
 ('улица от северо-западных ворот',[_ge(0,-2),_ge(0,-14),(1968,1442),(2046,1479),(2100,1508),(2135,1560),(2148,1619)]),
 ('к базилианкам',[(1985,1997),(2010,1968),_ge(1,_gw(1)+9),_ge(1,_gw(1)-2)]),
 ('от юго-западных ворот',[_ge(1,-2),_ge(1,-11),(2088,1903),(2118,1905),(2150,1896)]),
 ('к бернардинцам',[_ge(1,_gw(1)+7),(2062,1962),(2110,1990),(2150,2015),(2180,2040)]),
 ('к перевозу',[(2690,1392),(2705,1412),(2726,1430),_ge(2,_gw(2)+5),_ge(2,_gw(2)-2)]),
 ('улица от ворот у моста',[_ge(2,-2),_ge(2,-10),(2708,1503),(2692,1540),(2676,1573),nearest_points(Point(2672,1580),unary_union(_cl))[1].coords[0]]),
 ('Смоляны',[(2478,2700),(2540,2688),(2590,2712),(2650,2790),(2738,2908),(2800,2945),(2890,2985),(3000,3038),(3050,3040),(3095,3028)])]
def _ch(c):
    for _ in range(2):c=[c[0]]+[p for a,b in zip(c,c[1:]) for p in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]+[c[-1]]
    return LineString(c)
okR=[(n_,_ch(c_)) for n_,c_ in okR];_nr=unary_union([l_.buffer(5.5) for _,l_ in okR]).difference(water)
okX=[[_mp(1770),(1804,1538),(1900,1560),(2000,1583),(2085,1601),(2128,1610)],[(2010,1968),(2036,1941),(2077,1924),(2112,1910)],[(2289,2051),(2322,2037),(2345,2022)],[(2690,1395),(2648,1432),(2610,1470)],[(2478,2706),(2510,2672),(2535,2645),(2552,2627),(2566,2615)]]   # old stretches that would run into the bank
_gone=unary_union([LineString(c_).buffer(17) for c_ in okX]).intersection(rd.buffer(6)).union(LineString([(2082,1944),(2135,1968)]).buffer(11)).difference(_nr)
for n_,l_ in okR:
    v_=[float(gm(*l_.interpolate(d_).coords[0])) for d_ in np.arange(0,l_.length,8/K)]
    print('OKROAD',n_,'m',round(l_.length*K),'grade max %',round(max(abs(b-a) for a,b in zip(v_,v_[1:]))/8*100),'in ditch m2',round(l_.buffer(4).intersection(_oz).area*K*K),'water',round(l_.buffer(4).intersection(water).area*K*K),'ends at old road m',[(round(e_[0]),round(e_[1]),round(Point(e_).distance(rd)*K)) for e_ in(l_.coords[0],l_.coords[-1])])
_hz=unary_union([_oh,unary_union([l_.buffer(6) for _,l_ in okR])])
_base=tex.copy();_u8=np.clip(tex,0,255).astype(np.uint8);_u8=cv2.inpaint(_u8,(tr(_gone)>0).astype(np.uint8)*255,7,cv2.INPAINT_TELEA);tex=_u8.astype(np.float32)
_t=tr(_gone)>0;tex[_t]+=cv2.GaussianBlur(np.random.default_rng(9).normal(size=tex.shape[:2]).astype(np.float32),(9,9),0)[_t][:,None]*9
paint(tr(_nr),(176,156,120),.95,7)
_d=np.abs(tex-np.clip(_base,0,255)).max(2);_al=cv2.GaussianBlur(cv2.dilate((_d>2.5).astype(np.uint8)*255,np.ones((5,5),np.uint8)),(5,5),0)
cv2.imwrite('src/okroads.webp',np.dstack([np.clip(tex,0,255).astype(np.uint8)[...,::-1],_al]),[cv2.IMWRITE_WEBP_QUALITY,88]);tex=_base
for b in B:
    q_=affinity.translate(affinity.rotate(box(-b['L']/K/2,-b['W']/K/2,b['L']/K/2,b['W']/K/2),b['a'],origin=(0,0),use_radians=True),b['x']/K+CX,b['z']/K+CY) if 'L' in b else poly([(x/K+CX,y/K+CY) for x,y in b['p']])
    if q_.intersects(_hz):print('OKOP HITS',b['n'])
for r_ in hs:
    q_=affinity.translate(affinity.rotate(box(-r_[3]/K/2,-r_[4]/K/2,r_[3]/K/2,r_[4]/K/2),r_[2],origin=(0,0),use_radians=True),r_[0]/K+CX,r_[1]/K+CY)
    if q_.intersects(_hz):print('OKOP house','bank' if q_.intersects(_oh) else 'road',[round(v) for v in q_.centroid.coords[0]],'drawn' if not r_[6] else 'inferred',r_[9]);assert not r_[9];r_[9]=3
okop['trees']=[i for i,t in enumerate(trees) if _hz.contains(Point(t[0],t[1]))];print('OKOP trees',len(okop['trees']),'castle 1560',Polygon(cv).intersects(_oz),'fences',[k for k in mon if LineString(list(poly(mon[k]).exterior.coords)).intersects(_oz)])
for k_ in('stone','fence'):
    n_=0
    for w_ in walls[k_]:
        if LineString([(w_[0]/K+CX,w_[1]/K+CY),(w_[2]/K+CX,w_[3]/K+CY)]).intersects(unary_union([_oz,_nr.buffer(-1.5)])):w_.append(1);n_+=1;print('  fence at',[round(w_[0]/K+CX),round(w_[1]/K+CY)])
    print('OKOP',k_,'segments',n_)
assert not set(okop['trees'])&set(post['trees'])
D=dict(okop=okop,post=post,tolls=tolls,mag=mag,shops=[[*M([(x,y)])[0],round(a,3),*[round(float(f_(gm(*c) for c in list(q.exterior.coords)[:4])),2) for f_ in(min,max)]] for (x,y,a),q in zip(shops,_sp)],alley=[s_ for o_ in(-6.3,6.3) for s_ in seg([ap(0,o_),ap((Y1-3-ap(0,o_)[1])/_au[1]*K,o_)],5)]+[s_ for o_ in(-5.5,5.5) for s_ in seg([q for q in [dp(t,o_) for t in np.arange(0,_dn-2,5)] if q[1]>Y0+4],5)],apron=[[M([(2628,2110),(2628,2138)]),5],[M([(2632,2134),(2597,2157)]),5]],pond=base64.b64encode((PG*100).astype('<i2').tobytes()).decode(),damY=4.0,bridgeY=[round(z(2752-18*.584,1980-18*.812),2),round(z(2770+18*.584,2005+18*.812),2)],K=K,ext=[*M([(X0,Y0)])[0],*M([(X1,Y1)])[0]],nx=len(xs),nz=len(ys),hgt=base64.b64encode((G*100).astype('<i2').tobytes()).decode(),B=B,names=names,houses=hs,trees=[[round((x-CX)*K,1),round((y-CY)*K,1),round(s,1),round(z(x,y),1)] for x,y,s in trees],walls=walls,trw=tw33,castle=cas,
 up83=up83,jes=dict(beds=[[*M([(b[0],b[1])])[0],round(b[2],3),b[3],round(float(z(b[0],b[1])),2)] for b in jbeds],court=jstones,labels=[[t_,*M([p_])[0],h_] for t_,p_,h_ in[('Башня с часами',(2657,1822),24),('Школа и бурса',(2684,1892),12),('Трапезная',J(286,500),11),('Крытый переход',J(338.7,388),9),('Пивоварня, пекарня, солодовня',(2558,1873),14),('Кузница',(2589,1818),9),('Конюшня',(2636,1798),10),('Аптека',(2715,1775),12),('Сад',(2752,1830),8),('Лекарственные травы',(2722,1795),4),('Ворота',(2695,1942),11)]]),
 dam=M([(2650,1968),(2592,2148)]),ferry=M([(2690,1379)])[0],bridge=M([(2752,1980),(2770,2005)]),north=[-188,-235],labels=[['Замок (валы и руины)',*M([(2830,2090)])[0]],['Днепр',*M([(3010,2060)])[0]],['Оршица',*M([(2100,2310)])[0]],['Перевоз через Днепр',*M([(2690,1379)])[0]],['Заднепровье',*M([(3330,2330)])[0]],['Новая площадь (проект)',*M([(2505,1735)])[0]],['Старый торг Заоршичья',*M([(2532,2303)])[0]],['Овраг',*M([(2985,3150)])[0]],['Лавки (условно)',*M([(2503,2320)])[0]],['Постройка у дороги в Могилёв',*M([(3116,3198)])[0]],['Дорога вверх по Оршице',*M([(1430,2771)])[0]],['Дорога из Межева',*M([(1330,1488)])[0]],['Дорога в Дубровно',*M([(3105,1010)])[0]],['Дорога в Дубровно',*M([(3502,1050)])[0]],['Дорога в Романово',*M([(3830,1800)])[0]],['Дорога в Смоляны',*M([(1935,3010)])[0]],['Дорога в Могилёв и Толочин',*M([(3215,3190)])[0]]])
json.dump(D,open('src/data.json','w'),ensure_ascii=False,separators=(',',':'))
per=sum(math.dist(a,b) for a,b in zip(cl(cv),cl(cv)[1:]))*K
print('bridge ends',D['bridgeY'],'dam ends',[round(z(2650+x*.306,1968-x*.952),1) for x in(-10,0,8,16)],[round(z(2592-x*.306,2148+x*.952),1) for x in(-10,0,8,16)])
print('ground m above Dnieper',{n:round(z(*q),1) for n,q in dict(collegium=(2650,1843),market=(2505,1735),trin=(2300,1770),castle=(2830,2090),dom=(2734,2469),fran=(2758,2617),basil=(2164,2373),bern=(2259,2059),ilya=(3149,2411),plateau=(2300,2950)).items()})
print('houses drawn',sum(r[6]==0 for r in houses),'inferred',added,'trees',len(trees),'grid',G.shape,'h',G.min(),G.max(),'castle perimeter m',round(per),'extent m',[(X1-X0)*K,(Y1-Y0)*K])
