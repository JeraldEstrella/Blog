import { create } from 'zustand';

type User = {
  id: string;
  email?: string;
  name?: string;
  avatarUrl?: string;
};

type UserStore = {
  user: User | null;
  loading: boolean;
  setUser: (userData: User) => void;
  clearUser: () => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  loading: true,

  setUser: (userData) =>
    set(() => ({
      user: userData,
      loading: false,
    })),

  clearUser: () =>
    set(() => ({
      user: null,
      loading: false,
    })),
}));
