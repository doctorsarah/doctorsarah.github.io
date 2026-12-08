import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Kenia', href: '/about.html' },
  { label: 'Journal', href: '/journal.html' },
];

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.7 15.3A8.9 8.9 0 0 1 8.7 3.3 9 9 0 1 0 20.7 15.3Z" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = window.localStorage.getItem('nokeniad-theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    window.localStorage.setItem('nokeniad-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Kenia Dominguez home">
          <span className="brand-mark">K</span>
          <span>Kenia Dominguez</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a className={item.label === 'Home' ? 'active' : ''} href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={() => setIsDark((current) => !current)}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="toggle-icon">{isDark ? <SunIcon /> : <MoonIcon />}</span>
          <span className="toggle-label">{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Kenia Dominguez / Greenville, South Carolina</p>
            <h1 id="hero-title">Curious by nature,<br /><em>purposeful by choice.</em></h1>
            <p className="hero-description">
              I am a sophomore at Bob Jones University studying Criminal Justice with a minor in Political Science. This is a small place to share what I am learning, making, and enjoying along the way.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/about.html">Get to know me <ArrowUpRight /></a>
              <a className="text-link" href="/journal.html">Read the journal <span>↗</span></a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <p>Babysitter, reader, baker,<br />and lifelong learner.<strong>— A few things about Kenia</strong></p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="image-frame">
              <img src="/fall_picture.jpg" alt="A peaceful lake framed by sunlit autumn trees" />
              <div className="image-caption"><span>01</span><span>a quiet moment in nature</span></div>
            </div>
            <div className="visual-stamp">BASED<br /><strong>SC</strong></div>
            <span className="visual-dot dot-one" />
            <span className="visual-dot dot-two" />
          </div>
        </section>

        <section className="feature-strip" aria-label="What you will find here">
          <article className="feature-card">
            <span className="feature-number">01</span>
            <div><h2>Criminal Justice</h2><p>Studying how justice, public service, and thoughtful leadership can shape communities.</p></div>
          </article>
          <article className="feature-card">
            <span className="feature-number">02</span>
            <div><h2>Political Science</h2><p>Exploring the ideas, institutions, and conversations that influence the world around us.</p></div>
          </article>
          <article className="feature-card">
            <span className="feature-number">03</span>
            <div><h2>Life outside class</h2><p>Time spent babysitting, baking, working out, reading, and serving at Mount Calvary Baptist Church.</p></div>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2024 Kenia Dominguez</span>
        <span className="footer-rule" />
        <span>Learning with purpose</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
);
