type Props = {
  name: string;
  seconds: number;
  onStart: () => void;
};

export const Handoff = ({ name, seconds, onStart }: Props) => (
  <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-k-red p-6 text-center font-black text-k-white">
    <h1 className="text-[min(12vw,4rem)] leading-tight">
      <span className="text-k-yellow">{name || "きみ"}</span>の
      <br />
      ばんだよ！
    </h1>
    <img
      src="/image/otoshidama.png"
      alt=""
      className="animate-sway h-64 w-64"
    />
    <p className="text-2xl leading-relaxed">
      {seconds}びょうで いっぱい
      <br />
      たたいてね！
    </p>
    <button
      onClick={onStart}
      className="w-full max-w-xs rounded-full border-b-8 border-amber-500 bg-k-yellow py-5 text-3xl text-k-red active:translate-y-1 active:border-b-4"
    >
      はじめる
    </button>
  </div>
);
