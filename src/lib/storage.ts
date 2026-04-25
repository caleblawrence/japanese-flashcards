export type CardResult = "pass" | "fail";

export type ProgressMap = Record<string, CardResult>;

export type Direction = "jp-to-en" | "en-to-jp";

export type Settings = {
  furigana: boolean;
  direction: Direction;
};

const PROGRESS_KEY = (deckId: string) =>
  `jp-flashcards.progress.${deckId}.v1`;
const SETTINGS_KEY = "jp-flashcards.settings.v1";

const DEFAULT_SETTINGS: Settings = {
  furigana: false,
  direction: "jp-to-en",
};

export function loadProgress(deckId: string): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY(deckId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveProgress(deckId: string, progress: ProgressMap) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY(deckId), JSON.stringify(progress));
  } catch {
    // ignore quota / privacy mode errors
  }
}

export function clearProgress(deckId: string) {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PROGRESS_KEY(deckId));
}

export function loadSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}
