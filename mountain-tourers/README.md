# Mountain Tourers

Touring cars on the mountain at Bathurst: 6.2 kilometres, up one side and down the other. Race eight computer drivers, chase your own best lap, or race a friend online. It runs in your web browser. No install, no account.

**Needs a keyboard or a controller.** It has no touch controls, so it cannot be played on a phone. It wants a fairly recent computer. The first visit loads about 19 MB. If it feels slow, choose Graphics: medium or low in the menu.

## Racing a friend online (new, and lightly tested)

1. One of you chooses **Race a friend online**, then makes a room, and sends the friend the link or the six-character code.
2. The friend opens the link, or chooses **Race a friend online** and types the code.
3. Both choose **Ready**. You race each other and seven computer cars, each on your own full screen.

Good to know:

- Whoever made the room chooses the laps and how quick the computer cars are.
- Each of you keeps your own handling settings.
- Pausing, or switching to another tab, stops the race for both of you.
- If the friend who joined leaves, a computer driver takes over their car and the race goes on. If the one who made the room leaves, the race ends. The game tells you either way.
- Both need the same copy of the game. If it says the copies differ, both reload the page.
- Some home, work and phone networks do not allow a direct connection. The game then says so. A phone hotspot for one of you may get round it. There is no paid relay behind this game to fall back on.
- It has been tested between two Chrome browsers on one computer with pretend delay and loss, not yet between two real houses, nor in Safari or Firefox.

What it contacts, only once you make or join a room:

- **Three free public message services** (broker.emqx.io, broker.hivemq.com, test.mosquitto.org) pass the first hello between you. They see your internet address and a scrambled note, not the room code or its contents. Any one of them is enough.
- **Two free address services** (Google and Cloudflare STUN) tell your browser its own internet address. They see that address.
- **Your friend's computer.** The race itself goes straight between the two of you, encrypted, so each computer learns the other's internet address, as with any direct call. Only play with people you know.

No names, accounts or messages are sent, and the game keeps no record. Playing alone, it contacts nothing outside.

## Controls

| | Keyboard | Controller |
|---|---|---|
| Steer | A D or arrows | Left stick |
| Go, brake | W S or arrows | RT, LT |
| Handbrake | Space | A |
| Change view | C | Y |
| Look behind | B | Right stick click |
| Back on track | R | X |
| New lap from the grid (time trial) | T | View |
| Manual gears, down and up | M, then Q and E | LB and RB |
| Pause | Esc | Menu |

Settings and best times are saved in this browser only.

## Credits and licences

- **Track, walls, buildings and woods:** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), under the [Open Database Licence](https://opendatacommons.org/licenses/odbl/1-0/). The map files here made from it (`track.json`, `terrain.bin`, `houses.bin`, `trees.bin`, `far.bin`, `splat.png` and `farcover.png`) are offered under that same licence.
- **Heights:** © Spatial Services, State of New South Wales, 31 December 2026 (the date they were taken), under [CC BY 3.0 AU](https://creativecommons.org/licenses/by/3.0/au/). They have been resampled and reshaped for this game. Source: [NSW digital elevation model](https://data.nsw.gov.au/data/dataset/nsw-foundation-spatial-data-framework-elevation-and-depth-digital-elevation-model).
- **Distant and in-forest heights:** [Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). © Commonwealth of Australia (Geoscience Australia) 2017. SRTM data courtesy of the U.S. Geological Survey.
- **Photo surfaces and sky:** [Poly Haven](https://polyhaven.com), CC0.
- **Code:** built with [three.js](https://threejs.org) (MIT licence, below).
- **Cars, paint, signs, trees, buildings and crowd** were made for this game. All sound is made by the game as it runs.

This is a home-made game. It is not connected with, or approved by, the circuit, the council, any race or any maker of cars. Every team, driver and sponsor in it is made up.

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
