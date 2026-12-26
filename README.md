# Study Slam

A 3D quiz show you play with friends using your hands. Work in progress for Cosmo Hacks 2026.

Kids already hang out on calls and already play games. Study Slam puts the studying inside both.

**Play it: https://ventaritravell.github.io/study-slam/** (Chrome or Edge on a computer)

## Run it

```
npm install
npm run dev
```

Open http://localhost:5190 in Chrome or Edge.

## Play

The first page has two choices. **Play** is about flags and countries, **Play from my unit** makes a quiz from what you study.
Then choose the camera or the mouse, or invite a friend.

With the camera, you warm up first: your own picture fills the screen with see-through buttons on it, so you learn where to
put your hands. Then play eight geography questions (flags, countries, capitals) against a ghost: your own earlier times, or a made-up
player the first time.

**Play from my unit**: add a PDF, e-book (EPUB), Word file, slides, text or a photo of a page, or paste your notes.
The game writes the questions, you check and change them, and then you play that quiz alone or with friends.

**Invite a friend**: one of you creates a room and sends the invite link, and two to four of you play the same
match, each on your own computer. There is no voice in the game yet, so talk on a call while you play.

| | Camera | Mouse and keys |
|---|---|---|
| Buzz | Slam your hand down | Click the red button, or Space |
| Answer | Push down on a coloured button to choose, then the big red one to send | Click it, or keys 1 to 4, then the red button or Space |
| Put in order | Close your fist on a block, open it over a frame | Drag |
| Pass a block | Bring your hands together and close the other one | |
| Throw a block | Swing your fist and open it on the way, towards the ring, a frame or your other hand | |
| Go on | Thumbs up | Enter |

The game is in English and Spanish. Before you start, "Change character" lets you pick an animal (raccoon, red panda, hedgehog or wombat), a hat, a glove, clothes and something to hold.

`npm test` runs the tests, `npm run check` checks the types, `npm run build` makes the site and `sh scripts/publish.sh` puts it online.

No webcam? **Use my phone** shows a QR code. The phone opens the page, and its video goes straight to the computer
(`src/phone.ts`, `src/net/phone.ts`), so both should be on the same wifi. The computer still finds the hands, so an old phone
will do.

## How the hand controls work

1. **Seeing the hand** (`src/input/camera.ts`): Google's MediaPipe finds 21 points on your hand in each webcam picture. This
   happens on your computer; no picture is sent anywhere. The model itself is downloaded from Google when you start.
   The library would also report usage statistics to Google; a rule in `index.html` blocks that.
2. **Understanding it** (`src/hands/gestures.ts`): the 21 points become moves. Point follows the palm. Grab checks how
   close the fingertips are to the wrist. Slam checks for a drop of one hand length within 0.2 seconds, fast enough
   that lowering a tired arm does not count. Distances are measured
   in hand lengths, so sitting nearer or further away makes no difference.
3. **Signs** (`src/hands/signs.ts`): which fingers are straight tells a sign, and it counts once it is held for a moment.
4. **Both hands** (`src/hands/both.ts`): each hand is followed on its own, so either one can slam, carry or sign.
5. **Copying the hand** (`src/hands/pose.ts`): the angle of every finger joint, the thumb and the wrist.
6. **Drawing it** (`src/stage/`): the 3D stage, made with Three.js. The hand (`handShape.ts`, `realHand.ts`) is sculpted by
   the program: rounded shapes melted together, with 17 bones inside. The camera sees no elbow, so the forearm is a guess.

## How a match works

`src/match/match.ts` holds the rules and knows nothing about cameras or pictures. `scene.ts` joins it to the stage, `ghost.ts`
plays the ghost, and the questions are in `src/quiz/geography.ts`. Flags come from
[flag-icons](https://github.com/lipis/flag-icons) (MIT).

## How a quiz is made from a book

1. **Reading** (`src/study/read.ts`): the file is opened in the browser and never uploaded. pdf.js reads PDFs, fflate unzips e-books,
   Word files and slides, and Tesseract reads photos. They are downloaded only when somebody adds such a file.
2. **Asking** (`src/study/make.ts`): rules, not AI. It looks for lists of words with their meaning, sentences that say what something
   is, years, amounts, and the names and ideas the text keeps coming back to. Wrong answers are other words of the same kind from
   the same text, and the sentence itself is shown afterwards as the reason.
3. **Checking** (`src/study/panel.ts`): rules make mistakes, so the player reads and corrects the questions before playing.
4. **Better questions** (`src/study/draft.ts`): players who use an AI chat can copy a ready request, send it there themselves and paste
   the answer back.

Quizzes stay in the browser (`src/study/shelf.ts`). In a room, friends receive the name and the questions of the match, not the book.

## How playing together works

1. **Meeting** (`src/net/peer.ts`): the room code is looked up at PeerJS, a free service that introduces two computers to each
   other. After that they talk directly. If a network blocks that, the messages go through free public
   servers instead (`src/net/relay.ts`, over MQTT), locked with a key made from the room code.
2. **One referee** (`src/net/room.ts`): the computer that created the room runs the match, keeps the scores and tells the
   others what to show. Someone who drops out can come back with the same code and keeps their score.
3. **A fair buzz** (`src/net/friendMatch.ts`): each computer times its own player, from the moment the button came on *there*.
   The referee waits 0.4 seconds for everyone's time and the shortest wins, so a slow connection does not cost the point.

4. **Friends on the stage** (`src/net/live.ts`, `src/stage/contestant.ts`): about ten times a second each computer sends where its
   player's hands, fingers, pressed buttons and blocks are. The others draw that player's character doing the same, in a circle
   under the round screen (`src/stage/stage.ts`). Nobody downloads a model: every character is built from simple shapes in code.
5. **Fur** (`src/stage/fur.ts`): the skin is drawn up to 16 times, each copy a little further out, keeping only small dots that get
   thinner towards the tips. Together the dots look like hairs. When a computer is slow, `src/stage/furPace.ts` draws fewer copies.

No camera pictures are sent to friends. `tests/browser/two.html` shows two players side by side.

## Checking it

`npm test` includes measurements taken from photos of real hands (`tests/realHands.ts`). The **hand test** (`src/goNoGo.ts`, open the page with `?handtest`): 20 slams, 20 blocks and two calm minutes, to check that the controls are reliable.

## Credits and AI use

Built with Claude Code (Anthropic), which wrote the code, tests and design document from the owner's idea and decisions.

Music: "Kid Games Music Comedy Situation Soundtrack Play Arcade" by chakong, chosen by the owner, who also chose the two button sounds.

Three.js (MIT), PeerJS (MIT), MQTT.js (MIT), pdf.js (Apache 2.0), fflate (MIT), Tesseract.js and its English and Spanish data (Apache 2.0), qrcode-generator (MIT), MediaPipe Tasks Vision (Apache 2.0), Vite and Vitest (MIT), fonts Bowlby One and Atkinson Hyperlegible Next
(SIL Open Font License).

## Rights

Copyright (c) 2026 ventaritravell. All rights reserved. The code is here to be read and judged, not reused: see [LICENSE](LICENSE).
