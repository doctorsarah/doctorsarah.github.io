import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const page = window.location.pathname.includes('journal') ? 'journal' : 'about';

function SunIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" /></svg>;
}

function MoonIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 15.3A8.9 8.9 0 0 1 8.7 3.3 9 9 0 1 0 20.7 15.3Z" /></svg>;
}

function Page() {
  const [isDark, setIsDark] = useState(() => window.localStorage.getItem('nokeniad-theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    window.localStorage.setItem('nokeniad-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const isJournal = page === 'journal';
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Kenia Dominguez home"><span className="brand-mark">K</span><span>Kenia Dominguez</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/">Home</a><a className={!isJournal ? 'active' : ''} href="/about.html">About Kenia</a><a className={isJournal ? 'active' : ''} href="/journal.html">Journal</a>
        </nav>
        <button className="theme-toggle" type="button" onClick={() => setIsDark((current) => !current)} aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}><span className="toggle-icon">{isDark ? <SunIcon /> : <MoonIcon />}</span><span className="toggle-label">{isDark ? 'Light' : 'Dark'}</span></button>
      </header>
      <main className="inner-page">
        <p className="eyebrow"><span /> {isJournal ? 'A living collection' : 'A little context'}</p>
        <h1>{isJournal ? <>Notes from the<br /><em>quiet hours.</em></> : <>Meet Kenia,<br /><em>gently curious.</em></>}</h1>
        {isJournal ? <div className="journal-grid"><article><p className="post-date">03.10.24</p><h2>The shape of a slower morning</h2><p>Some days begin before the day has decided what it wants to be. A cup of tea, an open window, and ten unhurried minutes can be enough to make room for better thoughts.</p><a className="text-link" href="/">Return home <span>↗</span></a></article><article><p className="post-date">14.08.24</p><h2>Keep a place for wonder</h2><p>Wonder does not always arrive with a grand view. Often it hides in familiar places, waiting for our attention to become generous again.</p><a className="text-link" href="/">Return home <span>↗</span></a></article></div> : <div className="about-grid"><div><p>I am a sophomore at Bob Jones University in Greenville, South Carolina, studying Criminal Justice with a minor in Political Science.</p><p>For work, I am a babysitter. I am also a member of Mount Calvary Baptist Church, and I enjoy baking, working out, and reading. This site is a place to share a little more about who I am and what I am learning.</p><a className="button button-primary" href="/journal.html">Visit the journal <span>↗</span></a></div><img src="/fall_picture.jpg" alt="Sunlight over a calm lake in a forest" /></div>}
      </main>
      <footer className="site-footer"><span>© 2024 Kenia Dominguez</span><span className="footer-rule" /><span>Learning with purpose</span></footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><Page /></StrictMode>);
