# Tag, You're It

Ein Multiplayer-Fangspiel im Dunkeln: Von oben sieht man eine offene Stadt bei Nacht mit Strassen, Häusern, Bäumen und Laufbändern, aber nur dort, wo Taschenlampen hinleuchten.

**Spielen:** https://triumphvalley.github.io/tag/

- **Lobby erstellen**, Link mit dem Code an Freunde schicken, warten bis alle da sind, dann **Spiel starten**. Oder mit einem Code **beitreten**.
- Steuerung: WASD/Pfeiltasten + Maus, am Handy linker Daumen laufen, rechter Daumen leuchten.
- `F` Licht an/aus, `Leertaste` Goodie benutzen, `M` Musik.
- Runden à 1:30. Wer am Ende ES ist, verliert. Danach steht der Gewinner gross da; nach 5 Sekunden erscheint der Knopf zurück in die Lobby.
- Goodies: Rauchbombe, EMP (alle Lampen 5 s aus), Turbo.
- Musik läuft bei allen synchron: fröhliche Lobbymusik, im Spiel mystisch und stufenlos immer schneller und intensiver, krasser Countdown ab 10 (richtig krass bei 3-2-1), bei 0 ein Akkord, der 5 s liegen bleibt und dann ausfadet.

Multiplayer läuft über einen öffentlichen MQTT-Server (WebSocket). Es gibt keinen Host: Wer den Code hat, ist im Spiel.
