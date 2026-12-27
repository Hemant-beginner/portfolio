import { contact } from "../data/profile";
import { usePageMeta } from "../lib/usePageMeta";

export default function Contact() {
  usePageMeta("Contact - Hemant", "How to reach Hemant by email or GitHub.");

  return (
    <article className="prose">
      <p className="eyebrow">Contact</p>
      <h1>Get in touch</h1>
      <p className="lede">{contact.intro}</p>
      <p>{contact.blurb}</p>

      <dl className="facts">
        {contact.rows.map((row) => (
          <div className="fact" key={row.label}>
            <dt>{row.label}</dt>
            <dd style={{ fontSize: "1rem" }}>
              <a href={row.href}>{row.value}</a>
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
