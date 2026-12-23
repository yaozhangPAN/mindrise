import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

const classroomUrl = 'https://app.learnscape.world'

export default function AboutPage() {
  const { t } = useLanguage()

  useEffect(() => {
    if (window.location.hash === '#ai-classroom') {
      document.getElementById('ai-classroom')?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return (
    <>
      <section className="hero" id="top">
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {t.hero.kicker}
          </div>
          <h1>
            {t.hero.title}
            <span>{t.hero.titleSpan}</span>
          </h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <Link className="button button-accent" to="/contact">
              {t.hero.ctaPrimary} <span>→</span>
            </Link>
            <Link className="button button-secondary" to="/products">
              {t.hero.ctaSecondary}
            </Link>
            <a className="classroom-link" href="#ai-classroom">{t.classroom.title}</a>
          </div>
          <div className="hero-promise">{t.hero.promise}</div>
        </div>
      </section>

      <section className="identity-strip" aria-label={t.a11y.identityStrip}>
        <div>
          <span>{t.identity.positioning.label}</span>
          <strong>{t.identity.positioning.value}</strong>
        </div>
        <div>
          <span>{t.identity.product.label}</span>
          <strong>{t.identity.product.value}</strong>
        </div>
        <div>
          <span>{t.identity.outcome.label}</span>
          <strong>{t.identity.outcome.value}</strong>
        </div>
        <div>
          <span>{t.identity.audience.label}</span>
          <strong>{t.identity.audience.value}</strong>
        </div>
      </section>
      <p className="identity-policy">{t.identity.policy}</p>

      <section className="section classroom-section" id="ai-classroom" aria-labelledby="classroom-title">
        <div className="section-heading">
          <h2 id="classroom-title">{t.classroom.title}</h2>
        </div>
        <div className="classroom-grid">
          <article className="classroom-card classroom-featured inquiry-feature" aria-labelledby="explore-title">
            <img className="classroom-cover" src="/explore-lab.svg"
              alt={t.classroom.explore.alt} width="800" height="600" loading="lazy" />
            <div className="classroom-copy">
              <p className="classroom-subject">{t.classroom.explore.subject}</p>
              <h3 id="explore-title">{t.classroom.explore.title}</h3>
              <p>{t.classroom.explore.description}</p>
              <div className="inquiry-lessons">
                {([1560, 1561, 1562, 1563] as const).map(id => (
                  <a className="classroom-link" key={id} href={classroomUrl + '/explore/lab.html?lesson=' + id}>
                    {t.classroom.explore.lessons[id]} <span aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
              <div className="classroom-actions">
                <a className="button button-accent" href={classroomUrl + '/explore/lab.html'}>
                  {t.classroom.explore.action} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </article>
          <a className="classroom-card classroom-featured"
            href={classroomUrl + '/api/course-studio/classroom/H0sfRfZJHZCSHHMFknOAf2wy1nSfw-uu'}
            aria-labelledby="volume-title volume-subject volume-action">
            <img className="classroom-cover" src="/volume-blocks.svg"
              alt={t.classroom.volume.alt} width="800" height="600" loading="lazy" />
            <div className="classroom-copy">
              <p className="classroom-subject" id="volume-subject">{t.classroom.volume.subject}</p>
              <h3 id="volume-title">{t.classroom.volume.title}</h3>
              <p>{t.classroom.volume.description}</p>
              <div className="classroom-actions">
                <span className="button button-accent" id="volume-action">
                  {t.classroom.volume.action} <span aria-hidden="true">→</span>
                </span>
              </div>
            </div>
          </a>
          <article className="classroom-card">
            <img className="classroom-cover cuboid-cover" src="/media/classroom/cuboid.webp"
              alt={t.classroom.geometry.alt} width="1200" height="600" loading="lazy" />
            <div className="classroom-copy">
              <p className="classroom-subject">{t.classroom.geometry.subject}</p>
              <h3>{t.classroom.geometry.title}</h3>
              <p>{t.classroom.geometry.description}</p>
              <div className="classroom-actions">
                <a className="button classroom-button" href={classroomUrl + '/geometry.html'}>
                  {t.classroom.geometry.action}
                </a>
              </div>
            </div>
          </article>
          <article className="classroom-card">
            <img className="classroom-cover lunch-cover" src="/media/classroom/lunch-rush.webp"
              alt={t.classroom.english.alt} width="621" height="621" loading="lazy" />
            <div className="classroom-copy">
              <p className="classroom-subject">{t.classroom.english.subject}</p>
              <h3>{t.classroom.english.title}</h3>
              <p>{t.classroom.english.description}</p>
              <div className="classroom-actions">
                <a className="button classroom-button" lang="en" href={classroomUrl + '/english/lunch/index.html'}>
                  Lunch Rush
                </a>
                <a className="classroom-link" lang="en" href={classroomUrl + '/english/clubs/index.html'}>
                  Find Your Club
                </a>
                <a className="classroom-link" href={classroomUrl + '/english/styles.html'}>
                  {t.classroom.english.styleSurvey}
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading split-heading">
          <div>
            <span className="section-kicker">{t.about.kicker}</span>
            <h2>{t.about.title}</h2>
          </div>
          <p>{t.about.text}</p>
        </div>
        <div className="role-network">
          <div className="network-line" aria-hidden="true" />
          {t.about.roles.slice(0, 2).map((role) => (
            <div className="role-node" key={role.label}>
              <span className="role-glyph">{role.glyph}</span>
              <span>{role.label}</span>
            </div>
          ))}
          <div className="network-center">
            <img src="/brand/symbol-sprout.png" alt="" />
            <span>{t.about.center}</span>
          </div>
          {t.about.roles.slice(2).map((role) => (
            <div className="role-node" key={role.label}>
              <span className="role-glyph">{role.glyph}</span>
              <span>{role.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section challenge-section">
        <div className="section-heading">
          <span className="section-kicker">{t.beliefs.kicker}</span>
          <h2>{t.beliefs.title}</h2>
          <p>{t.beliefs.text}</p>
        </div>
        <div className="challenge-grid beliefs-grid">
          {t.beliefs.items.map(([index, title, text]) => (
            <article className="challenge-item" key={index}>
              <span className="challenge-index">{index}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
