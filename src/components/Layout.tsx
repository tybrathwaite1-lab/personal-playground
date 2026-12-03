import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Archive,
  CalendarDays,
  Compass,
  Globe,
  House,
  Library,
  MapPin,
  Menu,
  Newspaper,
  Radio,
  NotebookPen,
  RotateCcw,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { href, type RouteName } from '../hooks/useRoute';
import { AtmospherePicker } from './AtmospherePicker';
import { InPageLink } from './InPageLink';
import { useStore } from '../hooks/useStore';
import { useSync } from '../hooks/useSync';

export const NAV: { route: RouteName; label: string; short: string; num: string; jp: string; icon: typeof House }[] = [
  { route: 'home', label: 'Home', short: 'Home', num: '00', jp: '表紙', icon: House },
  { route: 'discover', label: 'Discovery Engine', short: 'Discover', num: '01', jp: '発見', icon: Compass },
  { route: 'plan', label: 'Plan an Outing', short: 'Plan', num: '01B', jp: '計画', icon: CalendarDays },
  { route: 'interests', label: 'My Interests', short: 'Interests', num: '02', jp: '興味', icon: Sparkles },
  { route: 'pulse', label: 'The Local Pulse', short: 'Pulse', num: '03A', jp: '今', icon: Radio },
  { route: 'local', label: 'Local Playground', short: 'Local', num: '03', jp: '地元', icon: MapPin },
  { route: 'drop', label: 'The Weekly Drop', short: 'Drop', num: '09', jp: '発見', icon: Newspaper },
  { route: 'digital', label: 'Digital Playground', short: 'Digital', num: '04', jp: '電子', icon: Globe },
  { route: 'rediscover', label: 'Rediscover', short: 'Rediscover', num: '05', jp: '再発見', icon: RotateCcw },
  { route: 'collection', label: 'My Collection', short: 'Collection', num: '06', jp: '収集', icon: Library },
  { route: 'notes', label: 'Field Notes', short: 'Notes', num: '07', jp: '手帳', icon: NotebookPen },
];

const BOTTOM: RouteName[] = ['home', 'pulse', 'discover', 'collection'];
/** Desktop top bar; everything else lives in the Index menu. */
const DESKTOP: RouteName[] = ['pulse', 'discover', 'plan', 'drop', 'local', 'digital', 'collection'];

function useOnline() {
  const [online, setOnline] = useState(() => navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return online;
}

export function Layout({ current, children }: { current: RouteName; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { toast, storageOk } = useStore();
  const online = useOnline();
  /** The current section's name when the bottom tabs don't show it (it lives in the menu). */
  const hereLabel = BOTTOM.includes(current) ? null : ([...NAV, { route: 'backup' as RouteName, short: 'Settings' }].find((n) => n.route === current)?.short ?? null);
  const sync = useSync();
  /** The button that opened the menu, so closing it (Escape or ×) hands focus back there. */
  const opener = useRef<HTMLElement | null>(null);
  const openMenu = (e: { currentTarget: HTMLElement }) => {
    opener.current = e.currentTarget;
    setMenuOpen(true);
  };
  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => opener.current?.focus());
  };

  // Choosing a section closes the menu; focus then belongs to the new page, not the opener.
  useEffect(() => setMenuOpen(false), [current]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      requestAnimationFrame(() => opener.current?.focus());
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div className="min-h-dvh">
      {/* In-page link: moves focus to <main> without replacing the route in the URL. */}
      <InPageLink to="main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:bg-paper focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </InPageLink>

      {/* ── Top bar ─────────────────────────────────────────── */}
      <header data-shell="header" className="pt-safe atmos-rule sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex min-w-0 items-baseline gap-3">
            <a href={href('home')} className="flex items-baseline gap-3" aria-label="Personal Playground — home">
              <span data-shell="wordmark" className="display text-xl tracking-normal">
                Personal Playground<span className="text-rust">.</span>
              </span>
              <span data-shell="issue" className="label hidden sm:inline lg:hidden xl:inline">Vol. 02</span>
            </a>
            {/* Where you are, on phones and tablets, when the section has no tab of its own (Creative
                Build 02). Plain text, not a link; the "More" tab below stays a menu button. */}
            {hereLabel && (
              <span id="shell-here" data-shell="here" className="label truncate text-fg lg:hidden">
                <span className="sr-only">You are in </span>
                {hereLabel}
              </span>
            )}
          </div>
          <nav aria-label="Main" data-shell="nav" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {NAV.filter((n) => DESKTOP.includes(n.route)).map((n) => (
                <li key={n.route}>
                  <a
                    href={href(n.route)}
                    aria-current={current === n.route ? 'page' : undefined}
                    className="nav-link block px-2 py-2 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-paper aria-[current=page]:text-paper"
                  >
                    {n.short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1">
            {sync.status === 'error' && (
              <a href={href('backup')} className="label flex items-center gap-1.5 text-rust" title={sync.error ?? ''}>
                <span className="inline-block h-2 w-2 bg-rust" aria-hidden /> Sync issue
              </a>
            )}
            {!online && (
              <span className="label flex items-center gap-1.5 text-rust" role="status">
                <WifiOff size={14} aria-hidden /> Offline
              </span>
            )}
            <a
              href={href('backup')}
              aria-current={current === 'backup' ? 'page' : undefined}
              data-shell="settings"
              className="hidden items-center gap-1.5 border border-line px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:border-paper/60 hover:text-paper aria-[current=page]:border-rust aria-[current=page]:text-paper lg:inline-flex"
            >
              <Archive size={14} aria-hidden /> Settings
            </a>
            <button
              type="button"
              className="btn-ghost"
              aria-expanded={menuOpen}
              aria-controls="more-menu"
              aria-label="Open menu"
              onClick={openMenu}
            >
              <Menu size={22} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {!storageOk && (
        <div className="border-b border-rust bg-rust/15 px-4 py-2 text-center text-sm" role="alert">
          Your browser is blocking storage (private mode?). Saves won’t persist — export a backup before closing.
        </div>
      )}

      <main id="main" tabIndex={-1} data-shell="main" className="mx-auto max-w-6xl px-4 pb-28 pt-6 md:px-6 md:pt-10 lg:pb-16">
        {children}
      </main>

      <footer data-shell="footer" className="mx-auto hidden max-w-6xl border-t border-line px-6 py-8 lg:block">
        <div className="flex items-center justify-between">
          <p className="label">Stay curious. Play more. Explore freely.</p>
          <p className="font-jp text-xs tracking-[0.3em] text-muted" lang="ja">
            遊び場 · 第一号
          </p>
        </div>
      </footer>

      {/* ── Mobile bottom nav ───────────────────────────────── */}
      <nav aria-label="Primary" data-shell="tabbar" className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 backdrop-blur lg:hidden">
        <ul className="grid grid-cols-5">
          {NAV.filter((n) => BOTTOM.includes(n.route)).map((n) => {
            const Icon = n.icon;
            const active = current === n.route;
            return (
              <li key={n.route}>
                <a
                  href={href(n.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`tab-link relative flex h-16 flex-col items-center justify-center gap-1 ${active ? 'text-paper' : 'text-muted'}`}
                >
                  <Icon size={20} aria-hidden className={active ? 'text-rust' : ''} />
                  <span className="font-mono text-[10px] uppercase tracking-wider">{n.short}</span>
                </a>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={openMenu}
              aria-expanded={menuOpen}
              aria-controls="more-menu"
              aria-describedby={hereLabel ? 'shell-here' : undefined}
              className={`flex h-16 w-full flex-col items-center justify-center gap-1 ${
                !BOTTOM.includes(current) ? 'text-paper' : 'text-muted'
              }`}
            >
              <Menu size={20} aria-hidden className={!BOTTOM.includes(current) ? 'text-rust' : ''} />
              <span className="font-mono text-[10px] uppercase tracking-wider">More</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* ── Full menu ───────────────────────────────────────── */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-ink" id="more-menu" data-shell="menu" role="dialog" aria-modal="true" aria-label="All sections">
          <div className="pt-safe flex h-14 items-center justify-between border-b border-line px-4">
            <span data-shell="menu-title" className="label">Contents · 目次</span>
            <button type="button" className="btn-ghost" onClick={closeMenu} aria-label="Close menu" autoFocus>
              <X size={22} aria-hidden />
            </button>
          </div>
          <ul className="px-4 py-2">
            {[...NAV, { route: 'backup' as RouteName, label: 'Backup & Settings', short: 'Backup', num: '08', jp: '保管', icon: Archive }].map((n) => (
              <li key={n.route} className="border-b border-line">
                <a href={href(n.route)} className="flex items-baseline gap-4 py-3.5" aria-current={current === n.route ? 'page' : undefined}>
                  <span data-shell="menu-num" className="font-mono text-xs text-rust">{n.num}</span>
                  <span data-shell="menu-label" className={`display text-3xl ${current === n.route ? 'text-rust' : ''}`}>{n.label}</span>
                  <span className="ml-auto font-jp text-xs text-muted" lang="ja">
                    {n.jp}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <AtmospherePicker className="px-4 pb-10 pt-6" />
        </div>
      )}

      {/* ── Toast ───────────────────────────────────────────── */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 lg:bottom-8">
        {toast && (
          <div className="animate-rise border border-line bg-paper px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
