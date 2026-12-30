import { useSoundStore } from "~/store/useSoundStore";
import type { Note } from "./sounds";

let output: { context: AudioContext; destination: AudioNode } | undefined;

const unlockSound = () => {
  if (!output) {
    const context = new AudioContext();
    // 連打で音が重なっても割れないように、大きい音を抑える
    const limiter = context.createDynamicsCompressor();
    limiter.connect(context.destination);
    output = { context, destination: limiter };
  }
  void output.context.resume();
};

// ブラウザは、画面を押したときにしか音を許可しない。
// どの画面から遊び始めても鳴るように、画面のどこを押しても許可をもらう
export const unlockSoundOnClick = () => {
  document.addEventListener("click", unlockSound, { capture: true });
};

export const playSound = (notes: Note[]) => {
  if (!output || !useSoundStore.getState().isOn) return;
  const { context, destination } = output;

  for (const { at, type, from, to, duration, volume } of notes) {
    const start = context.currentTime + at;
    const end = start + duration;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, start);
    oscillator.frequency.exponentialRampToValueAtTime(to, end);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, end);
    oscillator.connect(gain).connect(destination);
    oscillator.start(start);
    oscillator.stop(end);
  }
};
