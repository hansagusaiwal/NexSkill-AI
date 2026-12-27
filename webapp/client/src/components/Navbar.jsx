import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GradText, PrimaryBtn } from './UI';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { label: 'Features', path: '/' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-[5vw]
        ${scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-[rgba(0,0,0,0.08)]'
          : 'bg-white/80 backdrop-blur-xl border-b border-transparent'
        }`}
    >
      <div className="max-w-[1200px] mx-auto h-[66px] flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-extrabold text-base font-heading"
            style={{ background: 'linear-gradient(135deg,#2563eb,#0ea5e9)', boxShadow: '0 2px 8px rgba(37,99,235,0.35)' }}
          >
            N
          </div>
          <span className="font-heading font-extrabold text-lg text-t1">
            NexSkill <GradText>AI</GradText>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {navLinks.map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              className={`text-sm font-medium px-3.5 py-1.5 rounded-lg transition-colors duration-200 no-underline
                ${isActive(path) ? 'bg-blue-50 text-blue-600' : 'text-t2 hover:text-t1'}`}
            >
              {label}
            </Link>
          ))}
          <div className="w-px h-5 bg-[rgba(0,0,0,0.08)] mx-2" />
          <Link to="/upload">
            <PrimaryBtn className="!py-2 !px-5 !text-[13px]">Get Started →</PrimaryBtn>
          </Link>
        </div>
      </div>
    </nav>
  );
}
