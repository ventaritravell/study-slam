import type { DataConnection, MediaConnection } from 'peerjs';
import { RoomError, meet, newCode, stay, within } from './peer';

const PREFIX = 'study-slam-cam-';

/** A phone that is sending its picture, as seen by the computer. */
export type Phone = { stream: MediaStream; close(): void; onClose: () => void };

/** The computer's side: waits for phones that know the code. */
export async function waitForPhone(arrive: (phone: Phone) => void): Promise<{ code: string }> {
  for (let tries = 0; ; tries++) {
    const code = newCode();
    try {
      const peer = await meet(PREFIX + code);
      stay(peer);
      const lines = new Map<string, DataConnection>();
      peer.on('connection', (line) => {
        lines.set(line.peer, line);
        line.on('close', () => lines.get(line.peer) === line && lines.delete(line.peer));
      });
      peer.on('call', (call) => {
        const line = lines.get(call.peer);
        if (!line) return call.close();
        const phone: Phone = {
          stream: new MediaStream(),
          close: () => {
            line.close(); // tells the phone straight away
            call.close();
          },
          onClose: () => {},
        };
        let here = false;
        call.on('stream', (stream) => {
          if (here) return; // said once for every track
          here = true;
          phone.stream = stream;
          arrive(phone);
        });
        line.on('close', () => phone.onClose());
        call.answer();
      });
      return { code };
    } catch (error) {
      if ((error as { type?: string }).type !== 'unavailable-id' || tries > 3) throw new RoomError('noConnection');
    }
  }
}

/** The phone's side: sends the picture to the computer that shows this code. */
export async function sendPicture(code: string, stream: MediaStream, onEnd: () => void) {
  try {
    const peer = await meet();
    const line = peer.connect(PREFIX + code, { reliable: true });
    let call: MediaConnection | undefined;
    await within(new Promise<void>((done, fail) => {
      line.once('open', () => done());
      line.once('error', fail);
      peer.once('error', fail);
    }), peer);
    call = peer.call(PREFIX + code, stream);
    peer.on('error', (error) => console.warn('Phone:', error.type));
    line.on('close', () => {
      peer.destroy();
      onEnd();
    });
    return {
      /** Sends another camera's picture instead. */
      swap: (track: MediaStreamTrack) => call.peerConnection.getSenders().find((s) => s.track?.kind === 'video')?.replaceTrack(track),
      close: () => {
        line.close();
        setTimeout(() => peer.destroy(), 300); // lets the goodbye out first
      },
    };
  } catch (error) {
    throw new RoomError((error as { type?: string }).type === 'peer-unavailable' ? 'phoneNoComputer' : 'noConnection');
  }
}
