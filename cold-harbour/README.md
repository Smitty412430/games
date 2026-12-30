# Cold Harbour

A first-person game about a harbour town and the gang that has moved in, the Red Caps. Walk or drive anywhere, take on ten missions, or play with a friend online. It runs in your web browser. No install, no account. The town, the gang and every name and sign in it are made up. The townspeople are never hurt.

**Needs a keyboard with a mouse or trackpad, or a controller.** It has no touch controls, so it cannot be played on a phone. It wants a fairly recent computer and an up-to-date browser. The first visit loads about 100 MB. If it feels slow, choose Picture quality: Low in the menu.

## Playing with a friend (new, and lightly tested)

1. One of you chooses **Play with a friend**, then **Make a room**, and sends the friend the link or the six-character code.
2. The friend opens the link, or chooses **Play with a friend**, then **Join with a code**.
3. Choose **Same side** or **Against each other**, then both choose **Ready**.

- **Same side:** the two of you against the Red Caps, roaming the town or in seven of the missions. You can each drive, or one can ride with the other. If you go down, your friend can stand by you to help you up, or you get up after a short wait.
- **Against each other:** one of you is the Red Cap. First to five knockdowns, on foot or by car.
- If one of you leaves, the other is told and goes back to playing alone.
- Both need the same copy of the game. If it says the copies differ, both reload the page.
- Some home, work and phone networks do not allow a direct connection. The game then says so. A phone hotspot for one of you may get round it. There is no paid relay behind this game to fall back on.
- It has been tested between two Chrome browsers on one computer with pretend delay and loss, not yet between two real houses, nor in Safari or Firefox.

What it contacts, only once you make or join a room:

- **Three free public message services** (broker.emqx.io, broker.hivemq.com, test.mosquitto.org) pass the first hello between you. They see your internet address and a scrambled note, not the room code or its contents. Any one of them is enough.
- **Two free address services** (Google and Cloudflare STUN) tell your browser its own internet address. They see that address.
- **Your friend's computer.** The game itself goes straight between the two of you, encrypted, so each computer learns the other's internet address, as with any direct call. Only play with people you know.

No names, accounts or messages are sent, and the game keeps no record.

## Controls

The menu lists the controls for both keyboard and controller, and **Change the controls** lets you pick your own. Settings and best times are saved in this browser only.

## Credits

Built with [three.js](https://threejs.org) (MIT licence, below).

- Photo surfaces, small street objects, building fronts, the pistol and the sky: [Poly Haven](https://polyhaven.com), CC0.
- People, clothes, hair and hands: [MakeHuman](https://github.com/makehumancommunity/makehuman), CC0.
- Walking, running and aiming moves: Universal Animation Library by [Quaternius](https://quaternius.com), CC0.
- The cars, traffic lights, parking meters and lamps, and the town itself, were made for this game with Claude.
- All sounds are made by the game as it runs.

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
