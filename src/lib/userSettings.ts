export type UserSettings = {
  apiKey: string;
  baseURL: string;
  modelName: string;
  imageProvider: "openai" | "pollinations";
};

const KEY = "aetheria_settings_v2";

export function getUserSettings(): UserSettings | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return {
      apiKey: String(parsed.apiKey || ""),
      baseURL: String(parsed.baseURL || ""),
      modelName: String(parsed.modelName || ""),
      imageProvider:
        String(parsed.imageProvider || "openai") === "pollinations"
          ? "pollinations"
          : "openai",
    };
  } catch {
    return null;
  }
}

export function saveUserSettings(s: UserSettings) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(s));
}
