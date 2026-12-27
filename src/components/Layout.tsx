import { NavLink, Outlet } from "react-router-dom";
import { contact } from "../data/profile";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/education", label: "Education" },
  { to: "/contact", label: "Contact" }
];

export default function Layout() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to="/" className="wordmark" aria-label="Hemant, home">
            Hemant<span>.</span>
          </NavLink>
          <nav className="site-nav" aria-label="Main">
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/story" className="mode-switch">
                  The story <span aria-hidden="true">→</span>
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="main" className="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="site-footer__inner">
          <p className="site-footer__line">Still becoming.</p>
          <ul className="site-footer__links">
            <li>
              <NavLink to="/story">The story</NavLink>
            </li>
            {contact.rows.map((row) => (
              <li key={row.label}>
                <a href={row.href}>{row.label === "Email" ? "Email" : row.label}</a>
              </li>
            ))}
            <li>Sikar, Rajasthan</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
