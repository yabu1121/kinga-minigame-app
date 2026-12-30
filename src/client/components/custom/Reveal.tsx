import { useEffect, useState, type CSSProperties } from "react";
import { HoldButton } from "./HoldButton";

const SUSPENSE_MS = 2500;
const CONFETTI_COLORS = ["#ffd700", "#fffafa", "#6b8e23", "#ff9eb5"];

const createConfetti = () =>
  Array.from({ length: 40 }, (_, index) => ({
    left: `${Math.random() * 100}%`,
    backgroundColor: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    animationDelay: `${Math.random() * 1.5}s`,
    animationDuration: `${2 + Math.random() * 2}s`,
  }));

type Props = {
  name: string;
  taps: number;
  amount: number;
  onNext: () => void;
};

export const Reveal = ({ name, taps, amount, onNext }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [confetti] = useState<CSSProperties[]>(createConfetti);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), SUSPENSE_MS);
    return () => clearTimeout(timer);
  }, []);

  const owner = name || "きみ";

  if (!isOpen) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-10 bg-k-red p-6 text-center font-black text-k-white">
        <p className="text-3xl leading-relaxed">
          <span className="text-k-yellow">{owner}</span>の
          <br />
          おとしだまは…
        </p>
        <img
          src="/image/otoshidama.png"
          alt=""
          className="animate-shake h-72 w-72"
        />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center gap-8 overflow-hidden bg-k-red p-6 text-center font-black text-k-white">
      {amount > 0 && (
        <>
          <div className="sunburst absolute top-1/2 left-1/2 h-[200vmax] w-[200vmax]" />
          {confetti.map((style, index) => (
            <span
              key={index}
              className="animate-confetti absolute -top-6 h-5 w-3"
              style={style}
            />
          ))}
        </>
      )}
      <p className="relative text-3xl">
        <span className="text-k-yellow">{owner}</span>の おとしだま
      </p>
      <p className="animate-pop relative w-full max-w-sm rounded-3xl border-8 border-k-yellow bg-k-white py-10 text-k-red">
        <span className="text-[min(15vw,5rem)]">{amount.toLocaleString()}</span>
        <span className="ml-1 text-3xl">えん</span>
      </p>
      <p className="relative text-[min(6vw,1.75rem)] leading-relaxed">
        {amount > 0 ? (
          <>
            {taps}かい たたいたよ！
            <br />
            おめでとう！
          </>
        ) : (
          <>
            1かいも たたかなかったね
            <br />
            つぎは たたいてみよう！
          </>
        )}
      </p>
      <div className="relative">
        <HoldButton label="おとなの人が長押し → 次の子へ" onHold={onNext} />
      </div>
    </div>
  );
};
