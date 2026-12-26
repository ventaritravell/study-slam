import { describe, expect, it } from 'vitest';
import { DEFAULT } from '../src/character';
import { poseFromCurls } from '../src/hands/pose';
import { NO_HAND } from '../src/hands/types';
import { Outbox, pack, tidyPacket, unpack, type Live } from '../src/net/live';
import { FriendRoom, HostRoom, type Link } from '../src/net/room';

const table = (more: Partial<Live> = {}): Live => ({ hands: [NO_HAND, NO_HAND], pads: 0, chosen: 0, blocks: [], hits: [], ...more });
const over = (live: Live) => unpack(tidyPacket(JSON.parse(JSON.stringify(pack(live))))!);

describe('what friends see of a table', () => {
  it('keeps every joint, the buttons, the blocks and the presses', () => {
    const pose = { ...poseFromCurls([0, 0.3, 1, 0.2, 0.9]), left: true };
    const got = over(table({ hands: [{ ...NO_HAND, visible: true, x: 0.123, y: 0.8, pose }, NO_HAND], pads: 4, chosen: 2, blocks: [{ x: 0.2, y: 0.44 }], hits: [2, 0] }));
    expect(got).toMatchObject({ pads: 4, chosen: 2, blocks: [{ x: 0.2, y: 0.44 }], hits: [2, 0] });
    expect(got.hands[0]).toMatchObject({ visible: true, x: 0.123, y: 0.8, pose: { left: true } });
    expect(got.hands[1].visible).toBe(false);
    const flat = (p: typeof pose) => [...p.palm, ...p.fingers.flat(), ...p.thumb.flat(), ...p.touch];
    flat(got.hands[0].pose!).forEach((n, i) => expect(n).toBeCloseTo(flat(pose)[i], 1));
  });
  it('shows a mouse player too', () => {
    const got = over(table({ hands: [{ ...NO_HAND, visible: true, x: 0.5, y: 0.7, fingers: [1, 0, 1, 1, 1] }, NO_HAND] }));
    expect(got.hands[0]).toMatchObject({ visible: true, fingers: [1, 0, 1, 1, 1], pose: null });
  });
  it('is small', () => {
    const hand = { ...NO_HAND, visible: true, pose: poseFromCurls([0.5, 0.3, 1, 0.2, 0.9]) };
    expect(JSON.stringify(pack(table({ hands: [hand, hand] }))).length).toBeLessThan(500);
  });
  it.each([null, 7, {}, { hands: [[1]] }, { ...pack(table()), hands: [Array(36).fill('x')] }, { ...pack(table()), hits: [1e9] }, { ...pack(table()), blocks: Array(500).fill([1, 1]) },
    { ...pack(table()), pads: null }, { ...pack(table()), hits: [null] }])('ignores nonsense: %j', (raw) => expect(tidyPacket(raw)).toBeNull());
});

describe('sending it', () => {
  const link = (more: Partial<Link> = {}): Link => ({ send() {}, close() {}, onMessage() {}, onClose() {}, ...more });
  const at = (x: number, hits: number[] = []) => pack(table({ hands: [{ ...NO_HAND, visible: true, x }, NO_HAND], hits }));
  it('sends the newest, not too often, and never loses a press', () => {
    const [box, sent] = [new Outbox(), [] as ReturnType<typeof at>[]];
    for (let t = 0; t < 1000; t += 16) {
      box.put('p1', at(t / 1000, t === 320 ? [3] : t === 336 ? [0] : []));
      box.flush(t, link(), (_, p) => sent.push(p));
    }
    expect(sent.length).toBeLessThan(14);
    expect(sent.length).toBeGreaterThan(9);
    expect(sent.flatMap((p) => p.hits)).toEqual([3, 0]);
  });
  it('sends nothing while nothing moves, and waits while the line is busy', () => {
    const [box, sent] = [new Outbox(), [] as unknown[]];
    let busy = true;
    const line = link({ busy: () => busy });
    for (let t = 0; t < 2000; t += 40) {
      if (t === 1000) { expect(sent).toEqual([]); busy = false; }
      box.put('p1', at(0.4));
      box.flush(t, line, (_, p) => sent.push(p));
    }
    expect(sent).toHaveLength(1);
  });
});

describe('in a room', () => {
  const setUp = () => {
    let t = 0;
    const seen: Record<string, [string, Live][]> = { Lola: [], Max: [], Ana: [] };
    const events = (name: string) => ({ changed() {}, started() {}, lost() {}, seen: (id: string, live: Live) => void seen[name].push([id, live]) });
    const host = new HostRoom('Lola', events('Lola'), () => t, { ...DEFAULT, skin: 3 });
    const join = (name: string, look = DEFAULT) => {
      const [a, b]: Link[] = [0, 1].map(() => ({ send() {}, close() {}, onMessage() {}, onClose() {} }));
      a.send = (m) => b.onMessage(m);
      b.send = (m) => a.onMessage(m);
      host.accept(a);
      return Object.assign(new FriendRoom(name, name, b, events(name), () => t, look), { line: b });
    };
    const [max, ana] = [join('Max', { ...DEFAULT, clothes: 'space' }), join('Ana')];
    const run = () => { for (let i = 0; i < 5; i++) { t += 40; host.tick(); max.tick(); ana.tick(); } };
    return { host, max, ana, seen, run };
  };
  it('everyone sees everyone else, but not themselves', () => {
    const { host, max, seen, run } = setUp();
    max.show(table({ hits: [2] }));
    host.show(table({ hits: [0] }));
    run();
    expect(seen.Lola.map(([id, l]) => [id, l.hits])).toEqual([['p2', [2]]]);
    expect(seen.Ana.map(([id, l]) => [id, l.hits]).sort()).toEqual([['p1', [0]], ['p2', [2]]]);
    expect(seen.Max.map(([id]) => id)).toEqual(['p1']);
  });
  it('nobody can pass for somebody else, or send nonsense on', () => {
    const { max, seen, run } = setUp();
    max.line.send(JSON.stringify({ type: 'live', id: 'p1', live: pack(table({ hits: [1] })) }));
    max.line.send(JSON.stringify({ type: 'live', live: { hands: 'x' } }));
    run();
    expect(seen.Ana.map(([id]) => id)).toEqual(['p2']);
  });
  it('shows friends the character each one chose', () => {
    const { host, ana } = setUp();
    expect(ana.members.map((m) => [m.look.skin, m.look.clothes])).toEqual([[3, 'stripes'], [0, 'space'], [0, 'stripes']]);
    expect(host.members[1].look.clothes).toBe('space');
  });
});
