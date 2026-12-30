import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";

type Coin = {
  id: number;
  x: number;
  y: number;
  flyX: string;
  flyY: string;
};

type Props = {
  seconds: number;
  onFinish: (taps: number) => void;
};

export const Tapping = ({ seconds, onFinish }: Props) => {
  const [countdown, setCountdown] = useState(3);
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [taps, setTaps] = useState(0);
  const [coins, setCoins] = useState<Coin[]>([]);
  const bagRef = useRef<HTMLImageElement>(null);
  const nextCoinId = useRef(0);

  const isReady = countdown > 0;
  const isFinished = timeLeft === 0;

  useEffect(() => {
    if (isFinished) return;
    const timer = setTimeout(() => {
      if (isReady) setCountdown(countdown - 1);
      else setTimeLeft(timeLeft - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [isReady, isFinished, countdown, timeLeft]);

  useEffect(() => {
    if (!isFinished) return;
    const timer = setTimeout(() => onFinish(taps), 1500);
    return () => clearTimeout(timer);
  }, [isFinished, taps, onFinish]);

  // 小さい手でも外さないように、画面のどこを叩いても数える
  const handleTap = (event: PointerEvent) => {
    if (isReady || isFinished) return;
    setTaps((prev) => prev + 1);

    const tilt = taps % 2 === 0 ? 8 : -8;
    bagRef.current?.animate(
      [
        { transform: `scale(1.2, 0.75) rotate(${tilt}deg)` },
        { transform: `scale(0.92, 1.1) rotate(${-tilt / 2}deg)` },
        { transform: "none" },
      ],
      { duration: 180, easing: "ease-out" },
    );

    const newCoins = Array.from({ length: 3 }, () => ({
      id: nextCoinId.current++,
      x: event.clientX,
      y: event.clientY,
      flyX: `${Math.random() * 300 - 150}px`,
      flyY: `${-120 - Math.random() * 160}px`,
    }));
    setCoins((prev) => [...prev, ...newCoins]);
    setTimeout(() => {
      setCoins((prev) => prev.filter((coin) => !newCoins.includes(coin)));
    }, 700);
  };

  return (
    <div
      onPointerDown={handleTap}
      className="fixed inset-0 flex touch-none flex-col items-center justify-center gap-6 overflow-hidden bg-k-light-white p-6 font-black select-none"
    >
      <div className="h-8 w-full max-w-sm overflow-hidden rounded-full border-4 border-k-brown bg-white">
        <div
          className="h-full bg-k-red"
          style={{
            width: isReady ? "100%" : "0%",
            transition: isReady ? "none" : `width ${seconds}s linear`,
          }}
        />
      </div>
      <p className="text-7xl text-k-red">
        {taps}
        <span className="ml-2 text-3xl text-k-brown">かい</span>
      </p>
      <img
        ref={bagRef}
        src="/image/otoshidama.png"
        alt=""
        draggable={false}
        className="pointer-events-none h-80 w-80"
      />
      <p className="text-3xl text-k-brown">たたけ たたけ！</p>

      {coins.map((coin) => (
        <span
          key={coin.id}
          className="animate-coin pointer-events-none fixed -mt-4 -ml-4 h-8 w-8 rounded-full border-4 border-amber-500 bg-k-yellow"
          style={
            {
              left: coin.x,
              top: coin.y,
              "--fly-x": coin.flyX,
              "--fly-y": coin.flyY,
            } as CSSProperties
          }
        />
      ))}

      {(isReady || isFinished) && (
        <p
          key={countdown}
          className="absolute inset-0 flex items-center justify-center bg-k-red/90 text-k-yellow"
        >
          <span
            className={`animate-pop ${isReady ? "text-[12rem]" : "text-6xl"}`}
          >
            {isReady ? countdown : "おしまい！"}
          </span>
        </p>
      )}
    </div>
  );
};
