import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SignedIn, SignedOut, UserButton, useUser } from '@clerk/clerk-react';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/recipes', label: 'Explore' },
  { to: '/favorites', label: 'Favorites' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useUser();

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
      isActive ? 'bg-leaf-100 text-leaf-700' : 'text-ink/70 hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-leaf-100 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-display text-xl font-extrabold text-leaf-700" onClick={() => setOpen(false)}>
          Pantry<span className="text-saffron-500">Pal</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>{l.label}</NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <SignedOut>
            <Link to="/sign-in" className="btn-secondary">Sign in</Link>
            <Link to="/sign-up" className="btn-primary">Sign up</Link>
          </SignedOut>
          <SignedIn>
            <span className="text-sm font-semibold">{user?.firstName || user?.username || 'Chef'}</span>
            <UserButton />
          </SignedIn>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-leaf-100 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-ink" fill="none" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="space-y-1 border-t border-leaf-100 px-4 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={(s) => `block ${linkClass(s)}`} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <div className="flex items-center gap-3 pt-3">
            <SignedOut>
              <Link to="/sign-in" className="btn-secondary" onClick={() => setOpen(false)}>Sign in</Link>
              <Link to="/sign-up" className="btn-primary" onClick={() => setOpen(false)}>Sign up</Link>
            </SignedOut>
            <SignedIn>
              <UserButton />
              <span className="text-sm font-semibold">{user?.firstName || user?.username || 'Chef'}</span>
            </SignedIn>
          </div>
        </div>
      )}
    </header>
  );
}
