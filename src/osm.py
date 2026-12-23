import json,os,sys
def load():
    N={};W={};R={}
    for i in range(1,5):
        for e in json.load(open(os.path.expanduser(f'~/Downloads/orsha-3d/geo/o{i}.json')))['elements']:
            {'node':N,'way':W,'relation':R}[e['type']][e['id']]=e
    return N,W,R
if __name__=='__main__':
    N,W,R=load();print(len(N),len(W),len(R));K=('name','waterway','natural','historic','amenity','tourism','bridge','building','start_date','water','man_made','heritage')
    for D in(W,R,N):
        for e in D.values():
            t=e.get('tags',{})
            if not(any(k in t for k in('waterway','historic','heritage'))or t.get('natural')=='water' or t.get('amenity')=='place_of_worship' or t.get('tourism') in('museum','attraction')):continue
            ids=e.get('nodes') or [];p=[(N[n]['lat'],N[n]['lon']) for n in ids if n in N] or ([(e['lat'],e['lon'])] if 'lat' in e else [(0,0)])
            print(e['type'][0],e['id'],[round(sum(v[k] for v in p)/len(p),5) for k in(0,1)],len(p),{k:v for k,v in t.items() if k in K})
