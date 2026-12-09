import { Link } from 'react-router-dom'
import {
  BANGKOK_ARTICLES,
  BANGKOK_SPECIAL_ATRIUM,
  BANGKOK_SPECIAL_ATRIUM_ALT,
  BANGKOK_SPECIAL_HERO,
  BANGKOK_SPECIAL_HERO_ALT,
  BANGKOK_SPECIAL_PATH,
} from '../data/editorial/bangkokSeries.js'
import '../styles/bangkok-special.css'

export const BANGKOK_SPECIAL_PAGE_PATH = BANGKOK_SPECIAL_PATH

const [lead, ...following] = BANGKOK_ARTICLES

function Headline() {
  return (
    <>
      <span className="bangkok-special__line">Bangkok,</span>
      <span className="bangkok-special__line">Beyond the</span>
      <span className="bangkok-special__line">Biennale</span>
    </>
  )
}

function HomeBanner() {
  return (
    <article className="bangkok-banner">
      <div className="bangkok-banner__frame">
        <img
          src={BANGKOK_SPECIAL_HERO}
          alt={BANGKOK_SPECIAL_HERO_ALT}
          width={2216}
          height={1398}
        />
        <div className="bangkok-banner__shade" aria-hidden="true" />
      </div>
      <div className="bangkok-banner__copy">
        <p className="bangkok-banner__kicker">Yuranja special · Bangkok 2026</p>
        <h1 className="bangkok-banner__title">
          <Link to={BANGKOK_SPECIAL_PATH}>
            <span>Bangkok,</span>
            <span>Beyond the</span>
            <span>Biennale</span>
          </Link>
        </h1>
        <p className="bangkok-banner__support">
          Four essays. One city. Beyond the exhibition map.
        </p>
        <Link to={BANGKOK_SPECIAL_PATH} className="bangkok-banner__explore">
          Explore the four essays
        </Link>
      </div>
    </article>
  )
}

export function BangkokSpecialPage({ variant = 'page' }) {
  if (variant === 'home') return <HomeBanner />

  return (
    <article className="bangkok-special">
      <header className="bangkok-special__cover">
        <div className="bangkok-special__cover-grid">
          <div className="bangkok-special__kicker">
            <p>Yuranja special</p>
            <p>Bangkok · 2026</p>
          </div>
          <div className="bangkok-special__copy">
            <div className="bangkok-special__copy-body">
              <h1 className="bangkok-special__title">
                <Headline />
              </h1>
              <p className="bangkok-special__intro">
                Four essays on exhibitions, institutions
                <span className="bangkok-special__intro-break"> and the art of looking beyond the map.</span>
              </p>
            </div>
          </div>
          <figure className="bangkok-special__hero">
            <img
              src={BANGKOK_SPECIAL_HERO}
              alt={BANGKOK_SPECIAL_HERO_ALT}
              width={2216}
              height={1398}
            />
          </figure>
        </div>
      </header>

      <section className="bangkok-special__inside" aria-labelledby="bangkok-inside-heading">
        <div className="bangkok-special__inside-grid">
          <div>
            <h2 id="bangkok-inside-heading" className="bangkok-special__inside-title">
              Inside the special
            </h2>
            <figure className="bangkok-special__atrium">
              <img
                src={BANGKOK_SPECIAL_ATRIUM}
                alt={BANGKOK_SPECIAL_ATRIUM_ALT}
                width={3448}
                height={2450}
              />
            </figure>
          </div>

          <div className="bangkok-special__toc">
            <Link to={lead.path} className="bangkok-special__lead">
              <span className="bangkok-special__essay">Essay</span>
              <span className="bangkok-special__lead-num">{lead.number}</span>
              <span className="bangkok-special__lead-title">{lead.title}</span>
              <span className="bangkok-special__lead-sub">{lead.subtitle}</span>
            </Link>
            <ol className="bangkok-special__rows">
              {following.map((article) => (
                <li key={article.path}>
                  <Link to={article.path} className="bangkok-special__row">
                    <span className="bangkok-special__num">{article.number} /</span>
                    <span>
                      <span className="bangkok-special__row-title">{article.title}</span>
                      <span className="bangkok-special__row-sub">{article.subtitle}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </article>
  )
}
