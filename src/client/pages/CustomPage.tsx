import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import { AMOUNT_STEP, MAX_AMOUNT } from "~/custom/decideAmount";
import { useCustomStore } from "~/store/useCustomStore";
import { useSoundStore } from "~/store/useSoundStore";

const MAX_PRESETS = [1000, 3000, 5000, 10000];
const SECONDS = [5, 10, 20];
const TAPS_STEP = 5;
const MAX_TAPS = 300;

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <section>
    <h2 className="mb-2 text-sm font-bold text-k-brown">
      <span className="text-k-red">◆</span> {label}
    </h2>
    {children}
  </section>
);

type ChoiceButtonProps = {
  isSelected: boolean;
  onClick: () => void;
  children: ReactNode;
};

const ChoiceButton = ({ isSelected, onClick, children }: ChoiceButtonProps) => (
  <button
    aria-pressed={isSelected}
    onClick={onClick}
    className={`flex-1 rounded-xl border-2 py-3 text-sm font-bold whitespace-nowrap ${isSelected ? "border-k-red bg-k-red text-k-white" : "border-k-brown/20 bg-white text-k-brown"}`}
  >
    {children}
  </button>
);

const stepButtonClass =
  "h-12 w-12 rounded-full bg-k-brown text-2xl font-bold text-k-white disabled:opacity-30";

type StepperProps = {
  label: string;
  value: number;
  unit: string;
  step: number;
  lowest: number;
  highest: number;
  onChange: (value: number) => void;
};

const Stepper = ({
  label,
  value,
  unit,
  step,
  lowest,
  highest,
  onChange,
}: StepperProps) => (
  <div className="flex items-center justify-between">
    <button
      aria-label={`${label}を${step}${unit}減らす`}
      disabled={value <= lowest}
      onClick={() => onChange(value - step)}
      className={stepButtonClass}
    >
      −
    </button>
    <p className="text-[min(9vw,2.25rem)] font-black whitespace-nowrap text-k-light-black">
      {value.toLocaleString()}
      <span className="ml-1 text-base">{unit}</span>
    </p>
    <button
      aria-label={`${label}を${step}${unit}増やす`}
      disabled={value >= highest}
      onClick={() => onChange(value + step)}
      className={stepButtonClass}
    >
      ＋
    </button>
  </div>
);

export const CustomPage = () => {
  const navigate = useNavigate();
  const { isOn, setIsOn } = useSoundStore();
  const { name, min, max, seconds, fullTaps, update } = useCustomStore();

  // 時間を変えても叩く速さが変わらないように、最大連打数も合わせる
  const handleSecondsChange = (next: number) => {
    const taps = (fullTaps * next) / seconds;
    const rounded = Math.round(taps / TAPS_STEP) * TAPS_STEP;
    update({
      seconds: next,
      fullTaps: Math.min(Math.max(rounded, TAPS_STEP), MAX_TAPS),
    });
  };

  const handleStart = () => {
    update({ isSet: true, name: name.trim() });
    void navigate("/custom/play");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-k-light-white p-4">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border-4 border-k-brown bg-k-white shadow-2xl">
        <div className="bg-k-red py-4 text-center">
          <h1 className="text-2xl font-black text-k-yellow">カスタムモード</h1>
          <p className="text-sm text-k-white">連打で、本当のお年玉を決めよう</p>
        </div>

        <div className="space-y-5 p-6">
          <Field label="だれのお年玉？">
            <input
              aria-label="名前"
              value={name}
              onChange={(event) => update({ name: event.target.value })}
              placeholder="お名前（なくてもOK）"
              maxLength={10}
              className="w-full rounded-lg border-2 border-k-brown/20 bg-white px-4 py-3 outline-none focus:border-k-red"
            />
          </Field>

          <Field label="最高いくらまで？">
            <Stepper
              label="最高"
              value={max}
              unit="円"
              step={AMOUNT_STEP}
              lowest={min}
              highest={MAX_AMOUNT}
              onChange={(value) => update({ max: value })}
            />
            <div className="mt-3 flex gap-2">
              {MAX_PRESETS.map((preset) => (
                <ChoiceButton
                  key={preset}
                  isSelected={max === preset}
                  onClick={() =>
                    update({ max: preset, min: Math.min(min, preset) })
                  }
                >
                  {preset.toLocaleString()}
                </ChoiceButton>
              ))}
            </div>
          </Field>

          <Field label="最低いくらから？">
            <Stepper
              label="最低"
              value={min}
              unit="円"
              step={AMOUNT_STEP}
              lowest={AMOUNT_STEP}
              highest={max}
              onChange={(value) => update({ min: value })}
            />
          </Field>

          <Field label="連打する時間">
            <div className="flex gap-2">
              {SECONDS.map((value) => (
                <ChoiceButton
                  key={value}
                  isSelected={seconds === value}
                  onClick={() => handleSecondsChange(value)}
                >
                  {value}秒
                </ChoiceButton>
              ))}
            </div>
          </Field>

          <Field label="最大連打数は？">
            <Stepper
              label="最大連打数"
              value={fullTaps}
              unit="回"
              step={TAPS_STEP}
              lowest={TAPS_STEP}
              highest={MAX_TAPS}
              onChange={(value) => update({ fullTaps: value })}
            />
            <p className="mt-2 text-center text-sm font-bold text-k-brown">
              1秒に{Math.round((fullTaps / seconds) * 10) / 10}回のペース
            </p>
          </Field>

          <Field label="音">
            <div className="flex gap-2">
              <ChoiceButton isSelected={isOn} onClick={() => setIsOn(true)}>
                あり
              </ChoiceButton>
              <ChoiceButton isSelected={!isOn} onClick={() => setIsOn(false)}>
                なし
              </ChoiceButton>
            </div>
          </Field>

          <p className="rounded-2xl bg-k-light-white py-4 text-center font-bold text-k-brown">
            <span className="text-xl text-k-red">
              最高でも{max.toLocaleString()}円です
            </span>
            <br />
            <span className="text-sm">
              {fullTaps}回たたけば、最高額が出るかも
            </span>
            <br />
            <span className="text-sm">連打しないと0円です</span>
          </p>

          <button
            onClick={handleStart}
            className="w-full rounded-full border-b-4 border-k-dark-red bg-k-red py-4 text-lg font-bold text-k-yellow shadow-lg active:scale-95"
          >
            決定して子どもに渡す
          </button>

          <Link
            to="/choice"
            className="block text-center text-sm font-bold text-k-brown"
          >
            ← 戻る
          </Link>
        </div>
      </div>
    </div>
  );
};
