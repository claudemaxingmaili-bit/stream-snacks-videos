"""Haftanın ve ayın gündemi: python3 -I gundem.py  → YouTube'da en çok izlenen NFL/NBA/kolej videoları, öne çıkan adlar, ESPN başlıkları.
Yalnız konu seçmek için. Oyunun kendisi yine ESPN dökümü ve AP ile doğrulanır."""
import json,re,subprocess,collections,concurrent.futures as cf,urllib.parse as up
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36'
ARA={'NBA':['nba shorts','nba highlights','nba game winner'],'NFL':['nfl shorts','nfl highlights','nfl crazy ending'],'KOLEJ':['college football highlights','college football playoff','college basketball highlights']}
SURE={'HAFTA':'CAMSBAgDEAE%3D','AY':'CAMSBAgEEAE%3D'}
ESPN={'NBA':'basketball/nba','NFL':'football/nfl','CFB':'football/college-football','CBB':'basketball/mens-college-basketball'}
OYUN=re.compile(r'2k\d\d|madden|fantasy|roblox|minecraft|simulat|cricket|soccer|wnba|\bai\b|boxing|fight|\bvs\.? .*netflix|wwe|smackdown|\braw\b|ufc|premier league|man utd|man city|newcastle|arsenal|liverpool|chelsea|\bfc\b|la liga|test \||t20|\bnhl\b|hockey|\bmlb\b',re.I)
def al(u):
    r=subprocess.run(['curl','-sS','-f','--compressed','-m','25','--retry','2','-A',UA,'-H','Accept-Language: en-US',u],capture_output=True,text=True)
    if r.returncode: print('OKUNAMADI:',u,r.stderr.strip()[:120])
    return r.stdout
def bul(o,ad):
    if isinstance(o,dict):
        for k,v in o.items():
            if k==ad: yield v
            else: yield from bul(v,ad)
    elif isinstance(o,list):
        for v in o: yield from bul(v,ad)
def sayi(s):
    m=re.search(r'([\d.,]+)\s*([KMB]?)',s or '');return int(float(m[1].replace(',',''))*{'':1,'K':1e3,'M':1e6,'B':1e9}[m[2]]) if m else 0
def ara(a):
    sure,lig,q=a;t=al(f'https://www.youtube.com/results?hl=en&gl=US&search_query={up.quote(q)}&sp={SURE[sure]}')
    m=re.search(r'ytInitialData\s*=\s*(\{.*?\});</script>',t,re.S);c=[]
    if not m:
        if t: print('ÇÖZÜLEMEDİ:',q,sure)
        return sure,lig,c
    d=json.loads(m[1]);y=lambda x:x.get('simpleText') or ''.join(r['text'] for r in x.get('runs',[]))
    for v in bul(d,'videoRenderer'): c.append((v['videoId'],y(v['title']),sayi(y(v.get('viewCountText',{}))),y(v.get('publishedTimeText',{})),y(v.get('ownerText',{}))))
    for v in bul(d,'shortsLockupViewModel'):
        o=v.get('overlayMetadata',{});c.append((v.get('entityId','').split('-')[-1],o.get('primaryText',{}).get('content',''),sayi(o.get('secondaryText',{}).get('content','')),'short',''))
    return sure,lig,c
def takim(y):
    t=al(f'https://site.api.espn.com/apis/site/v2/sports/{y}/teams?limit=40')
    return [x['team'] for x in json.loads(t)['sports'][0]['leagues'][0]['teams']] if t else []
TK={l:takim(ESPN[l]) for l in('NBA','NFL')}
RX={l:re.compile(r'\b('+'|'.join([l]+[re.escape(x['name']) for x in T])+r')\b',re.I) for l,T in TK.items()}
SOZ=set(w.lower() for T in TK.values() for x in T for w in x['displayName'].split())|set('game highlights season week full nfl nba espn cbb college football basketball crazy ending wild final official christmas day new playoff cup finals the vs at career high shorts sportscenter next top plays state texas university bowl championship'.split())
def lig_bul(v,l):
    m=v[1]+' | '+v[4];a,b=RX['NFL'].search(m),RX['NBA'].search(m)
    return 'NFL' if a and not b else 'NBA' if b and not a else l
with cf.ThreadPoolExecutor(6) as p: S=list(p.map(ara,[(s,l,q) for s in SURE for l in ARA for q in ARA[l]]))
for sure in SURE:
    ad=collections.Counter()
    g={}
    for s,l,c in S:
        for v in c:
            if s==sure and v[1] and not OYUN.search(v[1]+' | '+v[4]): g.setdefault(v[0],(lig_bul(v,l),v))
    for lig in ARA:
        L=sorted((v for l,v in g.values() if l==lig),key=lambda v:-v[2]);print(f'\n== {sure} {lig}')
        for v in L[:12]: print(f'{v[2]:>11,} {v[3]:<13} {v[1][:95]} | {v[4]}')
        for v in L:
            for n in set(re.findall(r"\b[A-Z][a-zA-Z.'-]+ [A-Z][a-zA-Z.'-]{2,}\b",v[1])):
                if not SOZ&set(n.lower().split()): ad[n.title()]+=v[2]
    print(f'\n-- {sure}: başlıklarda en çok izlenen ad çiftleri (takım adları ayıklandı; kişi olduğunu doğrula)\n'+', '.join(f'{n} {c/1e6:.1f}M' for n,c in ad.most_common(30)))
print()
for l,y in ESPN.items():
    t=al(f'https://site.api.espn.com/apis/site/v2/sports/{y}/news?limit=10')
    for a in (json.loads(t).get('articles',[]) if t else []): print(l,a.get('published','')[:10],a['headline'])
