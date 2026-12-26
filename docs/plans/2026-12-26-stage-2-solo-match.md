# Stage 2: Solo Match Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One player warms up, slams to start, and plays 8 maths questions against a ghost, entirely by hand.

**Architecture:** `Match` is a pure rule engine for 1 to 4 players: it receives buzzes, answers, skips and the time, and exposes a view. Stage 3 will run the same engine in the room creator's browser. A `Ghost` plays through the same inputs as a person. `MatchScene` joins the engine to the 3D world and the page.

**Spec:** `docs/2026-12-26-study-slam-design.md`

## Global Constraints

- 8 questions. Read, then answers and buzzer appear together. 15 s to buzz.
- 8 s to answer a pick question. Right +100, steal +50, follow-up +50. Wrong answers lose nothing.
- One steal between the others. Early slam is ignored and locks that player for 0.5 s.
- Shortest reaction wins, not first arrival.
- Teach moments: at most 3 a match, 20 s, need someone who got it right. Alone: explanation, then the follow-up.
- Ghost: saved result on this computer, else a built-in pace.
- English and Spanish everywhere, including decimals (0.5 / 0,5) and prices (€30 / 30 €).

## Decisions

- Sort questions get 15 s, not 8: moving four blocks by hand in 8 s is not realistic. *(Differs from the spec.)*
- The buzzer sinks and the answer place rises where it was, so the hand does not travel far.
- A held block sits just above the fist, and that is also where it drops.
- A full sort is accepted 1 s after the last change, so it can be corrected.
- The hand test moves to `?handtest`; it is a tool, not part of the game.

## Review Focus

1. A press that arrives late but happened first wins (camera delay, keyboard delay).
2. Time runs out while a block is in the hand.
3. Switching language in the middle of a question keeps the same answer order.
4. Losing the camera mid-match gives a clear way back.
5. Saved ghost data that is missing, old or damaged never stops a match.

### Task 0: Finger signs (asked for by the owner on December 26)
**Files:** `src/hands/signs.ts`, `src/hands/gestures.ts`, `src/stage/realHand.ts` (was `glove.ts`); test `tests/signs.test.ts`
- [x] Each finger tracked on its own; the glove copies them. Signs: 1, 2, 3, 4 fingers and thumbs up, held for a moment. Pointing with one finger must not count as a fist

### Task 0b: Hands that move like yours (asked for by the owner on December 26)
**Files:** `src/hands/pose.ts`, `src/hands/both.ts`, `src/stage/handShape.ts`, `src/stage/realHand.ts`, `src/character.ts`, `src/characterPanel.ts`, `src/input/dwell.ts`; tests of the same names
- [x] Every finger joint and the wrist follow the camera. Both hands and arms, each on its own
- [x] Cartoon hand after the owner's two pictures, with a glove and without
- [x] Choose your character: hand, colour, clothes, object. Picked by holding a hand over a button; remembered on this computer

### Task 1: Rules
**Files:** `src/match/match.ts`, `src/match/ghost.ts`, `src/quiz/types.ts`, `src/quiz/prepare.ts`; tests `tests/match.test.ts`, `tests/ghost.test.ts`
- [x] Failing tests, implement, pass, commit

### Task 2: Maths questions
**Files:** `src/quiz/maths.ts`; test `tests/quiz.test.ts` (works out every answer independently)
- [x] 12 pick and 4 sort questions with explanation and follow-up, both languages

### Task 3: Blocks, answer places and match screen
**Files:** `src/stage/layout.ts`, `src/stage/stage.ts`, `src/match/scene.ts`, `src/main.ts`, `src/style.css`, `src/i18n.ts`; test `tests/layout.test.ts`
- [x] Labelled blocks, several answer places, swapping, screen, end summary
- [ ] Full match in the browser with mouse and with the drawn hand; independent review

## Review (December 26)
A fresh reviewer read the whole branch: 1 critical and 6 important findings, all fixed; the testable ones have a test that failed first. Changes to the rules that came from it:
- Fingers already up when your turn begins count from that moment. In a follow-up they must be made again, so nobody answers unread.
- A finger that is moving (faster than one hand length a second) is pointing, not a sign.
- A full row still counts when time runs out in its last second.
- "Worth another look" lists every question the player did not get right, also those the ghost took.
- After the hand was out of view, a slam needs a second picture. Google's tracker can invent one last hand lower down.
