#!/usr/bin/env python3
"""Builds ultra.html from index.html + tools/ultra.js. index.html is never changed.
Run from the repo root:  python3 tools/make_ultra.py"""
import pathlib,re
R=pathlib.Path(__file__).resolve().parent.parent
s=(R/'index.html').read_text();ext=(R/'tools/ultra.js').read_text()
BUILD=4
LOG=[('Banana peel','new goodie: drop it, and whoever steps on it slips and spins. Hidden in the dark!','new'),
 ('Disco fountains','every 40 s the plazas turn into a light show for 10 s, with a beat you can hear','new'),
 ('Fireworks finale','in the last 25 s fireworks burst over the city and light up random spots','new'),
 ('Ice-cream truck','drives up and down a street playing its jingle. Catch it for a free Turbo','new'),
 ('Raccoon thieves','raccoons sneak up and steal your goodie. Catch the thief to get it back','new'),
 ('Wild boar','charges at whoever it sees and knocks them over',''),
 ('Skunks','scare one and it sprays: you glow green and stink for 10 s, so everyone sees you in the dark',''),
 ('Angry swan','owns the pond. Wade in and it chases you, HONK!',''),
 ('Pigeon bombs','flying pigeons may score a direct hit on your screen',''),
 ('Treasure dog','your companion dog digs up goodies for you',''),
 ('Police chopper','circles the city; its searchlight lights you up and marks you red on everyone\'s minimap'),
 ('Tram 7','runs on a schedule along the longest road. Hear the bell, get out of the way, or get knocked flying',''),
 ('Jump pads','yellow pads launch you across the street',''),
 ('Neon graffiti','every tag leaves a glowing "TAG!" splat on the ground',''),
 ('Fireflies','glow in the parks, light up whoever walks through, and scatter when you come close',''),
 ('Portals','two linked pairs, step in and pop out on the other side',''),
 ('Sonar','every 15 s the tagger pings: you see where IT is, IT sees arrows to you',''),
 ('Decoy','drops a fake player with a sweeping flashlight',''),
 ('Radar','arrows to every player for 4 s',''),
 ('Juice','screen shake, particles, speed zoom and CLOSE CALL! escapes','')]
log=f'<details id="ulog"><summary>⚡ ULTRA BUILD {BUILD} – normal mode + {len(LOG)} extras</summary><p class="base">Everything from normal mode, plus:</p><ol>'+''.join(f'<li><b>{a}</b>{" <i>NEW</i>" if n and n[0] else ""} – {b}</li>' for a,b,*n in LOG)+'</ol></details>\n  '
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
rep("<title>Tag, You're It</title>","<title>Tag, You're It ULTRA</title>")
rep('</style>',""".ub{margin:-4px 0 8px;font:12px 'Rubik Mono One',Rubik,sans-serif;letter-spacing:.12em;background:linear-gradient(90deg,#ff4fd8,#8a5cff,#3ad8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
#ulog{text-align:left;margin:12px 0 0;font-size:12px;color:#e8d6ff;background:rgba(90,30,140,.18);border:1px solid rgba(180,76,255,.4);border-radius:12px;padding:8px 12px}
#ulog summary{cursor:pointer;font-weight:600;color:#f0d9ff;min-height:28px}#ulog ol{margin:6px 0 2px;padding-left:18px;display:grid;gap:3px}#ulog b{color:#ff9cf0}#ulog p{margin:6px 0 2px;opacity:.75}#ulog .base{opacity:1;font-weight:600;color:#fff}#ulog i{font-style:normal;font-size:10px;background:#ff4fd8;color:#1a0020;border-radius:6px;padding:1px 5px;margin-left:3px}
</style>""")
rep('<h1>Tag,<br><span>You\'re It</span></h1>','<h1>Tag,<br><span>You\'re It</span></h1><p class="ub">⚡ CLAUDE ULTRA CODE ⚡</p>')
rep('<button id="ultra0" class="ultraMini">⚡ Claude Ultra Code</button>',log+'<button id="ultra0" class="ultraMini">← Back to normal mode</button>')
v=re.search(r'<p class="ver">Version (\d+)</p>',s);rep(v.group(0),f'<p class="ver">Version {v.group(1)} · Ultra build {BUILD}</p>')
rep("speed:{n:'Turbo',c:'#b6ff5c'}};","speed:{n:'Turbo',c:'#b6ff5c'},decoy:{n:'Decoy',c:'#ff7ad9'},radar:{n:'Radar',c:'#7dffb0'},banana:{n:'Banana',c:'#ffe14a'}};")
rep("for(let i=0;i<6;i++){const[x,y]=freeTile(out,r),q=r();out.push({i,x:(x+.5)*T,y:(y+.5)*T,k:q<.12?'emp':q<.55?'smoke':'speed'})}",
    "for(let i=0;i<10;i++){const[x,y]=freeTile(out,r),q=r();out.push({i,x:(x+.5)*T,y:(y+.5)*T,k:q<.1?'emp':q<.28?'smoke':q<.48?'speed':q<.66?'decoy':q<.82?'radar':'banana'})}")
rep(" const f={k:k==='smoke'?'s':'e',"," if(k==='radar'){U.radarT=4;sfx('radar');flash('Radar!',false);return}\n const f={k:k==='smoke'?'s':k==='decoy'?'d':k==='banana'?'b':'e',")
rep("'tagyoureit/v1/'","'tagyoureit/ultra1/'")
rep("const goUltra=()=>{location.href='ultra.html'}","const goUltra=()=>{location.href='index.html'}")
i=s.rindex('\n}\n</script>');s=s[:i]+'\n'+ext+s[i:]
(R/'ultra.html').write_text(s);print('ultra.html written',len(s))
