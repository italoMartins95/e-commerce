import { create } from "zustand";

type hiddenAvatar = {
    hidden: boolean;
    setHidden: () => void
};

export const useHiddenAvatar = create<hiddenAvatar>()((set) => ({
    hidden: false,
    setHidden: () => {
        set((state) => ({hidden: !state.hidden}))
    },
}))