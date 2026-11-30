import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="py-24 flex flex-col items-center text-center gap-5">
      <span className="text-sm font-semibold text-[var(--accent-amber)]">
        404, route not found
      </span>
      <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
        Page not found.
      </h1>
      <p className="text-base text-[var(--text-secondary)] max-w-md">
        The route you requested does not exist or was moved.
      </p>
      <div className="pt-2">
        <Link to="/" className="btn-primary">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Back to home</span>
        </Link>
      </div>
    </div>
  );
};
