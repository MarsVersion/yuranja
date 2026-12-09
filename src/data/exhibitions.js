import {
  ANGELS_AND_MARA_PATH,
  BANGKOK_JEWELS_PATH,
  SACRED_MOUNTAIN_PATH,
} from './editorial/bangkokSeries.js'

/**
 * @typedef {'solo' | 'group'} ExhibitionFormat
 * @typedef {'media' | 'installation' | 'performance'} ExhibitionCategory
 * @typedef {'moving-image' | 'sound' | 'digital' | 'interactive' | 'immersive' | 'kinetic'} MediaType
 * @typedef {'free' | 'paid' | 'included' | 'reservation-required' | 'unknown'} AdmissionStatus
 *
 * Concise visitor-facing admission — not a full ticket matrix.
 * @typedef {Object} ExhibitionAdmission
 * @property {AdmissionStatus} status
 * @property {string} display Primary UI string (e.g. "From €14 · Reduced rates available")
 * @property {string} [fromPrice]
 * @property {boolean} [reservationRequired]
 * @property {string} [ticketUrl] Official ticket/admission page only
 * @property {string} [checkedAt] ISO date YYYY-MM-DD
 *
 * @typedef {Object} ExhibitionRecord
 * @property {string} slug
 * @property {string} title
 * @property {string[]} artists
 * @property {string[]} [curators]
 * @property {string} venue
 * @property {string} city
 * @property {{ start: string, end: string }} dates
 * @property {string} address
 * @property {string} openingHours
 * @property {string} website
 * @property {string} description
 * @property {string} [yuranjaNote]
 * @property {ExhibitionFormat} [format]
 * @property {ExhibitionCategory[]} [categories]
 * @property {MediaType[]} [mediaTypes]
 * @property {ExhibitionAdmission} [admission]
 * @property {string[]} tags
 * @property {string} [dateDisplay] Visitor-facing dates when a full ISO range is not known
 * @property {string} [essayPath] Journal essay for this listing. The listing stays a listing.
 * @property {string} [essayLabel]
 */

/** Primary filter keys shown in the exhibitions index navigation. */
export const EXHIBITION_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'solo', label: 'Solo' },
  { id: 'group', label: 'Group' },
  { id: 'media', label: 'Media' },
  { id: 'installation', label: 'Installation' },
  { id: 'performance', label: 'Performance' },
]

/** @type {ExhibitionRecord[]} */
export const exhibitions = [
  {
    slug: 'carol-bove',
    title: 'Carol Bove',
    artists: ['Carol Bove'],
    curators: ['Katherine Brinson'],
    venue: 'Guggenheim Museum',
    city: 'New York',
    dates: {
      start: '2026-03-05',
      end: '2026-08-02',
    },
    address: '1071 Fifth Avenue, New York, NY 10128',
    openingHours: 'Daily 10:30–17:30',
    website: 'https://www.guggenheim.org/exhibition/carol-bove',
    description:
      'The first museum survey of Carol Bove brings together more than twenty-five years of work, from early assemblages and paper collages to monumental painted steel sculptures that transform Frank Lloyd Wright’s iconic rotunda.',
    yuranjaNote:
      'One of the year’s essential sculpture exhibitions, revealing how material, architecture, and perception continuously reshape one another.',
    format: 'solo',
    categories: [],
    mediaTypes: [],
    admission: {
      status: 'included',
      display: 'Included with museum admission',
      ticketUrl: 'https://www.guggenheim.org/buy-tickets',
      checkedAt: '2026-08-13',
    },
    tags: ['solo show', 'sculpture', 'museum survey'],
  },
  {
    slug: 'myths-and-monsters-the-art-of-fantasy-in-asia',
    title: 'Myths and Monsters: The Art of Fantasy in Asia',
    artists: ['Group Exhibition'],
    curators: [],
    venue: 'M+',
    city: 'Hong Kong',
    dates: {
      start: '2026-10-17',
      end: '2027-04-04',
    },
    address: 'West Kowloon Cultural District, 38 Museum Drive, Kowloon, Hong Kong',
    openingHours: 'Tue–Thu, Sat–Sun 10:00–18:00; Fri 10:00–22:00; Closed Mon',
    website: 'https://www.mplus.org.hk/en/exhibitions/myths-and-monsters-the-art-of-fantasy-in-asia/',
    description:
      'Spanning the nineteenth to the twenty-first centuries, this ambitious exhibition explores fantasy as a driving force in Asian visual culture. Through historical traditions, Surrealism, manga, anime, contemporary art, design, fashion, architecture, and digital media, it reveals how artists have used imagined worlds to respond to shifting social and political realities.',
    yuranjaNote:
      'One of the most anticipated exhibitions of the year, bringing together Asian visual traditions, contemporary art, manga, anime, and digital culture in a compelling cross-cultural narrative.',
    format: 'group',
    categories: [],
    mediaTypes: [],
    admission: {
      status: 'included',
      display: 'From HK$190 · Reduced rates available',
      fromPrice: 'HK$190',
      reservationRequired: true,
      ticketUrl: 'https://www.mplus.org.hk/en/get-tickets/',
      checkedAt: '2026-08-13',
    },
    tags: [
      'group exhibition',
      'Asian contemporary art',
      'manga',
      'anime',
      'fantasy',
      'visual culture',
    ],
  },
  {
    slug: 'time-to-play-films-by-jacques-rozier',
    title: 'Time to Play: Films by Jacques Rozier',
    artists: ['Jacques Rozier'],
    curators: [],
    venue: 'Institute of Contemporary Arts (ICA)',
    city: 'London',
    dates: {
      start: '2026-07-01',
      end: '2026-07-30',
    },
    address: 'The Mall, London SW1Y 5AH, United Kingdom',
    openingHours: 'Screening times vary by programme',
    website: 'https://www.ica.art/films/rozier',
    description:
      'A month-long retrospective celebrating one of the French New Wave’s most original filmmakers. Spanning five feature films and a programme of shorts, the season explores Jacques Rozier’s playful, improvisational cinema, where chance encounters, youthful freedom, and the passing of time unfold with remarkable sensitivity.',
    yuranjaNote:
      'A rare opportunity to rediscover an underappreciated master of French cinema through beautifully restored films that remain strikingly fresh and influential.',
    format: 'solo',
    categories: ['media'],
    mediaTypes: ['moving-image'],
    admission: {
      status: 'paid',
      display: 'Paid admission · Reservation required',
      reservationRequired: true,
      ticketUrl: 'https://www.ica.art/films/rozier',
      checkedAt: '2026-08-13',
    },
    tags: [
      'film',
      'retrospective',
      'French New Wave',
      'cinema',
      'Jacques Rozier',
    ],
  },
  {
    slug: 'will-you-be-profitable-my-friend',
    title: 'Will You Be Profitable, My Friend?',
    artists: ['Collection Exhibition'],
    curators: ['Matilda Olof-Ors'],
    venue: 'Moderna Museet',
    city: 'Stockholm',
    dates: {
      start: '2026-06-13',
      end: '2027-09-19',
    },
    address: 'Exercisplan 4, Skeppsholmen, 111 49 Stockholm, Sweden',
    openingHours: 'Tue & Fri 10:00–20:00; Wed–Thu, Sat–Sun 10:00–18:00; Closed Mon',
    website: 'https://www.modernamuseet.se/en/stockholm/exhibitions/swedish-post-war-period-in-the-moderna-museet-collection/',
    description:
      'Featuring around ninety works from the Moderna Museet Collection, this exhibition traces Swedish art from 1945 to 1979. From postwar abstraction and expressive painting to politically engaged installations, it explores four transformative decades shaped by the welfare state, the Cold War, and rapid social change.',
    yuranjaNote:
      'An outstanding introduction to post-war Swedish art, bringing together iconic works that reveal how artists responded to optimism, anxiety, and profound cultural transformation.',
    format: 'group',
    categories: [],
    mediaTypes: [],
    admission: {
      status: 'included',
      display: 'From 170 kr · Reduced rates available',
      fromPrice: '170 kr',
      ticketUrl: 'https://www.modernamuseet.se/en/stockholm/tickets-and-memberships/',
      checkedAt: '2026-08-13',
    },
    tags: [
      'collection exhibition',
      'post-war art',
      'Swedish art',
      'modern art',
      'painting',
      'installation',
    ],
  },
  {
    slug: 'preis-der-nationalgalerie-2026',
    title: 'Preis der Nationalgalerie 2026',
    artists: ['Maurizio Cattelan'],
    curators: ['Klaus Biesenbach'],
    venue: 'Neue Nationalgalerie',
    city: 'Berlin',
    dates: {
      start: '2026-02-14',
      end: '2026-09-14',
    },
    address: 'Potsdamer Str. 50, 10785 Berlin',
    openingHours: 'Tue–Wed 10:00–18:00 · Thu 10:00–20:00 · Fri–Sun 10:00–18:00',
    website:
      'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/home.html',
    description:
      'Cattelan’s proposal for the prize year is characteristically precise and provocatively plain — a single gesture that reframes the glass pavilion as stage rather than container. Expect lines on weekends; weekdays before noon are calmest.',
    format: 'solo',
    categories: ['installation'],
    mediaTypes: [],
    admission: {
      status: 'included',
      display: 'From €20 · Reduced rates available',
      fromPrice: '€20',
      ticketUrl:
        'https://www.smb.museum/en/museums-institutions/neue-nationalgalerie/plan-your-visit/prices-tickets/',
      checkedAt: '2026-08-13',
    },
    tags: ['solo show', 'sculpture', 'installation'],
  },
  {
    slug: 'regift',
    title: 'Regift',
    artists: ['Group Exhibition'],
    curators: ['Alison Coplan', 'Stefanie Hessler', 'John Miller'],
    venue: 'Luma Westbau',
    city: 'Zurich',
    dates: {
      start: '2026-06-13',
      end: '2026-09-06',
    },
    address: 'Limmatstrasse 270, 8005 Zurich, Switzerland',
    openingHours: 'Tue–Sun 11:00–18:00 (check venue for holiday hours)',
    website: 'https://swissinstitute.net/exhibitions/regift-2',
    description:
      'Marking Swiss Institute’s 40th anniversary, Regift revisits the landmark 2009 exhibition through more than fifty artists whose works explore generosity, exchange, reciprocity, and value. Co-produced with Luma Foundation, the exhibition expands the original premise to consider gift-giving rituals across cultures, from personal celebrations to ancestral offerings and collective futures.',
    yuranjaNote:
      'An ambitious anniversary exhibition that rethinks the gift as both artwork and social practice, bringing together four decades of Swiss Institute’s international artistic network.',
    format: 'group',
    categories: [],
    mediaTypes: [],
    admission: {
      status: 'free',
      display: 'Free admission',
      ticketUrl: 'https://luma-westbau.com/en/visit',
      checkedAt: '2026-08-13',
    },
    tags: [
      'group exhibition',
      'contemporary art',
      'anniversary',
      'installation',
      'conceptual art',
      'gift economy',
    ],
  },
  {
    slug: 'bangkok-art-biennale-angels-and-mara',
    title: 'Angels & Mara',
    artists: ['72 artists and collectives'],
    curators: ['Apinan Poshyananda'],
    venue: 'Bangkok Art Biennale',
    city: 'Bangkok',
    dates: {},
    address: '',
    openingHours: '',
    website: '',
    description:
      'The fifth Bangkok Art Biennale presents more than 200 works by 72 artists and collectives of 29 nationalities across 11 venues.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: ANGELS_AND_MARA_PATH,
    essayLabel: 'Bangkok Art Biennale – Angels & Mara',
    format: 'group',
    categories: [],
    mediaTypes: [],
    tags: ['biennale', 'group show'],
  },
  {
    slug: 'the-limits-of-control',
    title: 'The Limits of Control',
    artists: ['Latthapon Duke Korkiatarkul'],
    venue: 'Bangkok Kunsthalle',
    city: 'Bangkok',
    dates: {},
    address: '',
    openingHours: '',
    website: '',
    description:
      'The exhibition space serves as both the artist’s studio and a laboratory. Works continue to be produced throughout the exhibition period.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: BANGKOK_JEWELS_PATH,
    essayLabel: 'Bangkok and Its Jewels',
    format: 'solo',
    categories: [],
    mediaTypes: [],
    tags: ['solo show'],
  },
  {
    slug: 'mapping-the-studio-i-fat-chance-john-cage',
    title: 'Mapping the Studio I (Fat Chance John Cage)',
    artists: ['Bruce Nauman'],
    venue: 'Bangkok Kunsthalle',
    city: 'Bangkok',
    dates: {},
    address: '',
    openingHours: '',
    website: '',
    description: 'A night recording of the artist’s studio, made in his absence.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: BANGKOK_JEWELS_PATH,
    essayLabel: 'Bangkok and Its Jewels',
    format: 'solo',
    categories: ['media'],
    mediaTypes: ['moving-image'],
    tags: ['solo show', 'moving image'],
  },
  {
    slug: 'a-bit-fountain-and-a-bit-not',
    title: 'A Bit Fountain and a Bit Not',
    artists: ['Not Vital'],
    venue: 'Bangkok Kunsthalle',
    city: 'Bangkok',
    dates: {},
    address: '',
    openingHours: '',
    website: '',
    description: 'A staircase handrail becomes a sculpture through which water flows.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: BANGKOK_JEWELS_PATH,
    essayLabel: 'Bangkok and Its Jewels',
    format: 'solo',
    categories: ['installation'],
    mediaTypes: [],
    tags: ['solo show', 'installation'],
  },
  {
    slug: 'and-still-another-after',
    title: 'And Still, Another After',
    artists: ['Group Exhibition'],
    curators: ['Rinrada Na Chiangmai'],
    venue: 'The Jim Thompson Art Center',
    city: 'Bangkok',
    dates: {},
    address: '',
    openingHours: '',
    website: '',
    description:
      'Young Thai artists born between the mid-1990s and the early 2000s, curated by Rinrada Na Chiangmai.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: BANGKOK_JEWELS_PATH,
    essayLabel: 'Bangkok and Its Jewels',
    format: 'group',
    categories: [],
    mediaTypes: [],
    tags: ['group show'],
  },
  {
    slug: 'giving-life',
    title: 'Giving Life',
    artists: ['Rirkrit Tiravanija', 'Alexander Calder', 'Paul Chan', 'Ryan Gander', 'Bassim Al Shaker'],
    venue: 'Dib Bangkok',
    city: 'Bangkok',
    dates: {},
    dateDisplay: 'December 2025–May 2027',
    address: '',
    openingHours: '',
    website: '',
    description:
      'A collection exhibition at Dib Bangkok. On view until May 2027. James Turrell’s permanent installation Straight Up stands outside the building.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: BANGKOK_JEWELS_PATH,
    essayLabel: 'Bangkok and Its Jewels',
    format: 'group',
    categories: [],
    mediaTypes: [],
    admission: {
      status: 'paid',
      display: '500 baht',
    },
    tags: ['group show'],
  },
  {
    slug: 'the-sacred-mountain',
    title: 'The Sacred Mountain',
    artists: ['Jinjoon Lee'],
    venue: 'Gallery VER',
    city: 'Bangkok',
    dates: {},
    address: '',
    openingHours: '',
    website: '',
    description: 'A solo exhibition by Jinjoon Lee at Gallery VER, in the N22 Art Complex.',
    yuranjaNote: 'The essay is in the Journal.',
    essayPath: SACRED_MOUNTAIN_PATH,
    essayLabel: 'Jinjoon Lee, The Sacred Mountain – Gallery VER',
    format: 'solo',
    categories: ['media'],
    mediaTypes: ['moving-image'],
    tags: ['solo show'],
  },
]

/**
 * Whether an exhibition matches a primary filter id.
 * MEDIA matches any exhibition with category "media" (mediaTypes reserved for a future sub-filter).
 * @param {ExhibitionRecord} exhibition
 * @param {string} filterId
 */
export function exhibitionMatchesFilter(exhibition, filterId) {
  if (!filterId || filterId === 'all') return true

  const format = exhibition.format
  const categories = exhibition.categories ?? []

  if (filterId === 'solo') return format === 'solo'
  if (filterId === 'group') return format === 'group'
  if (filterId === 'media') return categories.includes('media')
  if (filterId === 'installation') return categories.includes('installation')
  if (filterId === 'performance') return categories.includes('performance')

  return true
}

/** @param {ExhibitionRecord} exhibition */
export function getExhibitionCategory(exhibition) {
  const tag = exhibition.tags?.[0]
  if (!tag) return 'Exhibition'
  return tag
}

/** @param {string | undefined} slug */
export function getExhibitionBySlug(slug) {
  if (!slug) return null
  return exhibitions.find((e) => e.slug === slug) ?? null
}

/** @param {{ start?: string, end?: string }} dates @param {'long' | 'short'} [style] */
export function formatExhibitionDates(dates, style = 'long') {
  if (!dates?.start && !dates?.end) return ''

  const opts =
    style === 'short'
      ? { month: 'short', day: 'numeric', year: 'numeric' }
      : { month: 'long', day: 'numeric', year: 'numeric' }

  const fmt = new Intl.DateTimeFormat('en-US', opts)

  if (dates.start && dates.end) {
    const startYear = dates.start.slice(0, 4)
    const endYear = dates.end.slice(0, 4)
    const startStr = fmt.format(new Date(`${dates.start}T12:00:00`))
    const endStr = fmt.format(new Date(`${dates.end}T12:00:00`))
    if (startYear === endYear && style === 'short') {
      const endNoYear = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
      }).format(new Date(`${dates.end}T12:00:00`))
      return `${startStr} — ${endNoYear}, ${endYear}`
    }
    return `${startStr} — ${endStr}`
  }

  if (dates.end) {
    return `Through ${fmt.format(new Date(`${dates.end}T12:00:00`))}`
  }

  return fmt.format(new Date(`${dates.start}T12:00:00`))
}

/** @param {string[] | undefined} items */
export function formatList(items) {
  if (!items?.length) return ''
  return items.join(', ')
}

/**
 * Visitor-facing admission summary. Prefer `display`; never invent prices.
 * @param {ExhibitionAdmission | undefined} admission
 */
export function getAdmissionDisplay(admission) {
  if (!admission || admission.status === 'unknown' || !admission.display) {
    return 'Check current admission'
  }
  return admission.display
}
