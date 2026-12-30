import { create } from "zustand";

type SoundStore = {
  isOn: boolean;
  setIsOn: (isOn: boolean) => void;
};

export const useSoundStore = create<SoundStore>((set) => ({
  isOn: true,
  setIsOn: (isOn) => set({ isOn }),
}));
