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
import { BangkokSpecialPage } from './BangkokSpecialPage'
import { aesfYuranja, cattelanExhibition } from '../assets/images.js'
import { SPIRIT_WORLD_BOOTH_IMAGE } from '../data/editorial/spiritWorldThegallery.js'
import soyoungYoonImg from '../assets/Soyoung Yoon.png'
import '../styles/home-editorial.css'

const SUNDAY_MUSEUM_BANNER_IMAGE = `${import.meta.env.BASE_URL}images/journal/${encodeURI('Nakanoshima Museum of Art.png')}`
const JOURNAL_FEATURE_IMAGE = `${import.meta.env.BASE_URL}images/journal/honey.png`
const HELLO_90_LANDING_IMAGE = `${import.meta.env.BASE_URL}images/journal/02-Hello90 90 deg.jpg`
const GUPTA_LANDING_IMAGE = `${import.meta.env.BASE_URL}images/journal/shilpa-gupta-dont-see-dont-hear-dont-speak.jpg`
const MEASURE_OF_AN_ERROR_LANDING_IMAGE = `${import.meta.env.BASE_URL}images/journal/seo-young-chang-polluxs-mirror.jpeg`
const WHY_GO_IMAGE = cattelanExhibition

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

function StoryLink({ to, kicker, title, support, dek, city, caption, image, alt, width, height }) {
  return (
    <Link to={to} className="home-split">
      <div className="home-split__copy">
        <p className="home-kicker">{kicker}</p>
        <h2 className="home-split__title">{title}</h2>
        {support ? <p className="home-story__support">{support}</p> : null}
        {dek ? <p className="home-story__dek">{dek}</p> : null}
        {city ? <p className="home-story__city">{city}</p> : null}
        {caption ? <p className="home-story__caption">{caption}</p> : null}
      </div>
      <figure className="home-split__figure">
        <img src={image} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </figure>
    </Link>
  )
}

export function HomePage() {
  return (
    <div className="home-mag">
      <BangkokSpecialPage variant="home" />

      <section className="home-flow" id="featured" aria-label="Recent stories">
        <Link to={WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_ARTICLE_PATH} className="home-lead">
          <figure className="home-lead__figure">
            <img
              src={SUNDAY_MUSEUM_BANNER_IMAGE}
              alt="Yellow exhibition wall for the NHK Sunday Museum 50th Anniversary Exhibition at the Nakanoshima Museum of Art, with a large black 50"
              width={3280}
              height={2046}
              decoding="async"
            />
          </figure>
          <div className="home-lead__shade" aria-hidden="true" />
          <div className="home-lead__copy">
            <p className="home-kicker">Exhibitions</p>
            <h2 className="home-lead__title">When Sunday Museum Leaves the Screen</h2>
            <p className="home-story__support">
              Nakanoshima Museum of Art, Osaka · 10 October–20 December 2026
            </p>
            <p className="home-story__dek">
              At first, the plane looks as if it’s banking across a grey sky. Then you notice the
              metal supports beneath it.
            </p>
            <p className="home-story__city">Osaka</p>
            <p className="home-story__caption">
              NHK Sunday Museum 50th Anniversary Exhibition, Nakanoshima Museum of Art, photo: Yuranja.
            </p>
          </div>
        </Link>

        <StoryLink
              to={SPIRIT_WORLD_THEGALLERY_ARTICLE_PATH}
              kicker="Journal"
              title="SPIRIT WORLD: THEgallery at Asia NOW Paris"
              support="October 19–24, 2026 · Monnaie de Paris"
              dek="Four Buddha figures on a wartime ammunition box. Gas masks incorporated into sculptures resembling hobby horses."
              city="Paris"
              caption="Installation view, SPIRIT WORLD, 2026, photo: Yuranja."
              image={SPIRIT_WORLD_BOOTH_IMAGE}
              alt="THEgallery booth with a large blue-and-red painting, two tall gas-mask sculptures on poles, a dark crate topped with small white figures, and works on the white walls"
              width={1928}
              height={1350}
            />
            <StoryLink
              to={TAKING_TIME_TO_LISTEN_ARTICLE_PATH}
              kicker="Exhibitions"
              title="Taking Time to Listen"
              support="Shilpa Gupta’s “What Still Holds” at Hamburger Bahnhof, Berlin"
              dek="In a dark room, microphones hang from the ceiling at different heights. Songs drift between them."
              city="Berlin"
              caption="Shilpa Gupta, Untitled (Don’t See, Don’t Hear, Don’t Speak), photo: Yuranja."
              image={GUPTA_LANDING_IMAGE}
              alt="Shilpa Gupta, Untitled (Don’t See, Don’t Hear, Don’t Speak): a pale stone bust on a column, its hands covering its eyes and mouth, Hamburger Bahnhof"
              width={1398}
              height={916}
            />
              <StoryLink
                to={THE_MEASURE_OF_AN_ERROR_ARTICLE_PATH}
                kicker="Exhibitions"
                title="The Measure of an Error"
                support="Inhwan Oh vs. Seo Young Chang: Human Error"
                dek="If human beings are already prone to error, what else could “human error” mean?"
                city="Seoul"
                caption="Seo Young Chang, Pollux’s Mirror, photo: Yuranja."
                image={MEASURE_OF_AN_ERROR_LANDING_IMAGE}
                alt="Seo Young Chang, Pollux’s Mirror, at Buk-Seoul Museum of Art"
                width={4032}
                height={3024}
              />
              <StoryLink
                to={HELLO_90_ARTICLE_PATH}
                kicker="Journal"
                title={<>Hojun Song, <em>Hello 90</em></>}
                support="Interactive video installation, 2014"
                dek={<>A ninety-degree bow can signal respect, discipline, obedience—or something more unsettling. Hojun Song’s <em>Hello 90</em> takes a familiar collective gesture apart, one body at a time.</>}
                image={HELLO_90_LANDING_IMAGE}
                alt="Hojun Song, Hello 90, 2014"
                width={4314}
                height={1920}
              />
              <StoryLink
                to={WHOSE_HOME_IS_IT_ARTICLE_PATH}
                kicker="Journal"
                title="Whose Home Is It?"
                support="Frieze Seoul 2026"
                dek="Photography was scarce, painting was everywhere — and some of the most memorable works questioned the fair itself."
                city="Seoul"
                caption="Wonwoo Lee, HONEY I’M HOME, 2026, photo: Yuranja."
                image={JOURNAL_FEATURE_IMAGE}
                alt="Wonwoo Lee, HONEY I’M HOME (2026), at Frieze Seoul"
                width={728}
                height={858}
              />
              <StoryLink
                to={NEUE_NATIONALGALERIE_ARTICLE_PATH}
                kicker="Exhibitions"
                title="Maurizio Cattelan Receives the Preis der Nationalgalerie 2026"
                support="Italian artist Maurizio Cattelan has been awarded the Preis der Nationalgalerie 2026 and will present his first major solo exhibition in Germany at the Neue Nationalgalerie during Berlin Art Week in September 2026."
                city="Berlin"
                caption="Maurizio Cattelan, Neue Nationalgalerie, 2025, photo: Peter Rigaud."
                image={WHY_GO_IMAGE}
                alt="Maurizio Cattelan at Neue Nationalgalerie"
                width={2668}
                height={4000}
              />
              <StoryLink
                to={SOYOUNG_YOON_ARTICLE_PATH}
                kicker="Journal"
                title="Soyoung Yoon appointed Director of the Independent Study Program"
                support="Nearly twenty years after joining the Whitney Museum's Independent Study Program as a fellow, Soyoung Yoon returns to lead one of the most influential platforms for artists, curators, and writers in contemporary art."
                image={soyoungYoonImg}
                alt="Soyoung Yoon"
                width={1536}
                height={1024}
              />
              <StoryLink
                to={AESF_DIGITAL_SAFARI_ARTICLE_PATH}
                kicker="Journal"
                title="Auditorium Santa Margherita — Emanuele Severino"
                support={
                  <>
                    AES+F:
                    <br />
                    <span className="home-story__nowrap">Digital Safari: Fables of the Jungle</span>
                  </>
                }
                city="Venice"
                caption="AES+F, Digital Safari: Fables of the Jungle, 2025, photo: AES+F."
                image={aesfYuranja}
                alt=""
                width={742}
                height={932}
              />
      </section>

      <section className="home-mag__section home-notes" aria-label="From the editors">
        <div className="home-mag__wrap home-notes__grid">
          <Link to={THOMAS_ELLER_PAGE_PATH} className="home-note">
            <p className="home-kicker">Conversation</p>
            <h2 className="home-note__title">Thomas Eller on Venice</h2>
            <p className="home-note__text">
              Co-curator of the Mongolian Pavilion at the 2026 Biennale on curating across continents.
            </p>
            <span className="home-note__more">Read →</span>
          </Link>
          <Link to="/exhibitions" className="home-note">
            <p className="home-kicker">This month</p>
            <h2 className="home-note__title">What to see this month</h2>
            <p className="home-note__text">
              Exhibitions closing soon, late openings, and rooms our editors would revisit.
            </p>
            <span className="home-note__more">Read →</span>
          </Link>
          <div className="home-note">
            <p className="home-kicker">Editor&apos;s note</p>
            <h2 className="home-note__title">
              How we choose
              <br />
              what makes the list
            </h2>
            <p className="home-note__text">
              Our editors visit anonymously. We pay attention not only to individual exhibitions
              but also to curatorial vision, quality of presentation, public programs,
              accessibility, and the broader setting that make a place worth seeking out.
            </p>
            <Link to="/about#editorial" className="home-note__more">
              Read the guide →
            </Link>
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
