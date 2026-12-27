export type StatusTone = "completed" | "progress" | "concept";

export type Project = {
  slug: string;
  name: string;
  /** Approved status wording */
  status: string;
  tone: StatusTone;
  oneLiner: string;
  /** Public landing page only. Source code is never linked. */
  url?: string;
  /** Preview image under /projects/ */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "samrish",
    name: "Samrish",
    status: "Completed",
    tone: "completed",
    oneLiner: "Client website for Samrish.",
    url: "https://samrish.in",
    image: "/projects/samrish.png"
  },
  {
    slug: "seeback",
    name: "SeeBack",
    status: "Completed",
    tone: "completed",
    oneLiner:
      "A private Android app that finds a saved screenshot from a few plain words, reading the text on the phone."
  },
  {
    slug: "life-os",
    name: "Life OS",
    status: "Completed",
    tone: "completed",
    oneLiner:
      "A calm task and week-planning app: capture quickly, choose today, and review the week without a score."
  },
  {
    slug: "kiln",
    name: "Kiln",
    status: "Completed",
    tone: "completed",
    oneLiner:
      "A focused workspace and dashboard for tracking builds, tasks, and daily execution."
  },
  {
    slug: "skill-manager",
    name: "Skill Manager",
    status: "Ongoing",
    tone: "progress",
    oneLiner:
      "A local-first control plane for agent skills, MCP servers and tools, with policy you can preview, verify and roll back."
  },
  {
    slug: "agent-control",
    name: "Agent Control",
    status: "Ongoing",
    tone: "progress",
    oneLiner:
      "A Windows console for discovering, tasking and supervising local AI agents, with human approval gates and an activity history."
  },
  {
    slug: "meet-india-journeys",
    name: "Meet India Journeys - Website Redesign",
    status: "Planned",
    tone: "concept",
    oneLiner:
      "A planned redesign of the live website for Meet India Journeys, a Jaipur-based travel company.",
    url: "https://meetindiajourneys.com",
    image: "/projects/meet-india-journeys.png"
  }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
