import { useCallback, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { decideAmount } from "~/custom/decideAmount";
import { useCustomStore } from "~/store/useCustomStore";
import { Handoff } from "../components/custom/Handoff";
import { Reveal } from "../components/custom/Reveal";
import { Tapping } from "../components/custom/Tapping";

type Result = {
  taps: number;
  amount: number;
};

export const CustomPlayPage = () => {
  const navigate = useNavigate();
  const { isSet, name, target, spread, seconds, update } = useCustomStore();
  const [isStarted, setIsStarted] = useState(false);
  const [result, setResult] = useState<Result>();

  const handleFinish = useCallback(
    (taps: number) => {
      setResult({ taps, amount: decideAmount({ taps, seconds, target, spread }) });
    },
    [seconds, target, spread],
  );

  const handleNext = () => {
    update({ name: "", isSet: false });
    void navigate("/custom", { replace: true });
  };

  // 再読み込みで設定が消えたまま、初期値の金額で遊べてしまうのを防ぐ
  if (!isSet) return <Navigate to="/custom" replace />;
  if (result) return <Reveal name={name} {...result} onNext={handleNext} />;
  if (isStarted) return <Tapping seconds={seconds} onFinish={handleFinish} />;
  return (
    <Handoff
      name={name}
      seconds={seconds}
      onStart={() => setIsStarted(true)}
    />
  );
};
