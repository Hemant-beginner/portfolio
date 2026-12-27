import { skillGroups } from "../data/profile";
import { usePageMeta } from "../lib/usePageMeta";

export default function Skills() {
  usePageMeta(
    "Skills - Hemant",
    "What Hemant builds, designs, leads, communicates and is currently learning."
  );

  return (
    <article>
      <p className="eyebrow">Skills</p>
      <h1>What I work with</h1>

      <div className="grid section">
        {skillGroups.map((group) => (
          <section key={group.title} className="card" aria-labelledby={`skill-${group.title}`}>
            <h2 id={`skill-${group.title}`} style={{ fontSize: "1.2rem" }}>
              {group.title}
            </h2>
            <p>{group.items}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
