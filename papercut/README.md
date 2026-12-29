# Papercut Plays

Real NFL, NBA and college plays rebuilt as paper-cutout animation. No game footage.

1. `python3 espn.py football/nfl 20261225 Bills 12` prints the official play-by-play. Use it for every fact on screen.
2. Commentary: `ID.json` (`say`, `cap`; `|` splits captions) then `../studio/ses.py` writes `ID.wav` and `ID.t.json`. Install the voice with `../studio/kur.sh`.
3. `ID.js` stages the play: teams, players, paths, poses, cameras. See `allen.js`. Units are yards.
4. `node render.js ID 1,5,9` previews. `node render.js ID` renders four parts.
5. `ses_karisim.py ID total snap throw catch` adds the crowd. Join with ffmpeg and loudnorm -14.
6. `node kapak.cjs kapakAllen out.jpg` draws the cover.

`motor.js` engine, `marka.js` mascot Snip, logo and end card. Positions of players not named in the play-by-play are illustrative.
