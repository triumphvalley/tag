#!/usr/bin/env python3
"""Builds ultra.html from index.html + tools/ultra.js. index.html is never changed.
Run from the repo root:  python3 tools/make_ultra.py"""
import pathlib,re
R=pathlib.Path(__file__).resolve().parent.parent
s=(R/'index.html').read_text();ext=(R/'tools/ultra.js').read_text()
LOG=[('Wild boar','charges at whoever it sees and knocks them over'),
 ('Skunks','scare one and it sprays: you glow green and stink for 10 s, so everyone sees you in the dark'),
 ('Angry swan','owns the pond. Wade in and it chases you, HONK!'),
 ('Pigeon bombs','flying pigeons may score a direct hit on your screen'),
 ('Treasure dog','your companion dog digs up goodies for you'),
 ('Police chopper','circles the city; its searchlight lights you up and marks you red on everyone\'s minimap'),
 ('Tram 7','runs on a schedule along the longest road. Hear the bell, get out of the way, or get knocked flying'),
 ('Jump pads','yellow pads launch you across the street'),
 ('Neon graffiti','every tag leaves a glowing "TAG!" splat on the ground'),
 ('Fireflies','glow in the parks, light up whoever walks through, and scatter when you come close'),
 ('Portals','two linked pairs, step in and pop out on the other side'),
 ('Sonar','every 15 s the tagger pings: you see where IT is, IT sees arrows to you'),
 ('Decoy','drops a fake player with a sweeping flashlight'),
 ('Radar','arrows to every player for 4 s'),
 ('Juice','screen shake, particles, speed zoom and CLOSE CALL! escapes')]
log='<details id="ulog"><summary>⚡ ULTRA BUILD 3 – what Claude added</summary><ol>'+''.join(f'<li><b>{a}</b> – {b}</li>' for a,b in LOG)+'</ol><p>Plus everything from the normal game: storm, footprints, dash, blackout, minimap and the wild animals.</p></details>\n  '
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
rep("<title>Tag, You're It</title>","<title>Tag, You're It ULTRA</title>")
rep('</style>',""".ub{margin:-4px 0 8px;font:12px 'Rubik Mono One',Rubik,sans-serif;letter-spacing:.12em;background:linear-gradient(90deg,#ff4fd8,#8a5cff,#3ad8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
#ulog{text-align:left;margin:12px 0 0;font-size:12px;color:#e8d6ff;background:rgba(90,30,140,.18);border:1px solid rgba(180,76,255,.4);border-radius:12px;padding:8px 12px}
#ulog summary{cursor:pointer;font-weight:600;color:#f0d9ff;min-height:28px}#ulog ol{margin:6px 0 2px;padding-left:18px;display:grid;gap:3px}#ulog b{color:#ff9cf0}#ulog p{margin:6px 0 2px;opacity:.75}
</style>""")
rep('<button id="ultra" class="ultraBtn">⚡ Claude Ultra Code<small>experimental playground</small></button>','<button id="ultra" class="ultraBtn">← Back to normal mode<small>the classic game</small></button>')
rep('<h1>Tag,<br><span>You\'re It</span></h1>','<h1>Tag,<br><span>You\'re It</span></h1><p class="ub">⚡ CLAUDE ULTRA CODE ⚡</p>')
rep('<button id="ultra0" class="ultraBtn">⚡ Claude Ultra Code<small>experimental playground</small></button>',log+'<button id="ultra0" class="ultraBtn">← Back to normal mode<small>the classic game</small></button>')
v=re.search(r'<p class="help">Version (\d+)</p>',s);rep(v.group(0),f'<p class="help">Version {v.group(1)} · Ultra build 3</p>')
rep("speed:{n:'Turbo',c:'#b6ff5c'}};","speed:{n:'Turbo',c:'#b6ff5c'},decoy:{n:'Decoy',c:'#ff7ad9'},radar:{n:'Radar',c:'#7dffb0'}};")
rep("for(let i=0;i<6;i++){const[x,y]=freeTile(out,r),q=r();out.push({i,x:(x+.5)*T,y:(y+.5)*T,k:q<.12?'emp':q<.55?'smoke':'speed'})}",
    "for(let i=0;i<9;i++){const[x,y]=freeTile(out,r),q=r();out.push({i,x:(x+.5)*T,y:(y+.5)*T,k:q<.1?'emp':q<.32?'smoke':q<.58?'speed':q<.8?'decoy':'radar'})}")
rep(" const f={k:k==='smoke'?'s':'e',"," if(k==='radar'){U.radarT=4;sfx('radar');flash('Radar!',false);return}\n const f={k:k==='smoke'?'s':k==='decoy'?'d':'e',")
rep("'tagyoureit/v1/'","'tagyoureit/ultra1/'")
rep("const goUltra=()=>{location.href='ultra.html'}","const goUltra=()=>{location.href='index.html'}")
i=s.rindex('\n}\n</script>');s=s[:i]+'\n'+ext+s[i:]
(R/'ultra.html').write_text(s);print('ultra.html written',len(s))
