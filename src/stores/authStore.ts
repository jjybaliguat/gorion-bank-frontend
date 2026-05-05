import type { User } from "@/types/user";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type AuthState = {
  accessToken: string | null;
  user: User | null;
  setAuth: (data: { accessToken: string; user: User }) => void;
  logout: () => void;
  createTransaction: (type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER', amount: number) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,

      setAuth: ({ accessToken, user }) =>
        set({
          accessToken,
          user
        }),

        logout: () =>
        set({
          accessToken: null,
          user: null
        }),

      createTransaction: (type, amount) => {
        set((state) => {
          if (!state.user.account) return state; // No user, no update
          return {
            ...state,
            user: {
              ...state.user,
              account: {
                ...state.user.account,
                balance: state.user.account.balance + (type === 'DEPOSIT' ? amount : (type === 'WITHDRAW' || type === 'TRANSFER') ? -amount : 0)
              }
            }
          };
        });
      },
      clearAuth: () =>
        set({
          accessToken: null,
          user: null
        }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),

      // 🔐 Only persist safe fields
      partialize: (state) => ({
        user: state.user,
        // accessToken: state.accessToken,
      }),
    }
  )
);