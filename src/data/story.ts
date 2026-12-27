/*
 * The eleven chapters of the story shell (v1.1.0).
 *
 * Titles are the working titles from the design brief; they are not final
 * copy. Chapter text is text-first and stays on public facts: no family
 * details, and only the approved numbers (Class 12 76.4%, JEE Main 90th
 * percentile without formal coaching, SAT superscore 1360 and highest single
 * sitting 1340 - Math 760, R&W 580).
 * There is no 3D, voice or sound here yet.
 */
export type StoryNarration = {
  /** Path under public/. The clip is the approved line for this beat. */
  file: string;
  /** Clip length, measured from the WAV header. Keeps beat timing independent of sound. */
  durationMs: number;
};

export type StoryChapter = {
  id: number;
  title: string;
  intro: string;
  /** Subtitle lines shown one at a time while the chapter plays. */
  beats: string[];
  /** Optional narration per beat, aligned by index. Only chapter 1 has a pilot so far. */
  narration?: StoryNarration[];
};

export const storyChapters: StoryChapter[] = [
  {
    id: 1,
    title: "Beginnings",
    intro: "Childhood, places, and a first curiosity about computers.",
    // The owner-approved chapter 1 lines from the cinematic spec, used as-is.
    beats: [
      "01 - Beginnings.",
      "Childhood moved between towns.",
      "A computer was the first window I could open myself.",
      "I did not know what I was becoming. I only knew I was curious."
    ],
    narration: [
      { file: "/audio/ch1-01-chapter-card.wav", durationMs: 2260 },
      { file: "/audio/ch1-02-moving.wav", durationMs: 3182 },
      { file: "/audio/ch1-03-first-window.wav", durationMs: 5166 },
      { file: "/audio/ch1-04-close.wav", durationMs: 5862 }
    ]
  },
  {
    id: 2,
    title: "The First Pull",
    intro: "Scratch, a game dream, a city website, and a mentor.",
    // The owner-approved chapter 2 lines from the cinematic spec, used as-is.
    beats: [
      "02 - The First Pull.",
      "It started with a game I wanted to make.",
      "Then the web opened a door I could walk through.",
      "Someone taught me HTML, CSS and JavaScript.",
      "Curiosity became something I could build."
    ],
    narration: [
      { file: "/audio/ch2-01-chapter-card.wav", durationMs: 2482 },
      { file: "/audio/ch2-02-scratch.wav", durationMs: 3854 },
      { file: "/audio/ch2-03-the-web.wav", durationMs: 4705 },
      { file: "/audio/ch2-04-a-mentor.wav", durationMs: 4318 },
      { file: "/audio/ch2-05-close.wav", durationMs: 4150 }
    ]
  },
  {
    id: 3,
    title: "The Court",
    intro: "A school change, a position change, and a lot of repetition.",
    // The owner-approved chapter 3 lines from the cinematic spec, used as-is.
    beats: [
      "03 - The Court.",
      "After Class 10, I changed schools to take basketball seriously.",
      "I was tall enough for the centre. I wanted to move like a guard.",
      "So I trained on my own.",
      "The court taught me that effort is quiet."
    ],
    narration: [
      { file: "/audio/ch3-01-chapter-card.wav", durationMs: 2287 },
      { file: "/audio/ch3-02-the-choice.wav", durationMs: 6009 },
      { file: "/audio/ch3-03-the-body.wav", durationMs: 5264 },
      { file: "/audio/ch3-04-repetition.wav", durationMs: 2346 },
      { file: "/audio/ch3-05-close.wav", durationMs: 4092 }
    ]
  },
  {
    id: 4,
    title: "Leading",
    intro: "Captaincy, warm-ups, and teaching juniors.",
    // The owner-approved chapter 4 lines from the cinematic spec, used as-is.
    beats: [
      "04 - Leading.",
      "Under-19 captain.",
      "I arrived early to lead the warm-up.",
      "Juniors learn faster when someone stays behind with them.",
      "Leadership was less a title than a habit of showing up first."
    ],
    narration: [
      { file: "/audio/ch4-01-chapter-card.wav", durationMs: 1594 },
      { file: "/audio/ch4-02-captain.wav", durationMs: 2393 },
      { file: "/audio/ch4-03-warm-up.wav", durationMs: 3373 },
      { file: "/audio/ch4-04-teaching.wav", durationMs: 5879 },
      { file: "/audio/ch4-05-close.wav", durationMs: 5166 }
    ]
  },
  {
    id: 5,
    title: "The Cost",
    intro: "Classes 11 and 12, long practice hours, and two numbers I stand behind.",
    // The owner-approved chapter 5 lines from the cinematic spec, used as-is.
    beats: [
      "05 - The Cost.",
      "Basketball, then class. Then the work I had missed.",
      "Class 12: 76.4%, top five subjects.",
      "JEE Main: 90th percentile, without formal coaching.",
      "Neither number is the whole story."
    ],
    narration: [
      { file: "/audio/ch5-01-chapter-card.wav", durationMs: 2149 },
      { file: "/audio/ch5-02-the-days.wav", durationMs: 4835 },
      { file: "/audio/ch5-03-the-number.wav", durationMs: 6515 },
      { file: "/audio/ch5-04-jee.wav", durationMs: 6753 },
      { file: "/audio/ch5-05-close.wav", durationMs: 3416 }
    ]
  },
  {
    id: 6,
    title: "The Setback",
    intro: "Injuries, a rushed tournament, and a difficult end to school.",
    // The owner-approved chapter 6 lines from the cinematic spec, used as-is.
    beats: [
      "06 - The Setback.",
      "Knee. Ankle. Back.",
      "Each one took about two months.",
      "The final tournament came before I was ready.",
      "There was a rejection I did not plan for.",
      "I finished that year, and it was not graceful."
    ],
    narration: [
      { file: "/audio/ch6-01-chapter-card.wav", durationMs: 2360 },
      { file: "/audio/ch6-02-injuries.wav", durationMs: 2172 },
      { file: "/audio/ch6-03-recovery.wav", durationMs: 3122 },
      { file: "/audio/ch6-04-last-tournament.wav", durationMs: 4368 },
      { file: "/audio/ch6-05-school.wav", durationMs: 3960 },
      { file: "/audio/ch6-06-close.wav", durationMs: 4268 }
    ]
  },
  {
    id: 7,
    title: "The Gap Year",
    intro: "A missed window, and a different route.",
    // The owner-approved chapter 7 lines from the cinematic spec, used as-is.
    beats: [
      "07 - The Gap Year.",
      "In October 2025, the US application window closed without me.",
      "I could call that the end, or I could take another route.",
      "I chose the route."
    ],
    narration: [
      { file: "/audio/ch7-01-chapter-card.wav", durationMs: 2322 },
      { file: "/audio/ch7-02-the-miss.wav", durationMs: 7640 },
      { file: "/audio/ch7-03-the-choice.wav", durationMs: 5509 },
      { file: "/audio/ch7-04-close.wav", durationMs: 1912 }
    ]
  },
  {
    id: 8,
    title: "The Scoreboard",
    intro: "A first SAT below expectation, then a more deliberate method.",
    // Owner-confirmed on 23 Dec 2026: SAT superscore 1360, highest single
    // sitting 1340 (Math 760, Reading & Writing 580). The other beats are
    // unchanged from the approved chapter 8 lines.
    beats: [
      "08 - The Scoreboard.",
      "The first SAT was below what I expected.",
      "So I changed how I prepared, not just how much.",
      "SAT: 1360 superscore. 1340 in one sitting.",
      "A score is a reading, not a verdict."
    ],
    narration: [
      { file: "/audio/ch8-01-chapter-card.wav", durationMs: 2525 },
      { file: "/audio/ch8-02-first-test.wav", durationMs: 3952 },
      { file: "/audio/ch8-03-method.wav", durationMs: 4500 },
      { file: "/audio/ch8-04-the-number.wav", durationMs: 6255 },
      { file: "/audio/ch8-05-close.wav", durationMs: 3489 }
    ]
  },
  {
    id: 9,
    title: "Building Again",
    intro: "Projects, clients, and the maintenance in between.",
    // The owner-approved chapter 9 lines from the cinematic spec, used as-is.
    // The internships, hackathon and paid-work lead is unconfirmed and is not stated.
    beats: [
      "09 - Building Again.",
      "The first proof was work someone else could use.",
      "Websites, redesigns, and the unglamorous maintenance in between.",
      "I stopped waiting to feel ready."
    ],
    narration: [
      { file: "/audio/ch9-01-chapter-card.wav", durationMs: 2555 },
      { file: "/audio/ch9-02-first-proof.wav", durationMs: 4528 },
      { file: "/audio/ch9-03-range.wav", durationMs: 6570 },
      { file: "/audio/ch9-04-close.wav", durationMs: 3193 }
    ]
  },
  {
    id: 10,
    title: "Ascend",
    intro: "Scholar, Builder, Athlete.",
    // The owner-approved chapter 10 lines from the cinematic spec, used as-is.
    beats: [
      "10 - Ascend.",
      "In August 2026 I gave the plan a name: Ascend.",
      "Scholar. Builder. Athlete.",
      "In December I came back to the court.",
      "Not the same player. A clearer one."
    ],
    narration: [
      { file: "/audio/ch10-01-chapter-card.wav", durationMs: 1952 },
      { file: "/audio/ch10-02-the-name.wav", durationMs: 5795 },
      { file: "/audio/ch10-03-three-parts.wav", durationMs: 2733 },
      { file: "/audio/ch10-04-return.wav", durationMs: 3561 },
      { file: "/audio/ch10-05-close.wav", durationMs: 3385 }
    ]
  },
  {
    id: 11,
    title: "Still Becoming",
    intro: "What comes next.",
    // The owner-approved chapter 11 lines from the cinematic spec, used as-is.
    // The final beat reuses the approved take A proof line; it is not regenerated.
    beats: [
      "11 - Still Becoming.",
      "I want the next student to see the doors earlier than I did.",
      "The person I am trying to become is not finished.",
      "Still becoming."
    ],
    narration: [
      { file: "/audio/ch11-01-chapter-card.wav", durationMs: 2310 },
      { file: "/audio/ch11-02-the-aim.wav", durationMs: 5781 },
      { file: "/audio/ch11-03-the-person.wav", durationMs: 4843 },
      { file: "/audio/still-becoming.wav", durationMs: 2124 }
    ]
  }
];
