import type { StatusTone } from "../data/projects";

const modifier: Record<StatusTone, string> = {
  completed: "status--completed",
  progress: "status--progress",
  concept: "status--concept"
};

export default function StatusBadge({ status, tone }: { status: string; tone: StatusTone }) {
  return <span className={`status ${modifier[tone]}`}>{status}</span>;
}
