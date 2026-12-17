import { ArrowUpRight, Check, RotateCcw } from 'lucide-react'
import { portfolio } from '../data/portfolio'
import type { Translation } from '../data/portfolio'

export default function Project({ copy }: { copy: Translation }) {
  const { project } = portfolio

  return (
    <section className="project-section" id="proyecto" aria-labelledby="project-title">
      <div className="section-wrap section-block">
        <div className="section-heading project-heading">
          <p className="eyebrow">{copy.ui.project.eyebrow}</p>
          <h2 id="project-title">{copy.ui.project.title}</h2>
        </div>
        <article className="project-content">
          <div className="project-preview-grid">
            <div className="project-intro">
              <div className="project-title-row">
                <div>
                  <p className="project-type">{copy.ui.project.type}</p>
                  <h3>{project.name}<span className="project-period">01</span></h3>
                </div>
                <a className="button button-primary repository-link" href={project.repository} target="_blank" rel="noreferrer">
                  {copy.ui.project.repositoryButton} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
              <p className="project-description">{copy.ui.project.description}</p>
            </div>
            <figure className="project-screenshot">
              <img src={project.screenshot} alt={copy.ui.project.screenshotAlt} loading="lazy" />
              <figcaption>{copy.ui.project.screenshotCaption}</figcaption>
            </figure>
          </div>
          <div className="project-details">
            <div className="workflow-block">
              <h4>{copy.ui.project.workflowTitle}</h4>
              <ol className="workflow-list">
                {copy.ui.project.workflow.map((step, index) => (
                  <li key={step.title}>
                    <span className="workflow-number">0{index + 1}</span>
                    <div><h5>{step.title}</h5><p>{step.description}</p></div>
                    {index === 0 ? <ArrowUpRight size={16} aria-hidden="true" /> : index === 1 ? <Check size={16} aria-hidden="true" /> : <RotateCcw size={16} aria-hidden="true" />}
                  </li>
                ))}
              </ol>
            </div>
            <div className="stack-block">
              <h4>{copy.ui.project.stackTitle}</h4>
              <ul className="stack-list">
                {project.stack.map((name, index) => (
                  <li key={name}>
                    <span className="stack-name">{name}</span>
                    <span className="stack-detail">{copy.ui.project.stackDetails[index]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
