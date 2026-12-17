import { Moon, Sun } from 'lucide-react'
import type { Theme } from '../App'
import type { Language, Translation } from '../data/portfolio'
import { portfolio } from '../data/portfolio'

type HeaderProps = {
  theme: Theme
  language: Language
  copy: Translation
  onToggleTheme: () => void
  onLanguageChange: (language: Language) => void
}

export default function Header({ theme, language, copy, onToggleTheme, onLanguageChange }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="wordmark" href="#inicio" aria-label={`${portfolio.name}. ${copy.ui.homeLabel}`}>
        <span className="wordmark-mark" aria-hidden="true">AS</span>
        <span>Argenis Castaños</span>
      </a>
      <nav className="primary-nav" aria-label={copy.ui.navigationLabel}>
        <a href="#sobre-mi">{copy.ui.nav.about}</a>
        <a href="#proyecto">{copy.ui.nav.project}</a>
        <a href="#contacto">{copy.ui.nav.contact}</a>
      </nav>
      <div className="language-switch" role="group" aria-label={copy.ui.languageLabel}>
        {(['es', 'en'] as const).map((option) => (
          <button
            aria-pressed={language === option}
            className="language-option"
            key={option}
            onClick={() => onLanguageChange(option)}
            type="button"
          >
            {option.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'light' ? copy.ui.theme.toDark : copy.ui.theme.toLight}
        title={theme === 'light' ? copy.ui.theme.dark : copy.ui.theme.light}
      >
        {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
      </button>
    </header>
  )
}
