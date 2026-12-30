import { create } from "zustand";

type CustomSettings = {
  // 大人が設定を終えて、子どもに渡したか
  isSet: boolean;
  name: string;
  min: number;
  max: number;
  seconds: number;
  // 最高の額まで出るようになる回数
  fullTaps: number;
};

type CustomStore = CustomSettings & {
  update: (settings: Partial<CustomSettings>) => void;
};

// 名前と金額は端末の中だけで使い、サーバーには送らない
export const useCustomStore = create<CustomStore>((set) => ({
  isSet: false,
  name: "",
  min: 1000,
  max: 3000,
  seconds: 10,
  fullTaps: 30,
  update: (settings) => set(settings),
}));
