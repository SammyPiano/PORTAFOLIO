import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio'
import type { Translation } from '../data/portfolio'

export default function Hero({ copy }: { copy: Translation }) {
  const [portraitLoaded, setPortraitLoaded] = useState(false)
  const [portraitIndex, setPortraitIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalId = window.setInterval(() => {
      setPortraitIndex((current) => (current + 1) % 2)
    }, 9000)

    return () => window.clearInterval(intervalId)
  }, [])

  const portraitSrc = portraitIndex === 1
    ? portfolio.portraitSecond
    : portfolio.portrait
  const portraitFrameClass = portraitIndex === 0 ? 'portrait-frame--original' : 'portrait-frame--second'

  return (
    <section className={`hero section-wrap${portraitLoaded ? ' has-portrait' : ''}`} id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> {copy.ui.hero.eyebrow}</p>
        <h1 id="hero-title">Argenis Samuel <span>Castaños Santana</span></h1>
        <p className="hero-role">{copy.role}</p>
        <p className="hero-intro">{copy.intro}</p>
        <p className="location"><MapPin size={15} aria-hidden="true" /> {copy.location}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#proyecto">{copy.ui.hero.projectButton} <ArrowDownRight size={17} aria-hidden="true" /></a>
          <a className="button button-secondary" href="#contacto">{copy.ui.hero.contactButton} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <figure className={`portrait-frame ${portraitFrameClass}${portraitLoaded ? ' is-loaded' : ''}`} aria-hidden={!portraitLoaded}>
        <img
          className={`portrait-image ${portraitIndex === 0 ? 'portrait-image--original' : 'portrait-image--second'}`}
          key={portraitSrc}
          src={portraitSrc}
          alt={copy.ui.hero.portraitAlt}
          onLoad={() => setPortraitLoaded(true)}
          onError={() => setPortraitLoaded(false)}
        />
        <figcaption>Argenis Samuel Castaños Santana</figcaption>
      </figure>
      <a className="scroll-cue" href="#sobre-mi" aria-label="Continuar a la sección Sobre mí">
        <span>{copy.ui.hero.continueText}</span><ArrowDownRight size={15} aria-hidden="true" />
      </a>
    </section>
  )
}
