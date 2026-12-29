# Studio

How the shorts are made. Original animation, AI voice, no clips.

1. `bash kur.sh` installs the voice model outside the repo.
2. `ID.json`: `{"id","say":[spoken lines],"cap":[caption lines]}`.
3. `/home/user/ses-model/v/bin/python ses.py ID.json` writes `ID.wav` and `ID.t.json` (line timings).
4. `ID.html` defines `sahne(i,t,d,T,cap,p)`: HTML for line i, at t of d seconds. See `ulke.html`, `rekor.html`.
5. `node ciz.js ID p` writes a preview sheet `ID.png`. `node ciz.js ID "" OUT.mp4` renders 1080x1920 at 30 fps.

Keep the bottom 300 px and the right 120 px free of text: YouTube's buttons sit there.
`yayinlananlar.json` lists every topic and style already used.
