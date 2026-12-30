import { create } from "zustand";
import type { SpreadPercent } from "~/custom/amountRange";

type CustomSettings = {
  // 大人が設定を終えて、子どもに渡したか
  isSet: boolean;
  name: string;
  target: number;
  spread: SpreadPercent;
  seconds: number;
};

type CustomStore = CustomSettings & {
  update: (settings: Partial<CustomSettings>) => void;
};

// 名前と金額は端末の中だけで使い、サーバーには送らない
export const useCustomStore = create<CustomStore>((set) => ({
  isSet: false,
  name: "",
  target: 3000,
  spread: 30,
  seconds: 10,
  update: (settings) => set(settings),
}));
