import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { storyChapters } from "../data/story";
import { projects } from "../data/projects";
import { contact } from "../data/profile";
import {
  clearStoryState,
  defaultStoryState,
  loadStoryState,
  saveStoryState,
  type StoryState
} from "../lib/storyState";
import { usePageMeta } from "../lib/usePageMeta";
import "../styles/story.css";
import ChapterVisual from "../components/StoryStage";

/** Time the chapter intro card stays up before the chapter begins. */
const INTRO_MS = 5000;

/** Subtitle timing: longer lines stay up longer, within a readable range. */
function beatDuration(text: string): number {
  return Math.min(12000, Math.max(5000, text.length * 60));
}

function chapterLabel(id: number): string {
  return String(id).padStart(2, "0");
}

/**
 * Editorial subtitle: the last word carries the one accent, never more.
 * The rendered text is exactly the approved line.
 */
function renderSubtitle(text: string) {
  const split = text.match(/^(.*?)\s([^\s]+)$/);
  const head = split ? split[1] : "";
  const tail = split ? split[2] : text;
  const word = tail.match(/^([A-Za-z0-9'-]+)([^A-Za-z0-9]*)$/);
  if (!word) return text;
  return (
    <>
      {head ? `${head} ` : ""}
      <em className="story__accent">{word[1]}</em>
      {word[2]}
    </>
  );
}

function skipChapterState(state: StoryState): StoryState {
  const next = state.chapter + 1;
  if (next > storyChapters.length) {
    return { ...state, stage: "complete", paused: false };
  }
  return { ...state, chapter: next, beat: 0, stage: "intro" };
}

function advanceBeatState(state: StoryState): StoryState {
  const chapter = storyChapters[state.chapter - 1];
  if (state.beat + 1 < chapter.beats.length) {
    return { ...state, beat: state.beat + 1 };
  }
  const completed = state.completed.includes(state.chapter)
    ? state.completed
    : [...state.completed, state.chapter];
  const next = state.chapter + 1;
  if (next > storyChapters.length) {
    return { ...state, completed, stage: "complete", paused: false };
  }
  return { ...state, completed, chapter: next, beat: 0, stage: "intro" };
}


export default function Story() {
  usePageMeta(
    "The story - Hemant",
    "Hemant's story in eleven text-first chapters, with pause, skip and a chapter menu."
  );

  const [state, setState] = useState<StoryState>(() => {
    const saved = loadStoryState();
    if (saved) return saved;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return defaultStoryState(prefersReduced);
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [beatProgress, setBeatProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [opening, setOpening] = useState(() => !loadStoryState());
  const elapsedRef = useRef(0);
  const narrationRef = useRef<HTMLAudioElement | null>(null);
  const narrationKeyRef = useRef("");

  const chapter = storyChapters[state.chapter - 1];
  const beatText = chapter.beats[Math.min(state.beat, chapter.beats.length - 1)];
  const narration = chapter.narration?.[state.beat] ?? null;
  // A narrated beat stays up long enough for its line to finish.
  const duration = narration
    ? Math.max(beatDuration(beatText), narration.durationMs + 600)
    : beatDuration(beatText);
  const contactEmail = contact.rows.find((row) => row.label === "Email")?.value ?? "";

  // Persist every change, so a refresh or a visit to the portfolio keeps the place.
  useEffect(() => {
    saveStoryState(state);
  }, [state]);

  // A new beat or chapter always starts from zero.
  useEffect(() => {
    elapsedRef.current = 0;
    setBeatProgress(0);
  }, [state.chapter, state.beat]);

  // Intro card: five seconds, then the chapter starts. Pause freezes it.
  useEffect(() => {
    if (state.stage !== "intro" || state.paused || menuOpen) return;
    const id = window.setTimeout(() => {
      setState((s) => (s.stage === "intro" && !s.paused ? { ...s, stage: "playing" } : s));
    }, INTRO_MS);
    return () => window.clearTimeout(id);
  }, [state.stage, state.paused, state.chapter, menuOpen]);

  // Subtitle lines advance on a timer that pause freezes.
  useEffect(() => {
    if (state.stage !== "playing" || state.paused || menuOpen) return;
    const startedAt = performance.now() - elapsedRef.current;
    let done = false;
    const id = window.setInterval(() => {
      if (done) return;
      const elapsed = performance.now() - startedAt;
      if (elapsed >= duration) {
        done = true;
        elapsedRef.current = 0;
        setState((s) => advanceBeatState(s));
      } else {
        elapsedRef.current = elapsed;
        setBeatProgress(elapsed / duration);
      }
    }, 100);
    return () => window.clearInterval(id);
  }, [state.stage, state.paused, state.chapter, state.beat, duration, menuOpen]);

  // Chapter narration follows the subtitle line, and only when sound is on.
  useEffect(() => {
    const audio = narrationRef.current;
    if (!audio) return;
    if (state.stage !== "playing" || menuOpen || !narration) {
      audio.pause();
      return;
    }
    if (!soundOn) {
      audio.pause();
      narrationKeyRef.current = "";
      return;
    }
    if (state.paused) {
      audio.pause();
      return;
    }
    const key = `${state.chapter}:${state.beat}`;
    if (narrationKeyRef.current !== key) {
      narrationKeyRef.current = key;
      audio.src = narration.file;
      audio.currentTime = 0;
    }
    audio.play().catch(() => {
      // A browser may refuse audio without a gesture. The subtitle still tells the story.
    });
  }, [state.stage, state.paused, state.chapter, state.beat, menuOpen, soundOn, narration]);

  // Leaving the page always stops the audio.
  useEffect(() => () => narrationRef.current?.pause(), []);

  const togglePause = () => setState((s) => ({ ...s, paused: !s.paused }));

  const toggleSound = () => {
    if (soundOn) narrationRef.current?.pause();
    setSoundOn((on) => !on);
  };
  const skipChapter = () => setState((s) => skipChapterState(s));
  const beginChapter = () => setState((s) => ({ ...s, stage: "playing", paused: false }));

  const openMenu = () => {
    setState((s) => ({ ...s, paused: true }));
    setMenuOpen(true);
  };
  const closeMenu = () => setMenuOpen(false);

  const goToChapter = (id: number) => {
    setState((s) => ({ ...s, chapter: id, beat: 0, stage: "intro", paused: false }));
    setMenuOpen(false);
  };

  const restartStory = () => {
    clearStoryState();
    setState((s) => ({ ...defaultStoryState(s.reducedMotion), paused: false }));
    setMenuOpen(false);
  };

  const toggleReducedMotion = () =>
    setState((s) => ({ ...s, reducedMotion: !s.reducedMotion }));

  // Keyboard: Space pauses, Right skips, M opens the chapter menu, Esc closes it.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === " " && !target?.closest("button, a")) {
        event.preventDefault();
        togglePause();
      } else if (event.key === "ArrowRight") {
        skipChapter();
      } else if (event.key.toLowerCase() === "m") {
        if (menuOpen) closeMenu();
        else openMenu();
      } else if (event.key === "Escape" && menuOpen) {
        closeMenu();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const progress =
    state.stage === "complete"
      ? 1
      : state.stage === "intro"
        ? 0
        : (state.beat + Math.min(beatProgress, 1)) / chapter.beats.length;
  const progressPercent = Math.round(progress * 100);

  return (
    <div
      className={`story${state.reducedMotion ? " story--reduced" : ""}${
        opening ? " story--opening" : ""
      }${state.stage === "playing" && !menuOpen && !opening ? " story--playing" : ""}`}
    >
      <a className="skip-link" href="#story-main">
        Skip to content
      </a>

      {opening && (
        <div className="story__opening" role="dialog" aria-labelledby="opening-title">
          <div className="story__opening-inner">
            <p className="story__opening-mark">
              Hemant<span>.</span>
            </p>
            <h1 id="opening-title" className="story__opening-title">
              Still becoming.
            </h1>
            <p className="story__opening-sub">A personal documentary in eleven chapters.</p>
            <p className="story__opening-note" style={{ marginTop: 8 }}>
              This story is a work in progress. Chapters are still being written.
            </p>
            <div className="story__actions">
              <button type="button" className="story__button" onClick={() => setOpening(false)}>
                Begin the story
              </button>
              <Link className="story__button story__button--ghost" to="/">
                View the portfolio
              </Link>
            </div>
            <p className="story__opening-note">No account, no countdown. Leave whenever you like.</p>
          </div>
        </div>
      )}

      <header className="story__top">
        <Link className="story__wordmark" to="/">
          Hemant<span>.</span>
        </Link>
        <div className="story__top-actions">
          <button
            type="button"
            className="story__ghost-button"
            onClick={menuOpen ? closeMenu : openMenu}
          >
            {menuOpen ? "Close chapters" : "Chapters"}
          </button>
          <Link className="story__ghost-button" to="/">
            Exit to portfolio
          </Link>
        </div>
      </header>

      <main id="story-main" className="story__main" tabIndex={-1}>
        {!menuOpen && (
          <div className="story__stage-visual" data-chapter={chapter.id} aria-hidden="true">
            {state.stage !== "complete" && (
              <span className="story__stage-number">{chapterLabel(chapter.id)}</span>
            )}
            <ChapterVisual
              key={chapter.id}
              chapterId={chapter.id}
              beat={state.stage === "intro" ? 0 : state.beat}
            />
            <div className="story__stage-grade" />
          </div>
        )}
        {menuOpen ? (
          <section className="story__menu" aria-labelledby="story-menu-title">
            <div className="story__menu-head">
              <h1 id="story-menu-title" className="story__title story__title--menu">
                Chapters
              </h1>
              <button type="button" className="story__button story__button--ghost" onClick={closeMenu}>
                Back to chapter
              </button>
            </div>
            <ol className="story__chapter-list">
              {storyChapters.map((item) => {
                const isCurrent = item.id === state.chapter;
                const isCompleted = state.completed.includes(item.id);
                const status = isCurrent ? "Here" : isCompleted ? "Completed" : "Not started";
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="story__chapter-item"
                      aria-current={isCurrent ? "step" : undefined}
                      onClick={() => goToChapter(item.id)}
                    >
                      <span className="story__chapter-number">{chapterLabel(item.id)}</span>
                      <span className="story__chapter-name">{item.title}</span>
                      <span className="story__chapter-status">{status}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="story__menu-foot">
              <p>Your place is saved on this device, also after you visit the portfolio.</p>
              <button type="button" className="story__link-button" onClick={restartStory}>
                Start over
              </button>
            </div>
          </section>
        ) : state.stage === "intro" ? (
          <section className="story__card" aria-labelledby="story-title">
            <p className="story__kicker">
              Chapter {chapterLabel(chapter.id)} of {storyChapters.length}
            </p>
            <h1 id="story-title" className="story__title">
              {chapter.title}
            </h1>
            <p className="story__intro-line">{chapter.intro}</p>
            <div className="story__actions">
              <button type="button" className="story__button" onClick={beginChapter}>
                Begin chapter
              </button>
              <button type="button" className="story__button story__button--ghost" onClick={skipChapter}>
                Skip chapter
              </button>
            </div>
            {state.paused && (
              <p className="story__paused" role="status">
                Paused
              </p>
            )}
          </section>
        ) : state.stage === "playing" ? (
          <section className="story__scene" aria-labelledby="story-title">
            <h1 id="story-title" className="story__sr-only">
              Chapter {chapter.id}: {chapter.title}
            </h1>
            <p className="story__kicker">
              Chapter {chapterLabel(chapter.id)} - {chapter.title}
            </p>
            <p className="story__subtitle" aria-live="polite">
              <span key={state.beat} className="story__subtitle-line">
                {renderSubtitle(beatText)}
              </span>
            </p>
            <p className="story__beat-count">
              Line {state.beat + 1} of {chapter.beats.length}
            </p>
            {state.paused && (
              <p className="story__paused" role="status">
                Paused
              </p>
            )}
          </section>
        ) : (
          <div className="story__end">
            <section className="story__end-block" aria-labelledby="project-room-title">
              <p className="story__kicker">Interlude</p>
              <h1 id="project-room-title" className="story__end-title">
                Project Room
              </h1>
              <p className="story__intro-line">
                The real projects, in words. Landing pages only, never source code.
              </p>
              <ul className="story__project-list">
                {projects.map((project) => (
                  <li key={project.slug} className="story__project">
                    <div className="story__project-main">
                      <h2 className="story__project-name">{project.name}</h2>
                      <p className="story__project-line">{project.oneLiner}</p>
                      <p className="story__project-status">{project.status}</p>
                    </div>
                    {project.url ? (
                      <a
                        className="story__project-link"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.url.replace("https://", "")}
                      </a>
                    ) : (
                      <span className="story__project-link story__project-link--pending">
                        Link: pending
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="story__end-block story__end-block--hub"
              aria-labelledby="completion-title"
            >
              <p className="story__kicker">The end</p>
              <h2 id="completion-title" className="story__end-title">
                Thank you for walking through the story.
              </h2>
              <p className="story__intro-line">
                That is the story so far. It is still being written.
              </p>
              <div className="story__actions">
                <button type="button" className="story__button" onClick={openMenu}>
                  Replay a chapter
                </button>
                <Link className="story__button story__button--ghost" to="/">
                  Open the portfolio
                </Link>
                <a className="story__button story__button--ghost" href={`mailto:${contactEmail}`}>
                  Contact by email
                </a>
              </div>
            </section>

            <p className="story__credits">
              Written and lived by Hemant. Visuals drawn in code. Narration in his cloned voice.
            </p>
          </div>
        )}
      </main>

      <footer className="story__controls">
        <div className="story__meta">
          <span>
            Chapter {chapter.id} of {storyChapters.length}
          </span>
          <span>{chapter.title}</span>
        </div>
        <div
          className="story__progress"
          role="progressbar"
          aria-label={`Chapter ${chapter.id} progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
        >
          <span className="story__progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="story__buttons">
          <button
            type="button"
            className="story__control"
            onClick={togglePause}
            disabled={state.stage === "complete"}
          >
            {state.paused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            className="story__control"
            onClick={skipChapter}
            disabled={state.stage === "complete"}
          >
            Skip chapter
          </button>
          <button
            type="button"
            className="story__control"
            onClick={toggleSound}
            aria-pressed={soundOn}
          >
            Sound: {soundOn ? "on" : "off"}
          </button>
          <button
            type="button"
            className="story__control"
            onClick={toggleReducedMotion}
            aria-pressed={state.reducedMotion}
          >
            Reduced motion: {state.reducedMotion ? "on" : "off"}
          </button>
        </div>
        <p className="story__hint">Space: pause - Right arrow: skip - M: chapters</p>
      </footer>

      {/* Chapter narration, loaded per beat. Silent while sound is off. */}
      <audio ref={narrationRef} preload="none" />
    </div>
  );
}
