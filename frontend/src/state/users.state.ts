import { create } from 'zustand';
import type { User } from '../types/user.type';
type UserState = {
  currentUsers: User[];
  updateCurrentUsers: (users: User[]) => void;
};
export const useUsersStore = create<UserState>((set) => ({
  currentUsers: [],
  updateCurrentUsers: (users) => set({ currentUsers: users }),
}));
