import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Header from './components/Header'
import Hero from './components/Hero'
import Project from './components/Project'
import { portfolio, translations, type Language } from './data/portfolio'

export type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  const savedTheme = window.localStorage.getItem('portfolio-theme')
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getInitialLanguage(): Language {
  return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'es'
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem('portfolio-language', language)
    document.title = copy.metaTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.metaDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.metaTitle)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.metaDescription)
  }, [copy, language])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#contenido">{copy.ui.skipToContent}</a>
      <Header
        theme={theme}
        language={language}
        copy={copy}
        onLanguageChange={setLanguage}
        onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
      />
      <main id="contenido">
        <Hero copy={copy} />
        <About copy={copy} />
        <Project copy={copy} />
        <Contact copy={copy} />
      </main>
      <footer className="site-footer section-wrap">
        <a className="footer-name" href="#inicio">{portfolio.name}</a>
        <span>{copy.ui.footer.tagline}</span>
        <a href="#inicio" className="back-to-top">{copy.ui.footer.backToTop}</a>
      </footer>
    </div>
  )
}
