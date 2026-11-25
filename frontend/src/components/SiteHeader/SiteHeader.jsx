import { useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';

import Button from '@/components/Button/Button';
import Icon from '@/components/Icon/Icon';
import LanguageSwitch from '@/components/LanguageSwitch/LanguageSwitch';
import ThemeSwitch from '@/components/ThemeSwitch/ThemeSwitch';
import { useCurrentUser } from '@/features/auth/currentUser/useCurrentUser';
import { useSignOut } from '@/features/auth/currentUser/useSignOut';
import { useT } from '@/languages/useT';

import styles from './SiteHeaderStyle.module.css';
import translations from './SiteHeaderTranslation.json';

// Width of the fade at the right edge of the sections when they scroll (the mask of .nav in the CSS)
const FADE = 24;

// The top of every page: the name of the library, the sections the user can open, the language and the theme, and
// its session.
// A guest sees the catalog and how to sign in; a reader its loans too; a librarian the management as well
export default function SiteHeader() {
  const t = useT(translations);
  const { user } = useCurrentUser();
  const signOut = useSignOut();
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);

  // When the sections scroll, the open one is brought clear of the fade at their right edge
  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector('[aria-current="page"]');
    if (!active) return;
    const hidden = active.getBoundingClientRect().right + FADE - nav.getBoundingClientRect().right;
    if (hidden > 0) nav.scrollLeft += hidden;
  }, [location.pathname, user]);

  const links = [{ to: '/', label: t('catalog'), end: true }];
  if (user) links.push({ to: '/loans', label: t('loans') });
  if (user?.role === 'librarian') links.push({ to: '/admin', label: t('admin') });

  async function leave() {
    if (await signOut()) navigate('/');
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand}>
          Vidal<span className={styles.light}>Library</span>
        </NavLink>

        <nav ref={navRef} className={styles.nav} aria-label={t('sections')}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => [styles.link, isActive && styles.active].filter(Boolean).join(' ')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.prefs}>
          <LanguageSwitch />
          <ThemeSwitch />
        </div>

        <div className={styles.session}>
          {user === null && (
            <Button
              variant="secondary"
              to="/login"
              state={location.pathname === '/login' ? undefined : { from: location.pathname + location.search }}
            >
              {t('signIn')}
            </Button>
          )}
          {user && (
            <>
              <span className={styles.who}>
                <Icon name="user" size={16} />
                <span className={styles.whoName}>{user.name}</span>
              </span>
              <Button variant="ghost" onClick={leave} aria-label={t('signOut')} title={t('signOut')}>
                <Icon name="signOut" size={16} />
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
