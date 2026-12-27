import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { usePageMeta } from "../lib/usePageMeta";

export default function About() {
  usePageMeta(
    "About Hemant - background and direction",
    "Computer Science applicant from Sikar, Rajasthan. A gap year of building, basketball and applications."
  );

  return (
    <article className="prose">
      <p className="eyebrow">About</p>
      <h1>Hemant</h1>
      <p className="lede">{profile.identity}</p>

      {profile.about.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <div className="facts" aria-label="Quick facts">
        <div className="fact">
          <dt>Focus</dt>
          <dd>{profile.eyebrow.split(" · ")[0]}</dd>
        </div>
        <div className="fact">
          <dt>Based in</dt>
          <dd>{profile.location}</dd>
        </div>
        <div className="fact">
          <dt>Line</dt>
          <dd>{profile.tagline}</dd>
        </div>
      </div>

      <p>
        <Link to="/education">Education and results</Link> and{" "}
        <Link to="/projects">project details</Link> live on their own pages.
      </p>
    </article>
  );
}
