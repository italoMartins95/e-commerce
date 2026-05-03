import { STORAGE_KEYS } from "../constants/constants";

// auth.js
export const isAuthenticated = () => {
  return localStorage.getItem(STORAGE_KEYS.TOKEN) !== null;
};

export const login = (token: string) => {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
};
