import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { STORAGE_KEYS } from "../../constants/constants";
import { TUserState } from "./types/TUserStore";
import { IUser } from "./interfaces/IUserStore";
import { logout } from "../../auth/auth";

export const useUserState = create<TUserState>()(
  persist(
    (set) => ({
      user: null,
      clearSession: () =>
        set({
          user: null,
        }),
      setUser: (user: IUser) => {
        logout(),
        set({ 
          user: user
        })
      }
    }),
    {
      name: STORAGE_KEYS.USER,
      storage: createJSONStorage(() => localStorage),
    }
  )
);
