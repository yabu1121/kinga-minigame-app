import { useEffect, useState } from "react";
import { playSound } from "../../sound/play";
import { CELEBRATION, createDrumRoll, NO_MONEY } from "../../sound/sounds";
import { HoldButton } from "./HoldButton";

const SUSPENSE_MS = 2000;

type Props = {
  name: string;
  taps: number;
  amount: number;
  onNext: () => void;
};

export const Reveal = ({ name, taps, amount, onNext }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    playSound(createDrumRoll(SUSPENSE_MS / 1000));
    const timer = setTimeout(() => {
      setIsOpen(true);
      playSound(amount > 0 ? CELEBRATION : NO_MONEY);
    }, SUSPENSE_MS);
    return () => clearTimeout(timer);
  }, [amount]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-k-light-white p-4">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border-4 border-k-brown bg-k-white text-center shadow-2xl">
        <h1 className="bg-k-red px-4 py-6 text-2xl font-black text-k-yellow">
          {name || "きみ"}の <span className="inline-block">おとしだま</span>
        </h1>

        {isOpen ? (
          <>
            <div className="flex h-72 flex-col items-center justify-center text-k-light-black">
              <p className="mb-4 font-bold">{taps}かい たたいたよ</p>
              <p className="text-6xl font-black tracking-tighter italic">
                <span className="text-3xl text-k-red">¥</span>
                {amount.toLocaleString()}
              </p>
              <p className="mt-4 text-xl font-bold text-k-red">
                {amount > 0 ? "おめでとう！" : "つぎは たたいてみよう！"}
              </p>
            </div>
            <div className="border-t-2 border-dashed border-k-brown/30 bg-k-dark-white p-6">
              <HoldButton label="次の人へ（大人が長押し）" onHold={onNext} />
            </div>
          </>
        ) : (
          <div className="flex h-72 items-center justify-center">
            <img
              src="/image/otoshidama.png"
              alt=""
              className="h-48 w-48 animate-bounce"
            />
          </div>
        )}
      </div>
      {isOpen && (
        <img src="/image/mochi1.png" alt="" className="mt-6 w-40" />
      )}
    </div>
  );
};
