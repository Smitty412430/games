# Convoy Breaker

Three ways to play. **The submarine:** find the cargo ships, aim through the periscope, and get away before the destroyer finds you (two short training missions, then five missions on two levels). **The destroyer:** a submarine is attacking your convoy, so hunt it down with sonar and depth charges before it sinks the ships (three levels, up to five minutes each). **Online:** play a friend, one in each. It runs in your web browser. No install, no account.

**Needs a keyboard or a controller.** It has no touch controls, so it cannot be played on a phone. It wants a fairly recent computer. The first visit loads about 12 MB. If it feels slow, choose Graphics: Low in Settings.

## Playing the destroyer alone (new, and only tested by script so far)

1. Head for the red circle. The submarine is somewhere inside it.
2. Ping to find it. Half speed hears best.
3. Sail right over it and drop depth charges. You start with 12 drops (10 on Top).
4. Out of charges? Go back to the **supply ship**, the green and white one behind the cargo ships, marked with a green S on the round map. Slow to half beside it for about ten seconds and you are full again, as often as you like. The clock and the submarine do not wait.

Watch for clues: a torpedo's white wake points back to the submarine, a periscope gives it away, and a damaged submarine leaks oil. If a torpedo comes at you, turn hard. The computer submarine only knows where you are if it can hear or see you.

## Playing a friend online (new, and lightly tested)

1. One of you chooses **Play a friend online**, then **Get a code**, and picks the submarine or the destroyer. Send the friend the link or the six-character code.
2. The friend opens the link, or chooses **Play a friend online** and types the code. They get the other side.
3. Both choose **Ready**. A match takes about five minutes. Then the sides swap and you can go again.

- **The submarine** wins by sinking all three cargo ships, or the destroyer, before the time is up.
- **The destroyer** wins by sinking the submarine, or by keeping at least one cargo ship afloat until the time is up. Head for the red circle, ping, sail over the submarine and drop depth charges.
- The destroyer's screen is never sent where the hidden submarine is, only what its crew could see or hear.

Good to know:

- An online match cannot be paused. If one of you switches to another tab, it stands still until they come back.
- If one of you leaves or the connection drops, the match stops and the game says so.
- Both need the same copy of the game. If it says the copies differ, both reload the page.
- Some home, work and phone networks do not allow a direct connection. The game then says so. A phone hotspot for one of you may get round it. There is no paid relay behind this game to fall back on.
- It has been tested between two Chrome browsers on one computer with pretend delay and loss, not yet between two real houses, nor in Safari or Firefox.

What it contacts, only once you make or join a room:

- **Three free public message services** (broker.emqx.io, broker.hivemq.com, test.mosquitto.org) pass the first hello between you. They see your internet address and a scrambled note, not the room code or its contents. Any one of them is enough.
- **Two free address services** (Google and Cloudflare STUN) tell your browser its own internet address. They see that address.
- **Your friend's computer.** The match itself goes straight between the two of you, encrypted, so each computer learns the other's internet address, as with any direct call. Only play with people you know.

No names, accounts or messages are sent, and the game keeps no record. Playing alone, it contacts nothing outside.

## Controls

| | Keyboard | Controller |
|---|---|---|
| Steer, turn the periscope or binoculars | A D or arrows | Left stick |
| Faster, slower | W S or arrows | RB, LB |
| Dive, come up | E | B |
| Periscope up, down | V | X |
| Zoom | Z or mouse wheel | LT |
| Fire a torpedo | Space | RT |
| Pick another ship | Q | Y |
| Destroyer: sonar ping | E | A |
| Destroyer: depth charges | Space | RT |
| Destroyer: binoculars | V | X |
| Pause | Esc | Menu |

Settings and best scores are saved in this browser only.

## Credits and licences

- **Skies, rock, sand and rust photos:** [Poly Haven](https://polyhaven.com), CC0. Skies: Kloofendal 48d Partly Cloudy, Kloofendal Overcast, Table Mountain 2, Belfast Sunset and Qwantani Moonrise (Pure Sky versions; Greg Zaal, Jarod Guest, Dimitrios Savva). Surfaces: Rock Face 03 (Dario Barresi, Rico Cilliers), Sand 01 (Rob Tuytel), Rust Coarse 01 (Dimitrios Savva, Rico Cilliers). Cropped and resized for this game.
- **Crew voices:** computer voices made with the Kokoro text-to-speech model (Apache 2.0). No real person's voice was recorded.
- **Code:** built with [three.js](https://threejs.org) (MIT licence, below).
- **The submarine, every ship, the sea, the rocks, the charts and all other sound** were made for this game.

This is a home-made game. Every ship, crew and place name in it is invented. No real vessel, navy, flag or brand is shown.

## three.js licence

The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
