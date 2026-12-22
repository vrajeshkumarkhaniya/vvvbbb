import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Sparkles, Moon, Sun, Zap } from 'lucide-react';
import QuoteEstimator from './components/QuoteEstimator';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const themeIcon = useMemo(() => theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />, [theme]);

  return (
    <div className="app-wrapper">
      <div className="ambient-bg" aria-hidden="true" />
      <header className="navbar">
        <nav className="container navbar-inner" aria-label="Main Navigation">
          <a href="#top" className="brand" aria-label="Vrajesh Studio Home">
            <span className="brand-mark" aria-hidden="true"><Sparkles size={18} /></span>
            <span aria-hidden="true">Vrajesh Studio</span>
          </a>
          <div className="nav-actions">
            <button 
              type="button" 
              className="icon-btn" 
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {themeIcon}
            </button>
          </div>
        </nav>
      </header>
      <main className="container">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="pill" role="status">
              <Zap size={14} aria-hidden="true" />
              <span>Available for new projects</span>
            </div>
            <h1 id="hero-title">Build faster. <br /><span className="gradient-text">Ship smarter.</span></h1>
            <p className="hero-sub">
              High-performance web, mobile, and AI products delivered with autonomous CI/CD pipelines. 
              Get an instant project estimate below.
            </p>
            <QuoteEstimator />
          </div>
        </section>
      </main>
    </div>
  );
}