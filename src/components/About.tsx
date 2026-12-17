import { useRef, useState } from 'react'
import { CodeXml, Languages, Layers3 } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import type { Translation } from '../data/portfolio'

export default function About({ copy }: { copy: Translation }) {
  const [activeTab, setActiveTab] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const tabs = [
    { id: 'frontend', label: 'Frontend', title: copy.ui.about.skillsTitle, ariaLabel: copy.ui.about.skillsLabel, icon: CodeXml, items: portfolio.skills },
    { id: 'complementary', label: copy.ui.about.complementaryTab, title: copy.ui.about.complementaryTitle, ariaLabel: copy.ui.about.complementaryTitle, icon: Layers3, items: portfolio.additionalTechnologies },
    { id: 'languages', label: copy.ui.about.languagesTitle, title: copy.ui.about.languagesTitle, ariaLabel: copy.ui.about.languagesTitle, icon: Languages, items: copy.languages },
  ]
  const selectedTab = tabs[activeTab]

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = tabs.length - 1
    const nextIndex = event.key === 'ArrowRight'
      ? (index + 1) % tabs.length
      : event.key === 'ArrowLeft'
        ? (index - 1 + tabs.length) % tabs.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? lastIndex
            : null

    if (nextIndex === null) return
    event.preventDefault()
    setActiveTab(nextIndex)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section className="about section-wrap section-block" id="sobre-mi" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">{copy.ui.about.eyebrow}</p>
        <h2 id="about-title">{copy.ui.about.title}</h2>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p className="about-lead">{copy.ui.about.lead}</p>
          <p>{copy.about}</p>
          <p className="education-note"><span className="education-indicator" /> {copy.ui.about.educationNote}</p>
        </div>
        <div className="skills-panel">
          <div className="about-tabs" role="tablist" aria-label={copy.ui.about.tabsLabel}>
            {tabs.map((tab, index) => {
              const Icon = tab.icon
              return (
                <button
                  aria-controls="about-tabpanel"
                  aria-selected={activeTab === index}
                  className="about-tab"
                  id={`about-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => setActiveTab(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  ref={(element) => { tabRefs.current[index] = element }}
                  role="tab"
                  tabIndex={activeTab === index ? 0 : -1}
                  type="button"
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
          <section
            aria-labelledby={`about-tab-${selectedTab.id}`}
            className="about-tabpanel"
            id="about-tabpanel"
            key={selectedTab.id}
            role="tabpanel"
            tabIndex={0}
          >
            <h3>{selectedTab.title}</h3>
            <ul className="skill-list" aria-label={selectedTab.ariaLabel}>
              {selectedTab.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>
      </div>
    </section>
  )
}
