import { unlockSound } from "../../sound/play";

type Props = {
  name: string;
  seconds: number;
  onStart: () => void;
};

export const Handoff = ({ name, seconds, onStart }: Props) => {
  const handleStart = () => {
    unlockSound();
    onStart();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-k-light-white p-4">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border-4 border-k-brown bg-k-white text-center shadow-2xl">
        <h1 className="bg-k-red px-4 py-6 text-2xl font-black text-k-yellow">
          {name || "きみ"}の ばん
        </h1>
        <div className="p-8">
          <img
            src="/image/otoshidama.png"
            alt=""
            className="mx-auto h-56 w-56 -rotate-12"
          />
          <p className="my-6 text-xl leading-relaxed font-bold text-k-light-black">
            {seconds}びょうかん
            <br />
            ポチぶくろを たたいてね！
          </p>
          <button
            onClick={handleStart}
            className="w-full rounded-2xl bg-k-red py-5 text-2xl font-black tracking-[0.3em] text-k-yellow shadow-lg transition-all hover:bg-k-dark-red active:scale-95"
          >
            はじめる
          </button>
        </div>
      </div>
    </div>
  );
};
