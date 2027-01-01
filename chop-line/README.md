# Chop Line

Jet skis on open water. Race eight riders over three laps of a bay where the sea builds every lap, chase your own ghost, take the whole bay for a free ride, or do any of it but the time trial with up to three friends online. It runs in your web browser. No install, no account.

**Needs a keyboard or a controller.** It has no touch controls, so it cannot be played on a phone. It wants a fairly recent computer. If it feels slow, choose Graphics: medium or low in Settings.

## Playing with friends online (new, and lightly tested)

1. One of you chooses **Play with friends online**, then **Get a code**, and sends the others the link or the six-character code.
2. The friends open the link, or choose **Play with friends online** and type the code. Up to four of you fit in a room.
3. Whoever made the room picks a race or a free ride. When everybody chooses **Ready**, you are off, each on your own full screen.

Good to know:

- In a race, computer riders fill the empty places, so there are always eight.
- In a free ride, friends can join and leave at any time, and **Go to** in the menu takes you straight to one of them. Beach balls and skittles are shared. Points, ducks and bests are your own.
- Opening the menu does not stop the others. Your ski drifts until you carry on.
- If a friend leaves a race, a computer rider takes over their ski. If the one who made the room leaves, the rest of you each carry on alone. The game tells you either way.
- Online results are not written over your best results from racing alone.
- Everybody needs the same copy of the game. If it says the copies differ, all reload the page.
- Some home, work and phone networks do not allow a direct connection. The game then says so. A phone hotspot for one of you may get round it. There is no paid relay behind this game to fall back on.
- It has been tested between Chrome browsers on one computer with pretend delay and loss, not yet between two real houses, nor in Safari or Firefox.

What it contacts, only once you make or join a room:

- **Three free public message services** (broker.emqx.io, broker.hivemq.com, test.mosquitto.org) pass the first hello between you. They see your internet address and a scrambled note, not the room code or its contents. Any one of them is enough. The computer that made the room stays in touch with them while the room is open, so more friends can join.
- **Two free address services** (Google and Cloudflare STUN) tell your browser its own internet address. They see that address.
- **Your friends' computers.** The ride goes straight between each friend and the one who made the room, encrypted, so those computers learn each other's internet address, as with any direct call. Only play with people you know.

No names, accounts or messages are sent, and the game keeps no record. Playing alone, it contacts nothing outside.

## Controls

| | Keyboard | Controller |
|---|---|---|
| Steer | A D or left, right | Left stick or d-pad |
| Throttle | W or up | Right trigger, or A |
| Slow down, reverse | S or down | Left trigger |
| Lean (turn harder), trick in the air | Space | B or left bumper |
| Boost | Shift | X or right bumper |
| Change view | C | Y |
| Put me back | R | View |
| Pause | Esc or P | Menu |

Keep yellow buoys on your right and red ones on your left. Settings and best results are saved in this browser only.

## Credits and licences

- **Photo surfaces and sky:** [Poly Haven](https://polyhaven.com), [CC0](https://polyhaven.com/license): [leafy_grass](https://polyhaven.com/a/leafy_grass), [withered_grass](https://polyhaven.com/a/withered_grass), [sandy_gravel](https://polyhaven.com/a/sandy_gravel), [rock_face_03](https://polyhaven.com/a/rock_face_03), [bark_bluegum](https://polyhaven.com/a/bark_bluegum) and [kloofendal_48d_partly_cloudy_puresky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky).
- **Code:** built with [three.js](https://threejs.org) r187 (MIT licence, below).
- **Skis, riders, beach people, tents, trees, buoys and boats** were made for this game or our earlier ones. The course, land, sea, wakes, spray and all sound are made by the code. There are no recordings.

This is a home-made game. It is not connected with, or approved by, any maker of watercraft. The bay, the riders and every name in it are made up.

## three.js licence (MIT)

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
