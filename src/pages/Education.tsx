import { education } from "../data/profile";
import { usePageMeta } from "../lib/usePageMeta";

export default function Education() {
  usePageMeta(
    "Education - Hemant",
    "Hemant's schools, approved academic results, leadership and what comes next."
  );

  return (
    <article className="prose">
      <p className="eyebrow">Education</p>
      <h1>Education and results</h1>

      <h2>Schools</h2>
      <ul>
        {education.schools.map((school) => (
          <li key={school.name}>
            <strong>{school.name}</strong> - {school.detail}
          </li>
        ))}
      </ul>

      <h2>Results</h2>
      <ul>
        {education.results.map((result) => (
          <li key={result.label}>
            <strong>{result.label}:</strong> {result.value}
          </li>
        ))}
      </ul>

      <h2>Leadership</h2>
      <ul>
        {education.leadership.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Now</h2>
      <p>{education.now}</p>
      <p>
        <strong>Next:</strong> {education.next}
      </p>
    </article>
  );
}
