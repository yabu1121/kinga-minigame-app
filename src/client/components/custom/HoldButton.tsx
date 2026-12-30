import { useEffect, useRef, useState } from "react";

const HOLD_MS = 1000;

type Props = {
  label: string;
  onHold: () => void;
};

// 連打の勢いや子どもの操作で進まないように、長押しだけで動く
export const HoldButton = ({ label, onHold }: Props) => {
  const [isHolding, setIsHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const start = () => {
    setIsHolding(true);
    timer.current = setTimeout(onHold, HOLD_MS);
  };
  const cancel = () => {
    setIsHolding(false);
    clearTimeout(timer.current);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={(event) => event.preventDefault()}
      className="relative touch-none overflow-hidden rounded-full border-2 border-k-white/60 px-6 py-3 text-sm font-bold text-k-white select-none"
    >
      <span
        className="absolute inset-0 origin-left bg-k-white/40"
        style={{
          transform: `scaleX(${isHolding ? 1 : 0})`,
          transition: isHolding ? `transform ${HOLD_MS}ms linear` : "none",
        }}
      />
      <span className="relative">{label}</span>
    </button>
  );
};
