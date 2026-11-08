import { Link } from 'react-router-dom'
import { citiesOfTheMonth } from '../data/cities'
import { AESF_DIGITAL_SAFARI_ARTICLE_PATH } from './AesfDigitalSafariArticle'
import { NEUE_NATIONALGALERIE_ARTICLE_PATH } from './NeueNationalgalerieArticle'
import { THOMAS_ELLER_PAGE_PATH } from './ThomasEllerPage'
import { SOYOUNG_YOON_ARTICLE_PATH } from './SoyoungYoonArticle'
import { HELLO_90_ARTICLE_PATH } from './Hello90Article'
import { THE_MEASURE_OF_AN_ERROR_ARTICLE_PATH } from './TheMeasureOfAnErrorArticle'
import { SPIRIT_WORLD_THEGALLERY_ARTICLE_PATH } from './SpiritWorldThegalleryArticle'
import { TAKING_TIME_TO_LISTEN_ARTICLE_PATH } from './TakingTimeToListenArticle'
import { WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_ARTICLE_PATH } from './WhenSundayMuseumLeavesTheScreenArticle'
import { WHOSE_HOME_IS_IT_ARTICLE_PATH } from './WhoseHomeIsItArticle'
import { aesfYuranja, cattelanExhibition } from '../assets/images.js'
import { SPIRIT_WORLD_BOOTH_IMAGE } from '../data/editorial/spiritWorldThegallery.js'
import { ISHIDA_FLY_IMAGE } from '../data/editorial/whenSundayMuseumLeavesTheScreen.js'
import soyoungYoonImg from '../assets/Soyoung Yoon.png'
import '../styles/home-editorial.css'

const JOURNAL_FEATURE_IMAGE = `${import.meta.env.BASE_URL}images/journal/honey.png`
const HELLO_90_LANDING_IMAGE = `${import.meta.env.BASE_URL}images/journal/02-Hello90 90 deg.jpg`
const GUPTA_LANDING_IMAGE = `${import.meta.env.BASE_URL}images/journal/shilpa-gupta-dont-see-dont-hear-dont-speak.jpg`
const MEASURE_OF_AN_ERROR_LANDING_IMAGE = `${import.meta.env.BASE_URL}images/journal/seo-young-chang-polluxs-mirror.jpeg`
const WHY_GO_IMAGE = cattelanExhibition

const editorialRail = [
  {
    label: 'Conversation',
    title: 'Thomas Eller on Venice',
    text: 'Co-curator of the Mongolian Pavilion at the 2026 Biennale on curating across continents.',
    href: THOMAS_ELLER_PAGE_PATH,
    fullCard: true,
  },
  {
    label: 'This month',
    title: 'What to see this month',
    text: 'Exhibitions closing soon, late openings, and rooms our editors would revisit.',
    href: '/exhibitions',
  },
]

const citiesCollage = [
  { slug: 'berlin', opacity: 1, subtitle: true },
  { slug: 'hong-kong', opacity: 0.18, subtitle: true },
  { slug: 'venice', opacity: 0.22, subtitle: true },
  { slug: 'new-york', opacity: 0.1 },
  { slug: 'tokyo', opacity: 0.18, subtitle: true },
  { slug: 'london', opacity: 0.1 },
  { slug: 'mexico-city', opacity: 0.1 },
]

const cityBySlug = Object.fromEntries(citiesOfTheMonth.map((city) => [city.slug, city]))

export function HomePage() {
  return (
    <div className="home-mag">
      {/* Section 1 — Hero */}
      <section className="home-mag__hero-block">
        <div className="landing-identity">
          <h1 className="yuranja-logo font-serif">YURANJA</h1>

          <p className="hero-tagline font-sans">
            <span>Curated exhibitions. Zero noise.</span>
          </p>

          <div className="wanderer-logo" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 178 266"
              width="71"
              height="106"
              focusable="false"
            >
              <path
                className="a svg-elem-1"
                d="m64 37c0.9 13.6 18.5 25.6 29 22 9.2-3.2 16.3-18.8 12-29.6-4.2-10.5-17.6-17.5-28.4-13.2"
              />
              <path
                className="a svg-elem-2"
                d="m88 72c15 21 18 52 8 82-6 18-16 35-28 51"
              />
              <path
                className="a svg-elem-3"
                d="m73 71c-6.4-0.2-27.4 9.3-38.6 28.2-11.2 19-9.4 42.1-6.1 47.6"
              />
              <path
                className="a svg-elem-4"
                d="m71 201c-14 17-27 33-36 44-7 9-1 17 12 13"
              />
              <path
                className="a svg-elem-5"
                d="m62 159c10.8-1.6 46 52 69 89 7 11 27.9 12.8 30 1"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Section 2 — Featured */}
      <section id="featured" className="home-mag__section">
        <div className="home-mag__wrap">
          <Link
            to={WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_ARTICLE_PATH}
            className="home-mag__journal-entry"
          >
            <p className="home-mag__label">Exhibitions</p>
            <div className="home-mag__journal-entry-image">
              <img
                src={ISHIDA_FLY_IMAGE}
                alt="Tetsuya Ishida, A Man Who Has Lost the Ability to Fly: a man in a brown suit fused into a propeller plane, arms outstretched, held up by metal supports against a grey sky"
                width={2506}
                height={1774}
                decoding="async"
              />
            </div>
            <h2 className="home-mag__journal-entry-title">When Sunday Museum Leaves the Screen</h2>
            <p className="home-mag__journal-entry-sub">
              Nakanoshima Museum of Art, Osaka · 10 October–20 December 2026
            </p>
            <p className="home-mag__journal-entry-intro">
              At first, the plane looks as if it’s banking across a grey sky. Then you notice the
              metal supports beneath it.
            </p>
            <span className="home-mag__link home-mag__read">Read →</span>
          </Link>

          <Link to={SPIRIT_WORLD_THEGALLERY_ARTICLE_PATH} className="home-mag__journal-entry">
            <p className="home-mag__label">Journal</p>
            <div className="home-mag__journal-entry-image">
              <img
                src={SPIRIT_WORLD_BOOTH_IMAGE}
                alt="THEgallery booth with a large blue-and-red painting, two tall gas-mask sculptures on poles, a dark crate topped with small white figures, and works on the white walls"
                width={1928}
                height={1350}
                decoding="async"
              />
            </div>
            <h2 className="home-mag__journal-entry-title">
              SPIRIT WORLD: THEgallery at Asia NOW Paris
            </h2>
            <p className="home-mag__journal-entry-sub">October 19–24, 2026 · Monnaie de Paris</p>
            <p className="home-mag__journal-entry-intro">
              Four Buddha figures on a wartime ammunition box. Gas masks incorporated into
              sculptures resembling hobby horses.
            </p>
            <span className="home-mag__link home-mag__read">Read →</span>
          </Link>

          <Link to={TAKING_TIME_TO_LISTEN_ARTICLE_PATH} className="home-mag__journal-entry">
            <p className="home-mag__label">Exhibitions</p>
            <div className="home-mag__journal-entry-image home-mag__journal-entry-image--compact">
              <img
                src={GUPTA_LANDING_IMAGE}
                alt="Shilpa Gupta, Untitled (Don’t See, Don’t Hear, Don’t Speak): a pale stone bust on a column, its hands covering its eyes and mouth, Hamburger Bahnhof"
                decoding="async"
              />
            </div>
            <h2 className="home-mag__journal-entry-title">Taking Time to Listen</h2>
            <p className="home-mag__journal-entry-sub">
              Shilpa Gupta’s “What Still Holds” at Hamburger Bahnhof, Berlin
            </p>
            <p className="home-mag__journal-entry-intro">
              In a dark room, microphones hang from the ceiling at different heights. Songs drift
              between them.
            </p>
            <span className="home-mag__link home-mag__read">Read →</span>
          </Link>

          <div className="home-mag__journal-pair">
            <Link to={THE_MEASURE_OF_AN_ERROR_ARTICLE_PATH} className="home-mag__journal-entry">
              <p className="home-mag__label">Exhibitions</p>
              <div className="home-mag__journal-entry-image home-mag__journal-entry-image--pollux">
                <img
                  src={MEASURE_OF_AN_ERROR_LANDING_IMAGE}
                  alt="Seo Young Chang, Pollux’s Mirror, at Buk-Seoul Museum of Art"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h2 className="home-mag__journal-entry-title">The Measure of an Error</h2>
              <p className="home-mag__journal-entry-sub">
                Inhwan Oh vs. Seo Young Chang: Human Error
              </p>
              <p className="home-mag__journal-entry-intro">
                If human beings are already prone to error, what else could “human error” mean?
              </p>
              <span className="home-mag__link home-mag__read">Read →</span>
            </Link>

            <Link to={HELLO_90_ARTICLE_PATH} className="home-mag__journal-entry">
              <p className="home-mag__label">Journal</p>
              <div className="home-mag__journal-entry-image">
                <img
                  src={HELLO_90_LANDING_IMAGE}
                  alt="Hojun Song, Hello 90, 2014"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h2 className="home-mag__journal-entry-title">
                Hojun Song, <em>Hello 90</em>
              </h2>
              <p className="home-mag__journal-entry-sub">
                Interactive video installation, 2014
              </p>
              <p className="home-mag__journal-entry-intro">
                A ninety-degree bow can signal respect, discipline, obedience—or something more
                unsettling. Hojun Song’s <em>Hello 90</em> takes a familiar collective gesture apart,
                one body at a time.
              </p>
              <span className="home-mag__link home-mag__read">Read →</span>
            </Link>
          </div>

          <div className="home-mag__featured">
            <Link to={WHOSE_HOME_IS_IT_ARTICLE_PATH} className="home-mag__feature-main">
              <p className="home-mag__label">Journal</p>
              <div className="home-mag__feature-main-image home-mag__feature-main-image--journal">
                <img
                  src={JOURNAL_FEATURE_IMAGE}
                  alt="Wonwoo Lee, HONEY I’M HOME (2026), at Frieze Seoul"
                  width={900}
                  height={1125}
                  decoding="async"
                />
              </div>
              <h2 className="home-mag__feature-main-title">Whose Home Is It?</h2>
              <p className="home-mag__feature-main-sub">Frieze Seoul 2026</p>
              <p className="home-mag__feature-main-teaser">
                Photography was scarce, painting was everywhere — and some of the most memorable
                works questioned the fair itself.
              </p>
              <span className="home-mag__link home-mag__read">Read →</span>
            </Link>

            <div className="home-mag__feature-rail">
              <article className="home-mag__fragment">
                <p className="home-mag__label">Exhibitions</p>
                <Link
                  to={NEUE_NATIONALGALERIE_ARTICLE_PATH}
                  className="home-mag__fragment-image"
                >
                  <img
                    src={WHY_GO_IMAGE}
                    alt="Maurizio Cattelan at Neue Nationalgalerie"
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <Link
                  to={NEUE_NATIONALGALERIE_ARTICLE_PATH}
                  className="home-mag__fragment-title-link"
                >
                  <h3 className="home-mag__fragment-title">
                    Maurizio Cattelan Receives the Preis der Nationalgalerie 2026
                  </h3>
                </Link>
                <p className="home-mag__fragment-sub">
                  Italian artist Maurizio Cattelan has been awarded the Preis der Nationalgalerie 2026
                  and will present his first major solo exhibition in Germany at the Neue
                  Nationalgalerie during Berlin Art Week in September 2026.
                </p>
                <Link
                  to={NEUE_NATIONALGALERIE_ARTICLE_PATH}
                  className="home-mag__link home-mag__read"
                >
                  Read →
                </Link>
              </article>

              <div className="home-mag__fragment-spacer home-mag__fragment-spacer--compact" aria-hidden />

              <article className="home-mag__fragment">
                <p className="home-mag__label">Journal</p>
                <Link
                  to={SOYOUNG_YOON_ARTICLE_PATH}
                  className="home-mag__fragment-image home-mag__fragment-image--contain"
                >
                  <img src={soyoungYoonImg} alt="Soyoung Yoon" loading="lazy" decoding="async" />
                </Link>
                <Link to={SOYOUNG_YOON_ARTICLE_PATH} className="home-mag__fragment-title-link">
                  <h3 className="home-mag__fragment-title">
                    Soyoung Yoon appointed Director of the Independent Study Program
                  </h3>
                </Link>
                <p className="home-mag__fragment-sub">
                  Nearly twenty years after joining the Whitney Museum&apos;s Independent Study
                  Program as a fellow, Soyoung Yoon returns to lead one of the most influential
                  platforms for artists, curators, and writers in contemporary art.
                </p>
                <Link
                  to={SOYOUNG_YOON_ARTICLE_PATH}
                  className="home-mag__link home-mag__read"
                >
                  Read →
                </Link>
              </article>
            </div>
          </div>

          <article className="home-mag__worth-seeing">
            <p className="home-mag__label">Journal</p>
            <div className="home-mag__worth-seeing-grid">
              <Link
                to={AESF_DIGITAL_SAFARI_ARTICLE_PATH}
                className="home-mag__worth-seeing-image"
              >
                <img src={aesfYuranja} alt="" loading="lazy" decoding="async" />
              </Link>
              <div className="home-mag__worth-seeing-copy">
                <Link
                  to={AESF_DIGITAL_SAFARI_ARTICLE_PATH}
                  className="home-mag__fragment-title-link"
                >
                  <h3 className="home-mag__worth-seeing-title">
                    Auditorium Santa Margherita — Emanuele Severino
                  </h3>
                </Link>
                <p className="home-mag__worth-seeing-sub">
                  {`AES+F:\nDigital Safari —\nFables of the Jungle`}
                </p>
                <Link
                  to={AESF_DIGITAL_SAFARI_ARTICLE_PATH}
                  className="home-mag__link home-mag__read"
                >
                  Read →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 3 — Journal */}
      <section className="home-mag__section home-mag__journal">
        <div className="home-mag__wrap">
          <div className="home-mag__journal-grid">
            <aside>
              <h3 className="home-mag__rail-heading">Journal</h3>
              <div className="home-mag__rail-list">
                {editorialRail.map((item) =>
                  item.fullCard ? (
                    <Link
                      key={item.title}
                      to={item.href}
                      className="home-mag__rail-item home-mag__rail-item--link"
                    >
                      <p className="home-mag__label">{item.label}</p>
                      <h4 className="home-mag__rail-item-title">{item.title}</h4>
                      <p className="home-mag__rail-item-text">{item.text}</p>
                      <span
                        className="home-mag__link"
                        style={{ marginTop: '0.75rem', display: 'inline-block' }}
                      >
                        Read →
                      </span>
                    </Link>
                  ) : (
                    <article key={item.title} className="home-mag__rail-item">
                      <p className="home-mag__label">{item.label}</p>
                      <h3 className="home-mag__rail-item-title">{item.title}</h3>
                      <p className="home-mag__rail-item-text">{item.text}</p>
                      <Link
                        to={item.href}
                        className="home-mag__link"
                        style={{ marginTop: '0.75rem', display: 'inline-block' }}
                      >
                        Read →
                      </Link>
                    </article>
                  ),
                )}
              </div>
            </aside>

            <div>
              <p className="home-mag__label">Editor&apos;s note</p>
              <h2 className="home-mag__journal-main-title">
                How we choose 
                <br />
                what makes the list
              </h2>
              <p className="home-mag__journal-main-text">
                Our editors visit anonymously. We pay attention not only to individual exhibitions
                but also to curatorial vision, quality of presentation, public programs,
                accessibility, and the broader setting that make a place worth seeking out.
              </p>
              <Link to="/about#editorial" className="home-mag__link" style={{ marginTop: '2rem', display: 'inline-block' }}>
                Read the guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Cities */}
      <section className="home-mag__section home-mag__cities">
        <div className="home-mag__wrap home-mag__cities-collage">
          <p className="home-mag__cities-label">Cities of the Month</p>

          <div className="home-mag__cities-stage">
            <div className="home-mag__cities-typography">
              {citiesCollage.map((entry) => {
                const city = cityBySlug[entry.slug]
                if (!city) return null

                return (
                  <div
                    key={city.slug}
                    className={`home-mag__city-note home-mag__city-note--${city.slug}`}
                    style={{ '--city-opacity': entry.opacity }}
                  >
                    <Link to={`/cities/${city.slug}`} className="home-mag__city-note-link">
                      {city.name}
                    </Link>
                    {entry.subtitle ? (
                      <span className="home-mag__city-note-annotation">{city.district}</span>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
