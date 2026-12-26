# Study Slam

A 3D quiz show you play with friends using your hands. Work in progress for Cosmo Hacks 2026.

Kids already hang out on calls and already play games. Study Slam puts the studying inside both.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5190 in Chrome or Edge.

`npm test` runs the tests, `npm run check` checks the types, `npm run build` makes the site.

## How the hand controls work

1. **Seeing the hand** (`src/input/camera.ts`): Google's MediaPipe finds 21 points on your hand in each webcam picture. This
   happens on your computer; no picture is sent anywhere. The model itself is downloaded from Google when you start.
   The library would also report usage statistics to Google; a rule in `index.html` blocks that.
2. **Understanding it** (`src/hands/gestures.ts`): the 21 points become three moves. Point follows the palm. Grab checks how
   close the fingertips are to the wrist. Slam checks for a drop of one hand length within 0.2 seconds, fast enough
   that lowering a tired arm does not count. Distances are measured
   in hand lengths, so sitting nearer or further away makes no difference.
3. **The rules** (`src/stage/layout.ts`): what a move does, such as pressing the buzzer or carrying a block.
4. **Drawing it** (`src/stage/stage.ts`, `glove.ts`): the 3D stage, made with Three.js.
5. **The hand test** (`src/goNoGo.ts`): 20 slams, 20 blocks and two calm minutes, to check that the controls are reliable.

## Credits and AI use

Built with Claude Code (Anthropic), which wrote the code, tests and design document from the owner's idea and decisions.

Three.js (MIT), MediaPipe Tasks Vision (Apache 2.0), Vite and Vitest (MIT), fonts Bowlby One and Atkinson Hyperlegible Next
(SIL Open Font License).
