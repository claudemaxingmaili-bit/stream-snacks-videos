# python3 kayit.py videolar.json gun.json : günün kayıtlarını ofis listesinin başına ekler.
# gun.json: {"gun":"YYYY-AA-GG","depo":[hd'si kalkan eski ID'ler],"v":[{id,n,mac,baslik,metin,soru,tarih,lig:nba|nfl|cfb|cbb,etiket:[4],tag:"#nba #..."}]}
import json,sys
p,q=sys.argv[1:3];v=json.load(open(p));d=json.load(open(q));var={a['id'] for a in v}
for a in v:
    if a['id'] in d.get('depo',[]):a['indir']='depo'
def k(a):
    o=a['lig'][0]=='c';kim={'nba':'the NBA','nfl':'the NFL'}.get(a['lig'],'the NCAA');assert a['id'] not in var and len(a['baslik'])<=60,a['id']
    return dict(id=a['id'],gun=d['gun'],mac=a['mac'],baslik=a['baslik'],aciklama=f"{a['metin']}\n\n{a['soru']}\n\n{a['mac']}. {a['tarih']}.\nSource: {a.get('kaynak','ESPN play-by-play and AP game story')}. Player positions, movements and uniforms not described there are illustrative.\nOriginal animation with an AI voiceover. No game footage. Not affiliated with {kim}, any {'school' if o else 'team'} or any player.\n\n#shorts {a['tag']}",etiket=a['etiket']+['paper animation'],dosya=f"pp-{a['n']}-{a['id']}.mp4",indir='depo')
y=[k(a) for a in d['v']];json.dump(y+v,open(p,'w'),ensure_ascii=False,indent=1);print(len(y+v),'kayıt')
