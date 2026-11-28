'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePageMode } from '@/context/PageModeContext';
import useIsAppsDomain from '@/hooks/useIsAppsDomain';
import useTheme from '@/hooks/useTheme';
import { Briefcase, Feather, Menu, X, ExternalLink, Sun, Moon } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
}

interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

const MOBILE_MENU_ID = 'mobile-menu';

const professionalNavItems: NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#apps', label: 'Apps' },
  { href: '#about', label: 'About Me' },
  { href: '#contact', label: 'Contact' },
  { href: '/resume.pdf', label: 'Resume', external: true }
];

const personalNavItems: NavItem[] = [
  { href: '#home', label: 'Home' },
  { href: '#poetry', label: 'Poetry' },
  { href: '#contact', label: 'Contact' }
];

const appsDomainNavItems: NavItem[] = [
  { href: '#apps', label: 'Apps' },
  { href: '#about', label: 'About Me' },
  { href: '#contact', label: 'Contact' }
];

const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Scroll to an in-page section, put its hash in the URL (keeping the query
   string, so ?kind= and ?project= survive) and move focus to it so the next
   Tab continues from there. */
const goToSection = (hash: string): boolean => {
  const target = document.getElementById(hash.slice(1));
  if (!target) return false;

  // Land the section's top edge at the top of the viewport, as before (and as
  // a native, no-JS jump does); the fixed header sits over the section's top
  // padding.
  const top = target.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });

  // null state: Next's patched pushState copies its own router state in, so
  // Back/Forward stay client-side instead of reloading the page
  const url = new URL(window.location.href);
  url.hash = hash;
  if (url.href !== window.location.href) {
    window.history.pushState(null, '', url);
  }

  if (!target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
    target.setAttribute('data-nav-target', '');
  }
  target.focus({ preventScroll: true });
  return true;
};

const Navigation: React.FC<NavigationProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { mode, toggleMode } = usePageMode();
  const showApps = useIsAppsDomain();
  const { theme, toggleTheme } = useTheme();
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [activeSection]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // While the menu is open: Escape closes it and returns focus to the
  // hamburger; a press anywhere outside the menu and the hamburger closes it.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      hamburgerRef.current?.focus();
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (menuRef.current?.contains(target) || hamburgerRef.current?.contains(target)) return;
      setIsMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen]);

  const navItems = showApps
    ? appsDomainNavItems
    : mode === 'professional' ? professionalNavItems : personalNavItems;

  const closeMenu = () => setIsMenuOpen(false);

  // Real links: without JavaScript, or with a modifier key (new tab/window),
  // the browser handles them natively.
  const handleSectionClick = (event: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (goToSection(hash)) event.preventDefault();
  };

  const switchMode = (next: 'professional' | 'personal') => {
    if (mode === next) return;
    // The section hash belongs to the view being left; drop it so the URL
    // doesn't point at a section the new view doesn't have
    if (window.location.hash) {
      const url = new URL(window.location.href);
      url.hash = '';
      window.history.replaceState(null, '', url);
    }
    toggleMode();
  };

  const homeHash = showApps ? '#apps' : '#home';

  return (
    <nav className={`nav ${isScrolled ? 'nav-scrolled' : ''}`} aria-label="Main">
      <div className="nav-container">
        <a
          href={homeHash}
          className="logo"
          aria-label="Abishek Moses Raj, back to top"
          onClick={(e) => { handleSectionClick(e, homeHash); closeMenu(); }}
        >
          <img src="/favicon.svg" alt="" className="logo-svg" width={40} height={40} />
        </a>

        <ul className="nav-links">
          {navItems.map(({ href, label, external }) => {
            if (external) {
              return (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link nav-link-external"
                  >
                    {label}
                    <ExternalLink size={11} className="nav-external-icon" aria-hidden="true" />
                  </a>
                </li>
              );
            }
            const isActive = activeSection === href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleSectionClick(e, href)}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="nav-actions">
          {!showApps && (
          /* Desktop only (hidden at phone width, where the menu carries it).
             The switch is the one control assistive tech sees; the two icons
             either side are mouse shortcuts for the same setting. */
          <div className="mode-toggle">
            <button
              type="button"
              className={`mode-icon-btn ${mode === 'professional' ? 'active' : ''}`}
              onClick={() => switchMode('professional')}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Briefcase size={18} />
              <span className="mode-tooltip">Professional</span>
            </button>
            <button
              type="button"
              role="switch"
              className="toggle-switch"
              onClick={() => switchMode(mode === 'professional' ? 'personal' : 'professional')}
              aria-checked={mode === 'personal'}
              aria-label="Poetry mode"
              title={mode === 'personal' ? 'Poetry mode is on' : 'Poetry mode is off'}
            >
              <span className={`toggle-slider ${mode === 'personal' ? 'personal' : ''}`} />
            </button>
            <button
              type="button"
              className={`mode-icon-btn ${mode === 'personal' ? 'active' : ''}`}
              onClick={() => switchMode('personal')}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Feather size={18} />
              <span className="mode-tooltip">Poetry</span>
            </button>
          </div>
          )}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={theme === 'light' ? 'Dark theme' : 'Light theme'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            type="button"
            ref={hamburgerRef}
            className="nav-hamburger"
            onClick={() => setIsMenuOpen(open => !open)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Always in the DOM so aria-controls resolves; hidden when closed */}
      <div
        id={MOBILE_MENU_ID}
        ref={menuRef}
        className="mobile-menu-dropdown"
        hidden={!isMenuOpen}
      >
        <ul className="mobile-menu-list">
          {navItems.map(({ href, label, external }) => {
            if (external) {
              return (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-menu-item mobile-menu-item-external"
                    onClick={closeMenu}
                  >
                    {label}
                    <ExternalLink size={12} className="nav-external-icon" aria-hidden="true" />
                  </a>
                </li>
              );
            }
            const isActive = activeSection === href.slice(1);
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`mobile-menu-item ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => { handleSectionClick(e, href); closeMenu(); }}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {!showApps && (
          <div className="mobile-mode-switch" role="group" aria-label="Page mode">
            {([
              { value: 'professional', label: 'Professional', Icon: Briefcase },
              { value: 'personal', label: 'Poetry', Icon: Feather }
            ] as const).map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                className={`mobile-mode-option ${mode === value ? 'active' : ''}`}
                aria-pressed={mode === value}
                onClick={() => {
                  if (mode === value) return;
                  switchMode(value);
                  setIsMenuOpen(false);
                  hamburgerRef.current?.focus();
                }}
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
