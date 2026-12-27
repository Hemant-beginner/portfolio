import { Link } from "react-router-dom";
import { usePageMeta } from "../lib/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found - Hemant", "This page does not exist.");

  return (
    <article className="not-found">
      <p className="not-found__code" aria-hidden="true">
        404
      </p>
      <h1>This page is not here</h1>
      <p className="lede">
        The address may be wrong, or the page may have moved. Nothing was lost.
      </p>
      <p>
        <Link to="/">Go home</Link> or <Link to="/projects">browse projects</Link>.
      </p>
    </article>
  );
}
