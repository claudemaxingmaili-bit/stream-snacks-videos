"""Günlük kanal analizi: python3 -I analiz.py  → gecmis.json'a ekler, önceki kayda göre farkı yazar.
Yalnızca herkese açık sayfaları okur. TikTok yalnız takipçi, toplam beğeni ve video sayısını gösterir; video başına izlenme yok."""
import json,os,re,subprocess,html,datetime as dt
D=os.path.dirname(os.path.abspath(__file__));G=os.path.join(D,'gecmis.json')
KANAL='UCYBcGDamTCiw6IiW6lbsLjg';TT='papercutplays';UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/140 Safari/537.36'
def al(u):
    r=subprocess.run(['curl','-sS','-f','-m','25','--retry','2','-L','-A',UA,'-H','Accept-Language: en-US',u],capture_output=True,text=True)
    if r.returncode: print('OKUNAMADI:',u,r.stderr.strip()[:150])
    return r.stdout
simdi=dt.datetime.now(dt.timezone.utc);k={'zaman':simdi.isoformat(timespec='minutes'),'yt':{},'tt':{}}
for e in al(f'https://www.youtube.com/feeds/videos.xml?channel_id={KANAL}').split('<entry>')[1:]:
    b=lambda p:(re.search(p,e) or [0,''])[1]
    k['yt'][b('<yt:videoId>(.*?)<')]={'ad':html.unescape(b('<title>(.*?)<')),'tarih':b('<published>(.*?)<'),'izlenme':int(b(r'views="(\d+)"') or 0),'begeni':int(b(r'count="(\d+)"') or 0)}
m=re.search(r'([\d.,]+[KM]?) subscribers?',al(f'https://www.youtube.com/channel/{KANAL}/shorts?hl=en'));k['abone']=m[1] if m else None
t=al(f'https://www.tiktok.com/@{TT}')
for a in('followerCount','heartCount','videoCount'):
    m=re.search(rf'"{a}":(\d+)',t);k['tt'][a]=int(m[1]) if m else None
g=json.load(open(G)) if os.path.exists(G) else [];o=g[-1] if g else {'yt':{},'tt':{}}
print(f"YouTube: {k['abone']} abone (önceki {o.get('abone')}), son 15 videonun toplamı {sum(v['izlenme'] for v in k['yt'].values())}")
for i,v in sorted(k['yt'].items(),key=lambda x:-x[1]['izlenme']):
    s=(simdi-dt.datetime.fromisoformat(v['tarih'])).total_seconds()/3600;f=v['izlenme']-o['yt'].get(i,{}).get('izlenme',0)
    print(f"{v['izlenme']:>7} izlenme (+{f}) {v['begeni']:>4} beğeni {s:>5.0f} saat önce  {v['ad']}")
print('TikTok:',{a:(v,o['tt'].get(a)) for a,v in k['tt'].items()},'(şimdi, önceki)')
if k['yt'] or k['tt']['followerCount'] is not None: json.dump(g+[k],open(G,'w'),ensure_ascii=False,indent=1)
