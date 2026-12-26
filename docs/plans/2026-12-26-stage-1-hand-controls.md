# Stage 1: Hand Controls Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A web page where the webcam moves a 3D glove that can grab blocks and slam a buzzer, with a built-in go/no-go test.

**Architecture:** Pure gesture code turns hand landmarks into a `HandState`; it knows nothing of cameras or 3D. Input sources (webcam, mouse and keyboard) produce the same `HandState`. The 3D stage consumes `HandState` and reports what was pressed or dropped.

**Tech Stack:** TypeScript, Vite, Three.js, MediaPipe Tasks Vision (Hand Landmarker), Vitest.

**Spec:** `docs/2026-12-26-study-slam-design.md`

## Whole-project roadmap

Each later stage gets its own plan when it starts, because stage 1 can change the moves.

| Stage | Target | Done when |
|---|---|---|
| 1 Hand controls | Dec 29 | Go/no-go test passes on the owner's webcam |
| 2 Solo match, maths pack | Jan 2 | 8 questions, pick and sort, ghost, teach follow-up |
| 3 Rooms, voting, fair buzz | Jan 6 | Two browsers finish a match |
| 4 Voice, video, relay, approval | Jan 9 | Two homes finish a match with video |
| 5 Packs, homework, Spanish, sound, polish | Jan 13 | Owner has read all questions (by Jan 11) |
| 6 README, video, Devpost | Jan 17 | Submitted a day early; features frozen Jan 14 |

## Global Constraints

- Current desktop Chrome or Edge. Hand tracking runs on the player's computer; no frame leaves it.
- Moves: point = open hand moves glove; grab = fist, open to release; slam = fast downward movement over a button.
- A slam is timed from the camera frame, not from when processing ends. A key press gets +250 ms.
- Hand lost: glove fades with a "show your hand" hint; a held block returns to its place.
- Either hand works; one is active at a time.
- Colours: deep blue, teal #43B3AF, sand #EBD989; red only for buzzers. No Buzz! names or likeness.
- All on-screen text in English and Spanish.
- Target 30 frames per second.
- Pass bar: 18 of 20 slams, 18 of 20 grab-and-drops, at most 1 accidental slam in 2 minutes.

## Review Focus

1. Fast slams blur and the tracker loses the hand mid-swing: the slam still counts (Task 1).
2. Hand near or far from the camera: same gesture, same result, because distances are in hand sizes (Task 1).
3. Quickly lowering or relaxing the hand slowly is not a slam (Task 1).
4. A second hand or person appears: control stays with the hand already in use (Task 1).
5. Camera refused, missing or already in use by another app: clear message and mouse play works (Task 3).

### Task 1: Gesture recognition

**Files:** Create `package.json`, `tsconfig.json`, `index.html`, `src/hands/types.ts`, `src/hands/gestures.ts`, `src/hands/smoothing.ts`; Test `tests/gestures.test.ts`, `tests/fakeHand.ts`

**Interfaces (produces):**
```ts
type Point = { x: number; y: number; z: number }
type Hand = { image: Point[]; world: Point[] }         // 21 points each; image is mirrored, 0..1, y down
type HandFrame = { t: number; aspect: number; hands: Hand[] }   // t in ms, camera capture time
type Slam = { t: number; x: number }                   // when and where the swing happened, x 0..1
type HandState = { visible: boolean; x: number; y: number; curl: number; grabbing: boolean; slam: Slam | null }
class GestureTracker { update(frame: HandFrame): HandState }
class OneEuro { filter(value: number, tMs: number): number; reset(): void }
```

- [ ] Write failing tests, using a synthetic hand at 30 frames per second:
  - open hand is not grabbing; fist is grabbing after 2 frames; half-closed hand does not flicker
  - swing down of 2 hand sizes in 150 ms gives exactly one slam, stamped within the swing
  - same swing with a hand half the size also gives one slam
  - 2 hand sizes down over 1 s gives none; fast sideways and fast upward give none
  - hand lost after two fast downward frames gives one slam
  - two swings with a lift between give two slams; one long swing gives one
  - hand lost for under 300 ms stays visible; longer makes it invisible and not grabbing
  - a second, larger hand appearing does not take control
- [ ] Run `npx vitest run`; expect failures for missing modules
- [ ] Implement. Curl compares fingertip-to-wrist with knuckle-to-wrist distance on world points. Grab and release use separate thresholds. Slam uses raw, unsmoothed palm positions
- [ ] Run tests; expect all pass. Commit

### Task 2: Practice stage

**Files:** Create `src/stage/stage.ts`, `src/stage/glove.ts`, `src/stage/layout.ts`, `src/i18n.ts`, `src/style.css`; Test `tests/layout.test.ts`, `tests/i18n.test.ts`

**Interfaces (produces):**
```ts
type StageEvent = { type: 'press'; t: number } | { type: 'grab'; id: string } | { type: 'drop'; id: string; inSlot: boolean }
class PracticeWorld { update(hand: HandState): StageEvent[]; placeBlock(id: string, x: number, y: number): void }   // layout.ts, no 3D
class Stage { constructor(canvas: HTMLCanvasElement); render(world: PracticeWorld, hand: HandState, tMs: number): void }
function t(key: Key, lang: 'en' | 'es'): string
```

- [ ] Write failing tests: slam above the buzzer presses it; slam to the side does not; slam while carrying does not; closing a fist on a block grabs it, closing away then moving over it does not; opening over the slot drops it in; opening elsewhere or losing the hand returns it home; both languages have every key
- [ ] Implement `PracticeWorld`, then the 3D stage with glove, arm, buzzer, blocks and slot
- [ ] Run tests; expect pass. Commit

### Task 3: Camera and mouse input

**Files:** Create `src/input/camera.ts`, `src/input/mouse.ts`, `src/main.ts`; Test `tests/mouse.test.ts`, `tests/cameraErrors.test.ts`

**Interfaces (produces):**
```ts
type CameraProblem = 'refused' | 'missing' | 'busy' | 'unknown'
function cameraProblem(error: unknown): CameraProblem
class CameraInput { start(onFrame: (f: HandFrame) => void): Promise<void>; stop(): void }
class MouseInput { state(): HandState }     // mouse button = grab, Space = slam, stamped +250 ms
```

- [ ] Write failing tests for each browser error name and for the Space delay, including held-key repeat giving one slam
- [ ] Implement; frame time comes from `requestVideoFrameCallback` `captureTime`, falling back to now
- [ ] Run tests; expect pass. Commit

### Task 4: Go/no-go test

**Files:** Create `src/goNoGo.ts`; Modify `src/main.ts`; Test `tests/goNoGo.test.ts`

**Interfaces (produces):**
```ts
class GoNoGo { start(tMs: number): void; update(tMs: number, events: StageEvent[], slammed: boolean): void; readonly view: GoNoGoView }
type GoNoGoView = { step: 'slams' | 'grabs' | 'calm' | 'done'; round: number; slams: number; grabs: number; accidents: number; passed: boolean }
```

- [ ] Write failing tests: 20 slam prompts of up to 3 s, 20 block prompts of up to 8 s, 120 s calm part; 18/18/1 passes; 17 slams, 17 grabs or 2 accidents fails
- [ ] Implement and show progress and results on screen
- [ ] Run tests, type check and production build; play it with the mouse in a browser. Commit
- [x] Owner ran the test with their webcam on December 26: "the hand things work"
