import { create } from "zustand";
import type { SpreadPercent } from "~/custom/amountRange";

type CustomSettings = {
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
  name: "",
  target: 3000,
  spread: 30,
  seconds: 10,
  update: (settings) => set(settings),
}));
