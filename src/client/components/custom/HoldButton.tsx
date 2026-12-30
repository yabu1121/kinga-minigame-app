import { useEffect, useRef, useState } from "react";

const HOLD_MS = 1000;
const RELEASE_MS = 100;

type Props = {
  label: string;
  onHold: () => void;
};

// 連打の勢いや子どもの操作で進まないように、長押しだけで動く
export const HoldButton = ({ label, onHold }: Props) => {
  const [isHolding, setIsHolding] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const start = () => {
    setIsHolding(true);
    timer.current = setTimeout(() => setIsHeld(true), HOLD_MS);
  };
  const cancel = () => {
    setIsHolding(false);
    setIsHeld(false);
    clearTimeout(timer.current);
  };
  // 押している間に画面が変わると、離した指が次の画面のボタンを押してしまう。
  // 離したあと、少し待ってから進める
  const release = () => {
    if (isHeld) setTimeout(onHold, RELEASE_MS);
    cancel();
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      onPointerDown={start}
      onPointerUp={release}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={(event) => event.preventDefault()}
      className="relative min-w-56 touch-none overflow-hidden rounded-xl border-2 border-k-brown px-6 py-3 text-sm font-bold text-k-brown select-none"
    >
      <span
        className="absolute inset-0 origin-left bg-k-brown/20"
        style={{
          transform: `scaleX(${isHolding ? 1 : 0})`,
          transition: isHolding ? `transform ${HOLD_MS}ms linear` : "none",
        }}
      />
      <span className="relative">{isHeld ? "指を離すと進みます" : label}</span>
    </button>
  );
};
