import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useGameStore } from "~/store/useGameStore";
import { playSound } from "../sound/play";
import {
  CELEBRATION,
  COUNT,
  createTapSound,
  FINISH,
  JACKPOT,
  START,
} from "../sound/sounds";

type Popup = {
  id: number;
  x: number;
  y: number;
  flyX: string;
  amount: number;
};

const getRandomAmount = () => {
  const roll = Math.random() * 100;
  if (roll <= 10) return 50;
  if (roll <= 20) return 100;
  if (roll <= 35) return 200;
  if (roll <= 60) return 150;
  if (roll <= 61) return 2000;
  if (roll <= 70) return 80;
  if (roll <= 80) return 200;
  return 300;
};

export const GamePage = () => {
  const navigate = useNavigate();
  const setResult = useGameStore((state) => state.setResult);
  const [countdown, setCountdown] = useState(3);
  const [timeLeft, setTimeLeft] = useState(10);
  const [yen, setYen] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [popups, setPopups] = useState<Popup[]>([]);
  const nextPopupId = useRef(0);

  const isReady = countdown > 0;
  const isFinished = timeLeft === 0;

  useEffect(() => {
    playSound(countdown > 0 ? COUNT : START);
  }, [countdown]);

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
    toast("終了!!");
    playSound(FINISH);
    setResult(yen, clicks);
    const timer = setTimeout(() => {
      if (yen > 0) playSound(CELEBRATION);
      void navigate("/game/result");
    }, 2000);
    return () => clearTimeout(timer);
  }, [isFinished, yen, clicks, setResult, navigate]);

  // click ではなく pointerdown で受けると、複数の指で同時に叩ける
  const handleTap = (event: PointerEvent<HTMLButtonElement>) => {
    if (isReady || isFinished) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const popup = {
      id: nextPopupId.current++,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      flyX: `${Math.random() * 200 - 100}px`,
      amount: getRandomAmount(),
    };
    playSound(createTapSound(clicks));
    if (popup.amount === 2000) playSound(JACKPOT);
    setYen((prev) => prev + popup.amount);
    setClicks((prev) => prev + 1);
    setPopups((prev) => [...prev, popup]);
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== popup.id));
    }, 800);
  };

  return (
    <div className="relative flex min-h-screen touch-none flex-col items-center justify-center overflow-hidden select-none">
      <h1
        className={`mb-6 text-2xl ${timeLeft === 1 ? "text-k-light-red" : ""}`}
      >
        残り : {timeLeft} 秒
      </h1>
      <p className="mb-4 text-4xl font-black">¥{yen.toLocaleString()}</p>
      <button
        aria-label="ポチ袋"
        onPointerDown={handleTap}
        className="relative touch-none"
      >
        <img
          src="/image/otoshidama.png"
          alt=""
          className={`pointer-events-none h-72 w-72 transition-all duration-75 ${clicks % 2 === 1 ? "rotate-12" : "-rotate-12"}`}
        />
        {popups.map((popup) => (
          <span
            key={popup.id}
            className={`animate-fly-and-fade pointer-events-none absolute font-bold ${popup.amount === 2000 ? "text-3xl text-k-yellow" : "text-2xl text-k-light-red"}`}
            style={
              {
                left: popup.x,
                top: popup.y - 20,
                "--fly-x": popup.flyX,
              } as CSSProperties
            }
          >
            +{popup.amount}
          </span>
        ))}
      </button>
      <p className="mt-16 animate-bounce text-3xl font-bold text-k-red">
        ポチ袋を連打!!!
      </p>
      {isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-k-light-black/90 text-9xl font-bold text-k-dark-white">
          {countdown}
        </div>
      )}
    </div>
  );
};
