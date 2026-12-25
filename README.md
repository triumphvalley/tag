# Tag, You're It

A multiplayer game of tag in the dark: a top-down view of a city at night. You can make out the dimmed city everywhere, but players, cars and goodies only show up in your own flashlight, around you, under a street lamp or when lightning strikes. Other players' flashlights are invisible unless your own light hits them. Every game picks one of 7 generated cities with streets, houses, parks, ponds, rivers with bridges, ice rinks, beaches with palms, gas stations, plazas with fountains, parking lots and conveyor belts.

**Play:** https://triumphvalley.github.io/tag/

- **Create a lobby**, pick the map size (Small, Medium or Large), send friends the link with the code (or let them scan the QR code in the lobby), wait until everyone is there, then **start the game**. Or **join** with a code.
- Controls: WASD/arrow keys + mouse; on a phone, left thumb to move, right thumb to aim the light.
- `F` light on/off, `Space` use goodie, `Shift` dash (Dash button on phones, 4 s cooldown), `M` music (or tap the track display bottom left).
- Thunderstorm: rain, and lightning that lights up the whole city (and everyone in it) for a split second. Everyone leaves glowing footprints that fade after a few seconds (you only see them in your own light). From 0:45 to 0:30 a blackout kills all street lamps. A minimap top left shows the city layout and you.
- Rounds last 1:30. Whoever is IT at the end loses, everyone else wins. You can tag back the player who tagged you after 3 seconds. As IT, a sonar shows arrows to everyone every 10 seconds. The winner is shown big; after 5 seconds a button takes you back to the lobby.
- Water slows you down, ice is slippery (cars drift on it).
- Spatial sound: water waves and conveyor-belt machinery get louder the closer you are and come from the left or right; wading through water splashes for real. You hear other players' footsteps, splashes and car engines with distance and direction, so you can tell where they are in the dark. Plus surface footsteps, ice sliding, wall bumps, tire screech and an automatic car horn (`H` to honk).
- Goodies (only a few per round): smoke bomb, EMP (all lights and street lamps off for 5 s, rare), turbo. Your flashlight switches itself back on after 6 s.
- Wild animals with a mind of their own: ducks on the water, pigeon flocks that take off when you come close, cats that stalk pigeons and hiss at you, squirrels that hide in trees, raccoons, a fox, frogs, bats around the street lamps and an owl you only hear. Like players, you only see them in your light, but you can hear them.
- Stray dogs: walk up and tap **Pet** (`C`) a few times. A dog may bite you (you freeze for a moment), ignore you, or join you. A companion dog barks when the tagger is close, sniffs out runners when you are IT, and may get bored and wander off. Other players see your dog follow you.
- Steal cars: walk up to a parked car and tap **Steal** (`C`). Cars are about twice as fast, have headlights, and tag with their whole body. Each ride has 12 s of gas; then you hop out and the car stays where you left it, for everyone.
- Music is synced for everyone: cheerful lobby music, a mysterious in-game track that keeps getting faster and more intense, a wild countdown from 10, and a chord at 0 that holds for 5 s and fades out.
- Three in-game tracks, picked per game for everyone: **Midnight Pursuit** (D minor, 88→152 BPM), **Neon Undertow** (E minor synthwave noir, 90→156 BPM) and **Iron Sirens** (F minor industrial, 96→164 BPM). Same build-up, countdown, drop and final chord, each with its own instruments and finale. A small display bottom left shows the track, the current BPM, an escalation meter and the stage (Intro, Creeping, Stalking, Hunting, Manhunt, Final countdown, Drop incoming, DROP!, Finale, Fade out).
- An English voice announcer (pre-rendered clips in `voice/`, played through Web Audio in sync with the music) calls the countdown, every tag ("Tag, you're it!") and the loser.

Multiplayer runs over public MQTT servers (WebSocket). Anyone with the code is in the game.

## Claude Ultra Code

`ultra.html` is a separate playground where Claude adds features on its own. It is a copy of the game with its own network channel (`tagyoureit/ultra1/`), so Ultra lobbies never mix with normal ones and nothing in Ultra can break the normal game. Open it from the start screen or the lobby.

Ultra is built from the normal game: `python3 tools/make_ultra.py` takes `index.html`, adds `tools/ultra.js` through a few hooks and writes `ultra.html`. The normal game never loads anything from Ultra.

Ultra build 4 adds banana peels, disco fountains, a fireworks finale, an ice-cream truck and raccoon thieves. Build 3 added a charging wild boar, skunks that make you glow green, an angry swan, pigeon bombs and a companion dog that digs up goodies. From build 2: police chopper with a searchlight that marks you on everyone's minimap, Tram 7 running on a schedule (it knocks you flying), jump pads, neon graffiti where tags happen, fireflies in the parks, plus portals, sonar pings, decoy and radar goodies, and screen shake / particles / speed zoom / close-call bonus. Thunderstorm, footprints, dash, blackout and minimap moved from build 1 into the normal game.
