import { describe, expect, it, vi } from 'vitest';
import { SERVERS, dial, listen, type Board } from '../src/net/relay';
import type { Link } from '../src/net/room';

/** A public board in memory. It says everything twice, as two servers do, and lets anyone read along. */
function publicBoard() {
  const ears: { topic: string; hear: (bytes: Uint8Array<ArrayBuffer>) => void }[] = [];
  const seen: { topic: string; bytes: Uint8Array }[] = [];
  const open = (): Board => {
    const mine: typeof ears = [];
    return {
      publish: (topic, bytes) => {
        seen.push({ topic, bytes });
        for (let twice = 0; twice < 2; twice++) for (const ear of [...ears]) if (ear.topic === topic) setTimeout(() => ear.hear(bytes), twice * 3);
      },
      subscribe: async (topic, hear) => void [ears, mine].forEach((list) => list.push({ topic, hear })),
      close: () => mine.forEach((m) => ears.splice(ears.findIndex((e) => e.hear === m.hear), 1)),
    };
  };
  return { open, seen };
}
const pair = async (code = 'ABC234') => {
  const board = publicBoard();
  const arrived: Link[] = [];
  const room = await listen(code, (link) => arrived.push(link), board.open());
  const friend = await dial(code, 1000, board.open());
  return { ...board, arrived, room, friend };
};
const heard = (link: Link) => {
  const list: unknown[] = [];
  link.onMessage = (m) => list.push(m);
  return list;
};

describe('the way round', () => {
  it('brings a friend in once and carries messages both ways, in order and once each', async () => {
    const { arrived, friend } = await pair();
    expect(arrived).toHaveLength(1);
    const [host, guest] = [heard(arrived[0]), heard(friend.link)];
    for (let i = 0; i < 20; i++) {
      friend.link.send(`to host ${i}`);
      arrived[0].send(`to friend ${i}`);
    }
    await vi.waitFor(() => expect([host.length, guest.length]).toEqual([20, 20]));
    await new Promise((r) => setTimeout(r, 30));
    expect(host).toEqual(Array.from({ length: 20 }, (_, i) => `to host ${i}`));
    expect(guest).toEqual(Array.from({ length: 20 }, (_, i) => `to friend ${i}`));
  });
  it('keeps what is said before anyone listens', async () => {
    const { arrived, friend } = await pair();
    friend.link.send('hello');
    await new Promise((r) => setTimeout(r, 40));
    expect(heard(arrived[0])).toEqual(['hello']);
  });
  it('keeps two friends apart', async () => {
    const { open, arrived, friend } = await pair();
    const second = await dial('ABC234', 1000, open());
    const [one, two] = [heard(friend.link), heard(second.link)];
    arrived[1].send('for the second');
    await vi.waitFor(() => expect(two).toEqual(['for the second']));
    expect(one).toEqual([]);
  });
  it('tells the other side when someone leaves', async () => {
    const { arrived, friend } = await pair();
    const gone = vi.fn();
    arrived[0].onClose = gone;
    friend.close();
    await vi.waitFor(() => expect(gone).toHaveBeenCalledTimes(1));
  });
  it('tells friends when the room closes', async () => {
    const { room, friend } = await pair();
    const gone = vi.fn();
    friend.link.onClose = gone;
    room.close();
    await vi.waitFor(() => expect(gone).toHaveBeenCalledTimes(1));
  });
  it('gives up when there is no such room', async () => {
    const { open } = await pair();
    await expect(dial('ZZZ999', 150, open())).rejects.toThrow();
  });
  it('shows strangers neither the words nor the room code', async () => {
    const { seen, friend } = await pair();
    friend.link.send('my name is Lola');
    await vi.waitFor(() => expect(seen.length).toBeGreaterThan(2));
    const all = seen.map(({ topic, bytes }) => topic + new TextDecoder().decode(bytes)).join();
    expect(all).not.toContain('Lola');
    expect(all).not.toContain('ABC234');
  });
});
it('the page is allowed to reach the public servers', async () => {
  const { default: page } = await import('../index.html?raw');
  for (const server of SERVERS) expect(page.match(/connect-src([^"]*)"/)![1]).toContain(new URL(server).origin);
});
