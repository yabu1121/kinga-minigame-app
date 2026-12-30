import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { toast } from "sonner";
import { playSound } from "../../sound/play";
import { COUNT, createTapSound, FINISH, START } from "../../sound/sounds";

type Popup = {
  id: number;
  x: number;
  y: number;
  flyX: string;
};

type Props = {
  seconds: number;
  onFinish: (taps: number) => void;
};

export const Tapping = ({ seconds, onFinish }: Props) => {
  const [countdown, setCountdown] = useState(3);
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [taps, setTaps] = useState(0);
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
    toast("おしまい!!");
    playSound(FINISH);
    const timer = setTimeout(() => onFinish(taps), 2000);
    return () => clearTimeout(timer);
  }, [isFinished, taps, onFinish]);

  // 小さい手でも外さないように、画面のどこを叩いても数える
  const handleTap = (event: PointerEvent) => {
    if (isReady || isFinished) return;
    const popup = {
      id: nextPopupId.current++,
      x: event.clientX,
      y: event.clientY,
      flyX: `${Math.random() * 200 - 100}px`,
    };
    playSound(createTapSound(taps));
    setTaps((prev) => prev + 1);
    setPopups((prev) => [...prev, popup]);
    setTimeout(() => {
      setPopups((prev) => prev.filter((p) => p.id !== popup.id));
    }, 800);
  };

  return (
    <div
      onPointerDown={handleTap}
      className="fixed inset-0 flex touch-none flex-col items-center justify-center overflow-hidden select-none"
    >
      <h1
        className={`mb-6 text-2xl ${timeLeft === 1 ? "text-k-light-red" : ""}`}
      >
        のこり : {timeLeft} びょう
      </h1>
      <p className="mb-4 text-4xl font-black">{taps}かい</p>
      <img
        src="/image/otoshidama.png"
        alt=""
        className={`pointer-events-none h-72 w-72 transition-all duration-75 ${taps % 2 === 1 ? "rotate-12" : "-rotate-12"}`}
      />
      {popups.map((popup) => (
        <span
          key={popup.id}
          className="animate-fly-and-fade pointer-events-none absolute text-2xl font-bold text-k-light-red"
          style={
            {
              left: popup.x,
              top: popup.y - 20,
              "--fly-x": popup.flyX,
            } as CSSProperties
          }
        >
          +1
        </span>
      ))}
      <p className="mt-16 animate-bounce text-3xl font-bold text-k-red">
        ポチぶくろを れんだ!!!
      </p>
      {isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-k-light-black/90 text-9xl font-bold text-k-dark-white">
          {countdown}
        </div>
      )}
    </div>
  );
};
