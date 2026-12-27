/*
 * Story progress that survives a refresh, an orientation change and a trip
 * through the professional portfolio. Stored locally on the visitor's
 * device; nothing is sent anywhere.
 */
export const STORY_STORAGE_KEY = "hemant.story.v1";

export type StoryStage = "intro" | "playing" | "complete";

export type StoryState = {
  /** 1-based chapter id. */
  chapter: number;
  /** 0-based subtitle line inside the chapter. */
  beat: number;
  stage: StoryStage;
  paused: boolean;
  reducedMotion: boolean;
  /** Chapters played to their last line. */
  completed: number[];
};

export function defaultStoryState(reducedMotion: boolean): StoryState {
  return { chapter: 1, beat: 0, stage: "intro", paused: false, reducedMotion, completed: [] };
}

function toCount(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : fallback;
}

/**
 * Reads the saved place. Returns null on a first visit or unreadable data.
 * A restored state is always paused: a refresh never surprises the visitor
 * with text that starts moving on its own.
 */
export function loadStoryState(): StoryState | null {
  try {
    const raw = window.localStorage.getItem(STORY_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const value = parsed as Record<string, unknown>;
    const stage: StoryStage =
      value.stage === "playing" || value.stage === "complete" ? value.stage : "intro";
    const completed = Array.isArray(value.completed)
      ? value.completed.filter(
          (id): id is number => typeof id === "number" && Number.isInteger(id) && id > 0
        )
      : [];
    return {
      chapter: Math.max(1, toCount(value.chapter, 1)),
      beat: toCount(value.beat, 0),
      stage,
      paused: true,
      reducedMotion: value.reducedMotion === true,
      completed
    };
  } catch {
    return null;
  }
}

export function saveStoryState(state: StoryState): void {
  try {
    window.localStorage.setItem(STORY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked. The story still runs; only the place is lost.
  }
}

export function clearStoryState(): void {
  try {
    window.localStorage.removeItem(STORY_STORAGE_KEY);
  } catch {
    // Nothing to clean up if storage is blocked.
  }
}

/** True once the visitor has actually moved past the first intro card. */
export function hasStoryProgress(state: StoryState | null): boolean {
  if (!state) return false;
  return (
    state.chapter > 1 || state.beat > 0 || state.completed.length > 0 || state.stage !== "intro"
  );
}
