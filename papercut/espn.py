# python3 espn.py LIG GUN [aranan] : o günün maçları; aranan verilirse son hamleleri yazar. LIG: football/nfl basketball/nba football/college-football basketball/mens-college-basketball
import json,sys,subprocess
def al(u): return json.loads(subprocess.run(['curl','-sS','-m','30',u],capture_output=True,text=True).stdout)
B='https://site.api.espn.com/apis/site/v2/sports/'
def main(l,gun,ara=None,n=6):
    d=al(f'{B}{l}/scoreboard?dates={gun}&limit=200')
    for e in d.get('events',[]):
        if ara and ara.lower() not in e['name'].lower(): continue
        c=e['competitions'][0]['competitors'];sk=[int(x.get('score') or 0) for x in c]
        if ara or abs(sk[0]-sk[1])<=3: print(l,gun,e['id'],e['name'],sk[1],'-',sk[0],e['status']['type']['shortDetail'])
        if ara:
            s=al(f"{B}{l}/summary?event={e['id']}");p=s.get('plays') or [q for dr in s.get('drives',{}).get('previous',[]) for q in dr['plays']]
            for q in p[-int(n):]: print('   ',(q.get('period')or{}).get('number'),q['clock']['displayValue'],(q.get('start')or{}).get('downDistanceText') or '',q.get('text'),q.get('awayScore'),q.get('homeScore'),q.get('coordinate') or '')
main(*sys.argv[1:])
