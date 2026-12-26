# Study Slam: design

"Study Slam" is a working title. Entry for Cosmo Hacks 2026 (theme: Tech for Student & Community Life).
Items marked **[proposal]** were filled in by Claude, not requested by the project owner.

## Why

Kids try to study together on calls and get distracted. Kids studying alone drift into videogames.
They already do both things, so this game joins them: a video call with friends that *is* a videogame
that *is* studying, where friends teach each other.

Evidence for the pitch: OECD PISA 2025 reports that between 2015 and 2025, across OECD countries, maths fell 22
points (about one year of learning) and reading 28 points (about a year and a half).
Never claim that calls or videogames caused this.
Source: https://oecd.org/en/about/news/press-releases/2026/09/pisa-2025-students-reading-and-mathematics-performance-declined-sharply-across-the-oecd.html

## What the owner asked for

- An online game that runs in the web browser, opened from a link.
- The camera follows hand and arm movements, and detects each finger so players can make signs (added December 26).
- With your hands you move things and click buttons, including a big red buzzer.
- You play with friends; it is a 3D learning quiz in the style of a TV buzzer show.
- Friends vote to pick the quiz.

## Goals

1. Two friends in different homes go from opening a link to the first question in under 2 minutes.
2. Hands alone are enough to play a full match after joining.
3. The faster player wins the buzz, whatever their internet speed.
4. Each match includes at least one chance for a friend to explain an answer, when someone misses.
5. It films well in a 2 to 3 minute demo.

## Non-goals

Matchmaking with strangers, accounts, leaderboards, phones and tablets, more than 4 players, teacher
dashboards, AI-written questions, recording calls, cheat-proofing between friends.

## Anti-goals

- A normal quiz with a hand cursor on top. Hands must be the fun part.
- Copying Buzz!: no reuse of its name, characters, sounds or look.
- Any route by which a stranger can see a child.
- Shaming the player who misses.

## Approaches considered

| Approach | Trade-off | Result |
|---|---|---|
| Call inside the game | No second app to drift to, best demo; more work, needs a relay for some networks | **Picked by owner** |
| Game beside Discord/Zoom | Simpler; distracting app stays open, webcam conflicts | Rejected |
| One shared laptop | Fair buzzing for free; does not serve friends in different homes | Rejected |

## Players and languages [proposal]

Ages 11 to 14, 2 to 4 friends, or one alone. Laptop or desktop, current Chrome or Edge, with webcam.
Interface and built-in quizzes in English and Spanish. The host's language sets the quiz language for the
room; each player chooses their own interface language.

## What players see and do

### 1. Join
Type a nickname, pick a colour, then "Create room" or enter a friend's 6-character code (or open an invite link).
The page explains camera use before the browser asks permission. This is the only step that uses mouse and keyboard.

### 2. Warm-up (about 15 seconds)
Learn three moves on practice objects. This also checks light and distance.

| Move | Gesture | Result |
|---|---|---|
| Point | Move open hand | 3D hand and arm follow, every joint and the wrist |
| Grab | Close fist, open to release | Picks up, carries and drops things |
| Slam | Fast downward hand movement over a button | Presses buttons and the buzzer |
| Signs | Hold up 1 to 4 fingers, or a thumbs up, for a moment | Picks that answer; thumbs up continues |

Both hands play, each on its own (changed December 26 at the owner's request). "Change character", under the
language button on the first screen only, opens an optional screen: cartoon hand with or without a glove, colour, clothes and an object. The arm is drawn from the player's shoulder position
on the stage to the tracked hand; a separate body-tracking model is not used **[proposal]**, for speed.

### 3. Vote
Four quiz cards stand on the stage: three packs and "Our homework". Each player grabs their coloured token and drops
it on a card. Votes are visible and can be moved for 15 seconds, or until everyone has voted and 3 seconds pass.
Most votes wins; a wheel picks at random between tied cards. No votes: random pack. "Our homework" is available only
if someone in the room has saved questions; if several have, the host's set is used, then the earliest joiner's.

### 4. Match: 8 questions [proposal], about 8 minutes
1. The question shows on the big screen for reading, then answers appear and buzzers light up together.
2. First to slam gets 12 seconds to answer (15 for sort questions, which need several moves). Two kinds of question:
   - **Pick:** press one of the four coloured buttons on the table to choose, then the big red one to send. The choice can change until it is sent.
   - **Sort:** put 3 or 4 blocks in the right order (dates, sizes, steps).
3. Right: +100. Wrong or out of time: no points lost, and the others get one steal attempt
   between them: the fastest buzz answers for +50. If the steal also fails, the question ends.
4. Nobody buzzes in 15 seconds: the answer is shown with its one-line explanation.
5. **Teach moment:** if someone missed and someone else got it right, the one who got it right has 20 seconds to
   explain aloud, with the written explanation on screen as help. Either player can skip it with a slam.
   Then the learner alone gets the question's follow-up. If right, learner and teacher each get +50. At most three teach
   moments a match, so it keeps moving. Because there is only one steal,
   there is never more than one learner. If nobody got it right, show the explanation only.

### 5. End
Podium, scores, a "best teacher" award, and a list of missed questions with explanations. Slam to rematch (returns to
the vote) or leave.

### Playing alone
Same show, no call. The player races a ghost: buzz times and results saved on this computer from an earlier match with
friends on the same quiz, or their own previous run, or a built-in pace if neither exists. A miss shows the explanation
and then the follow-up for +50.

### Helping people stay in the game [proposal]
Full screen by default. If someone leaves the tab, their podium light dims and friends see "away"; no points lost.

## Quizzes

- The game now opens with a Geography pack (26 questions: flags, countries, capitals, the map). Maths (fractions and
  percentages) is written but not shown. First idea: three built-in packs of 16 questions in both languages: Maths, Science (the human body and
  space), World (geography and history). Each question has: kind, text, answers, one-line explanation, one follow-up.
- Claude drafts the questions alongside stages 2 to 4 and checks facts against a listed source. The owner reads the
  final English and Spanish text by January 11 **[proposal]**.
- "Our homework": a simple form for pick questions, 4 to 20 per set, saved on that computer. Explanation and follow-up
  are optional. Without a follow-up, the same question is asked again with its answers shuffled. With fewer than 8, the
  match uses all of them.

## Look

3D game-show stage at night: deep blue, teal #43B3AF and sand #EBD989, glow, halftone, grain and poster lettering
(the owner's known taste); red is kept for the buzzers. Friends' live video sits on screens above their podiums. Simple built
shapes rather than downloaded models. Original sounds or openly licensed ones, credited.

## How it is made (Claude's calls)

- TypeScript, Vite, Three.js for 3D, MediaPipe Hand Landmarker for hands, running on the player's own computer.
- WebRTC directly between players for video, voice and game messages. PeerJS for introducing players to each other.
- The room creator's browser is the referee: it holds game state, scores and timers, and sends state to the others.
- A relay (TURN) for networks that block direct connections. Its temporary passwords come from one tiny cloud function,
  so no secret is in the public code. The owner creates any account needed,
  by January 6, on a free plan only with no card charges; the provider is chosen in the build plan. Without a relay, the game still works on
  most networks and says plainly when two players cannot connect.
- Static site on GitHub Pages; public GitHub repository in the owner's name.

### Fair buzzing
Clocks are aligned when joining. The referee schedules each reveal slightly in the future, so everyone sees it
together. Each browser measures its own player's time from its own reveal to the slam. After the first buzz arrives, the
referee waits 400 ms for others, then the shortest time wins. A slam before the reveal is ignored and locks that player
out for half a second.

Hands and keys compete on equal terms **[proposal]**: a slam is timed from the camera frame where the hand crosses the
button, not from when the computer finishes processing it. A key press gets a fixed added delay, starting at 250 ms and
tuned in stage 1 by comparing the same person using both.

### When things go wrong
| Case | Behaviour |
|---|---|
| Camera refused or missing, poor light, or cannot use gestures | Mouse and keyboard play everything; Space is the buzzer |
| Hand lost | Glove fades with a "show your hand" hint; a held block returns to its place |
| Slow computer | Lower 3D quality first, then friends' video quality; hand tracking last |
| Friend drops | Match continues; they can rejoin by code and keep their score |
| Room creator drops | Match ends with current scores and an invitation to make a new room |
| Only one player left | Offer to finish alone |
| Room full or wrong code | Clear message, no video shared |

### Privacy and safety
Private codes only; the creator approves each person before any video is shared, and can remove someone. No accounts, no
recording, no analytics. Hand tracking stays on the computer. The tracking library reports usage statistics to
Google by default; the page's security policy blocks that address. Video goes directly to friends, or encrypted through the
relay. Mute and camera-off are always visible; camera-off hides video from friends while tracking still works.
The join page says that friends in a direct call can technically see each other's network address.
It also asks players under 14 to get a parent's OK, with one tick box before the camera starts **[proposal]**. This is a
sensible step for a hackathon demo, not a legal check; a wider public launch would need proper advice on children's consent.

## Testing

- Automated: scoring, voting and ties, buzz order, question flow, teach moment limits, quiz data checks, gesture
  recognition from recorded hand positions.
- Two browsers on one computer play a full match with simulated hands.
- By hand: real webcam in good and poor light; two different homes; 3 or 4 players; one session with real kids if the owner
  can arrange it with parents' agreement.
- Target: 30 frames per second on an ordinary laptop with two players.

## Build order (a working game at each stage)

1. Hands: glove, grab, slam. Go/no-go check with the owner's webcam, in normal room light: at least 18 of 20 slams and
   18 of 20 grab-and-drops work, and no more than 1 accidental slam in 2 minutes. If slam fails, use "push the open
   hand onto the button and hold for a moment"; if grab fails, use pinch. Spend at most 2 extra days, then take the fallback.
2. Full solo match with one pack.
3. Online rooms, voting and fair buzzing, without video.
4. Voice and video on podiums, relay, approval.
5. Remaining packs, homework form, Spanish, sound, polish.
6. README, demo video, Devpost text. Features freeze January 14, 2027.

If time runs short, cut in this order: ghosts from friends, sort questions, fourth player. Never cut: hands, online play,
voting, teach moment.

## Hackathon requirements

- Submit by January 18, 2027, 4:00 PM CST (11:00 PM GMT+1). The build window opened
  December 19, 2026, 10:00 AM CST, so work can start now. All work must be visible in commits.
- Public repository; 2 to 3 minute video that states the division at the start.
- Disclose AI use, credit libraries and assets. The owner must be able to explain the code, so each part gets a
  plain-language explanation in the README.

## Left to the builder

File structure, exact thresholds for gestures, stage geometry, animation, sound choices, message format, test tools.
