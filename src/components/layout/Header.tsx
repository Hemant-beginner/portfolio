import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/journey', label: 'Journey' },
  { to: '/about', label: 'About' },
  { to: '/basketball', label: 'Athletics' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-3 z-40 w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
      <div className="w-full h-[58px] px-3 sm:px-5 rounded-full bg-[var(--nav-bg)] backdrop-blur-xl border border-[var(--border-subtle)] flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="Hemant Choudhary home"
          className="min-h-[44px] min-w-[44px] justify-center sm:justify-start inline-flex items-center gap-2.5 text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-amber)] transition-colors whitespace-nowrap"
        >
          <span className="w-8 h-8 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] flex items-center justify-center text-xs font-bold text-[var(--text-primary)]">
            HC
          </span>
          <span className="font-heading text-sm font-bold hidden sm:inline">
            Hemant Choudhary
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `min-h-[44px] px-3.5 py-2 rounded-full text-sm transition-colors inline-flex items-center whitespace-nowrap ${isActive
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                }`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            className="w-11 h-11 inline-flex items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-amber)] hover:border-[var(--accent-amber)] transition-colors cursor-pointer"
          >
            {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>

          <Link
            to="/contact"
            className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--text-primary)] text-[var(--bg-primary)] text-sm font-semibold hover:bg-[var(--accent-amber)] hover:text-[var(--text-on-accent)] transition-colors whitespace-nowrap"
          >
            <span>Get in touch</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden mt-2 rounded-2xl border border-[var(--border-subtle)] px-4 py-4 flex flex-col gap-1.5 bg-[var(--bg-primary)]"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `min-h-[44px] px-4 py-2.5 rounded-xl text-sm transition-colors flex items-center ${isActive
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'
                }`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};
