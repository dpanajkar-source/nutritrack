import create from "zustand";

export const useAuth = create((set) => ({
  token: null,
  email: null,
  login: ({ token, email }) => set({ token, email }),
  logout: () => set({ token: null, email: null })
}));