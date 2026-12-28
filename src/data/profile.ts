export const profile = {
  name: "Hemant",
  eyebrow: "Computer Science applicant · creative mind · student and athlete",
  identity: "Computer Science applicant - a creative mind with student and sport interests.",
  tagline: "Still becoming.",
  intro:
    "I am Hemant. I build for the web, play basketball, and I am applying to study Computer Science in the United States. This is the work and the story so far.",
  location: "Sikar, Rajasthan, India",
  about: [
    "I am from Sikar, Rajasthan, and I am in a gap year after Class 12. My first pull toward computers came through Scratch in Class 6. By Class 9 I was part of a team building a website for my city, and around 2022 a mentor taught me HTML, CSS and JavaScript. Since then I have kept building: client websites, small tools, and AI-assisted projects, alongside hackathons and workshops.",
    "Basketball shaped how I work. I was tall enough to be put at centre, but I moved to forward, where I defend, block shots and pass. As under-19 captain I arrived early to lead warm-ups and taught juniors what I was learning. The sport gave me discipline, a way to handle losses and injuries, and the habit of taking responsibility for a group.",
    "Class 12 was a lesson in attention. I was balancing long practices, injury, illness and study, and my result was lower than I expected: 73% overall, or 76.4% across my top five subjects. I took that information seriously. During the gap year I raised my SAT from 1140 to a 1360 superscore (1340 in one sitting), scored in the 90th percentile in JEE Main without formal coaching, and went back to work, projects and training.",
    "I have also spoken about being turned down by Mayoor School, Ajmer, in connection with my surname. That stayed with me, and it is one reason I use the name Hemant without a surname in public. I am still becoming, and the next step I want is Computer Science in the US."
  ]
} as const;

export type SkillGroup = {
  title: string;
  items: string;
};

export const skillGroups: SkillGroup[] = [
  { title: "Build", items: "HTML · CSS · JavaScript · responsive web pages · AI-assisted development" },
  { title: "Design", items: "Interface and product design · visual storytelling · prototypes and clear documentation" },
  { title: "Lead and teach", items: "Team captaincy · running warm-ups and routines · teaching juniors" },
  { title: "Communicate", items: "English and Hindi · written documentation · presenting my work" },
  {
    title: "Currently learning",
    items: "Computer Science fundamentals · SAT Reading & Writing · 3D and cinematic web experiences"
  }
];

export type EducationResult = {
  label: string;
  value: string;
};

export const education = {
  schools: [
    { name: "Matrix High School", detail: "Classes 6-8" },
    { name: "Chitrakoot Public School & Research Centre", detail: "Classes 9-10" },
    { name: "Bhartiya Public School", detail: "Classes 11-12 (Class of 2026)" }
  ],
  results: [
    { label: "Class 11", value: "90.00%" },
    { label: "Class 12", value: "76.4% (best five subjects · 73% overall)" },
    { label: "JEE Main", value: "90th percentile, without formal coaching" },
    { label: "SAT", value: "1360 superscore; 1340 highest single sitting (Math 760, Reading & Writing 580)" }
  ] satisfies EducationResult[],
  leadership: [
    "Under-19 basketball captain",
    "School sports captain",
    "Discipline committee member"
  ],
  now: "Gap year (2026-present): self-directed Computer Science, web development and project work.",
  next: "applying to Computer Science programmes in the United States."
};

export const contact = {
  intro: "The best way to reach me is email: Hemantchoudharysikar23@gmail.com.",
  blurb:
    "I am open to questions about my work, projects, and Computer Science opportunities. I am based in Sikar, Rajasthan, India.",
  rows: [
    {
      label: "Email",
      value: "Hemantchoudharysikar23@gmail.com",
      href: "mailto:Hemantchoudharysikar23@gmail.com"
    },
    {
      label: "GitHub",
      value: "https://github.com/Hemant-beginner",
      href: "https://github.com/Hemant-beginner"
    }
  ]
};
