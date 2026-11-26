import { useState } from 'react'
import { founderStudies, personalStudies, type CaseStudy } from '../data/caseStudies'
import Lightbox from '../components/Lightbox'

type Category = 'founder' | 'personal'

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [open, setOpen] = useState(false)
  const [lightbox, setLightbox] = useState<{ src: string; type: 'image' | 'video'; alt?: string } | null>(null)

  return (
    <div className={`cs-card${open ? ' is-open' : ''}`}>
      <div className="cs-card-header" onClick={() => setOpen(!open)}>
        <div className="cs-card-num">{study.number}</div>
        <div className="cs-card-meta">
          <h3 className="cs-card-title">{study.title}</h3>
          <p className="cs-card-role">{study.role}</p>
          <div className="cs-tags">
            {study.tags.map((t) => <span className="cs-tag" key={t}>{t}</span>)}
          </div>
        </div>
        <div className="cs-chevron">{open ? '▲' : '▼'}</div>
      </div>

      <div className="cs-body">
        <div className="cs-body-inner">
          <p className="cs-overview">{study.overview}</p>
          <div className="cs-sections">
            {study.sections.map((sec) => (
              <div key={sec.heading}>
                <div className="cs-sec-title">{sec.heading}</div>
                {Array.isArray(sec.content) && (
                  <ul className="cs-sec-list">
                    {(sec.content as string[]).map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                )}
                {typeof sec.content === 'string' && (
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-dim)', lineHeight: 1.7 }}>{sec.content}</p>
                )}
              </div>
            ))}
          </div>
          {study.workflow && study.workflow.length > 0 && (
            <div className="cs-workflow">
              <div className="cs-sec-title" style={{ marginBottom: '1rem' }}>Production Workflow</div>
              <div className="cs-workflow-chain">
                {study.workflow.map((step, i) => (
                  <div key={step} className="cs-workflow-item">
                    <div className="cs-workflow-row">
                      <div className="cs-workflow-num">{String(i + 1).padStart(2, '0')}</div>
                      <div className="cs-workflow-label">{step}</div>
                    </div>
                    {i < study.workflow!.length - 1 && (
                      <div className="cs-workflow-arrow">↓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {study.media && study.media.length > 0 && (
            <div className="cs-media">
              {study.media.map((m, i) =>
                m.type === 'image' ? (
                  <button key={i} className="cs-media-btn" onClick={() => setLightbox(m)} title="View full image">
                    <img src={m.src} alt={m.alt ?? ''} className="cs-media-img" />
                    <div className="cs-media-zoom">⤢ View full</div>
                  </button>
                ) : (
                  <button key={i} className="cs-media-btn" onClick={() => setLightbox(m)} title="Watch video">
                    <video src={m.src} className="cs-media-video" playsInline muted />
                    <div className="cs-media-zoom">▶ Play video</div>
                  </button>
                )
              )}
            </div>
          )}
          <div className="cs-impact">{study.impact}</div>
          {study.link && (
            <a
              className="cs-live-link"
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View live →
            </a>
          )}
        </div>
      </div>
      {lightbox && (
        <Lightbox src={lightbox.src} type={lightbox.type} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
    </div>
  )
}

export default function CaseStudies() {
  const [category, setCategory] = useState<Category>('founder')

  return (
    <section className="case-studies" id="case-studies">
      <div className="container">
        <div className="section-eyebrow">Case Studies</div>
        <h2 className="section-title">The Work</h2>

        <div className="cs-tabs">
          <button className={`cs-tab${category === 'founder' ? ' active' : ''}`} onClick={() => setCategory('founder')}>
            Founder Support
          </button>
          <button className={`cs-tab${category === 'personal' ? ' active' : ''}`} onClick={() => setCategory('personal')}>
            Personal Projects
          </button>
        </div>

        <div className="cs-grid">
          {category === 'founder' && founderStudies.map((s) => <CaseStudyCard key={s.id} study={s} />)}
          {category === 'personal' && personalStudies.map((s) => <CaseStudyCard key={s.id} study={s} />)}
        </div>
      </div>
    </section>
  )
}
