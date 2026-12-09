# Tag, You're It

A multiplayer game of tag in the dark: a top-down view of an open city at night with streets, houses, trees and conveyor belts, visible only where flashlights shine.

**Play:** https://triumphvalley.github.io/tag/

- **Create a lobby**, send friends the link with the code, wait until everyone is there, then **start the game**. Or **join** with a code.
- Controls: WASD/arrow keys + mouse; on a phone, left thumb to move, right thumb to aim the light.
- `F` light on/off, `Space` use goodie, `M` music.
- Rounds last 1:30. Whoever is IT at the end loses. The winner is shown big; after 5 seconds a button takes you back to the lobby.
- Goodies: smoke bomb, EMP (all lights off for 5 s), turbo.
- Steal cars: walk up to a parked car and tap **Steal** (`C`). Cars are about twice as fast, have headlights, and tag with their whole body. Each ride has 12 s of gas; then you hop out and the car stays where you left it, for everyone.
- Music is synced for everyone: cheerful lobby music, a mysterious in-game track that keeps getting faster and more intense, a wild countdown from 10, and a chord at 0 that holds for 5 s and fades out.
- An English voice announcer (pre-rendered clips in `voice/`, played through Web Audio in sync with the music) calls the countdown, every tag ("Tag, you're it!") and the loser.

Multiplayer runs over public MQTT servers (WebSocket). Anyone with the code is in the game.
