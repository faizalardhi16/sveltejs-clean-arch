import { writable, derived } from "svelte/store";

function createAuthStore() {
  const token = writable(typeof localStorage !== "undefined" ? localStorage.getItem("token") || "" : "");
  const isAuthenticated = derived(token, ($t) => !!$t);

  return {
    token,
    isAuthenticated,
    login: (t: string) => { token.set(t); localStorage.setItem("token", t); },
    logout: () => { token.set(""); localStorage.removeItem("token"); },
  };
}

export const authStore = createAuthStore();
