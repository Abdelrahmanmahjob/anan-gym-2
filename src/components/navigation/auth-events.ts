export type AuthMode = "login" | "signup";

export function requestAuth(mode: AuthMode) {
  window.dispatchEvent(new CustomEvent<AuthMode>("anan:open-auth", { detail: mode }));
}
