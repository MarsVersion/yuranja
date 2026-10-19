/**
 * SPIRIT WORLD: THEgallery at Asia NOW Paris — editorial document.
 * Body prose follows src/assets/texts/THEgallery at Asia NOW Paris.docx
 * (wording, paragraph order, headings and emphasis preserved).
 */

export const SPIRIT_WORLD_THEGALLERY_PATH = '/journal/spirit-world-thegallery-asia-now-paris'

const THEGALLERY_URL = 'https://thegallery.art/en'
const ASIA_NOW_URL = 'https://asianowparis.com/asia-now-2026-home/'

function theImage(filename) {
  return `/images/journal/THE/${encodeURI(filename)}`
}

export const SPIRIT_WORLD_BOOTH_IMAGE = theImage('The booth of the THEgallery.png')
const NOMIN_BOLD_IMAGE = theImage(
  'Nomin Bold, Oron series 6, 2023, Gas mask, mixed media. Installation, 20 x 60 x 20 cm.png',
)
const GERELKHUU_IMAGE = theImage(
  'Gerelkhuu Ganbold, Interference, 2020, Acrylic on canvas, 150 x 640 cm : each 4 pieces 150 x 160 cm.png',
)
const BAATARZORIG_IMAGE = theImage(
  'Baatarzorig Batjargal, „Mantra“ , 2024, Paraffin, WWII-ammunition box, 140 x 70 x 40 cm.png',
)
const SHIJIRBAATAR_IMAGE = theImage(
  'Shijirbaatar Jambalsuren, Urbanization series, 2024, 45 x x40 cm, mixed media on wood.png',
)

/** @type {import('./blocks.js').EditorialBlock[]} */
const spiritWorldBlocks = [
  {
    type: 'p',
    parts: [
      {
        text: 'Four Buddha figures on a wartime ammunition box. Gas masks incorporated into sculptures resembling hobby horses. Painted faces surrounded by fragments of Mongolia’s past. The works in ',
      },
      { em: 'SPIRIT WORLD' },
      {
        text: ' bring spiritual traditions into close contact with the pressures of contemporary life.',
      },
    ],
  },
  {
    type: 'p',
    text: 'At Asia NOW Paris, Thomas Eller’s THEgallery presents four Mongolian artists: Nomin Bold, Gerelkhuu Ganbold, Baatarzorig Batjargal and Shijirbaatar Jambalsuren. Their paintings and sculptures connect belief with personal memory, environmental concerns and cultural survival.',
  },
  {
    type: 'p',
    text: 'The exhibition’s starting point is a conviction expressed in the gallery’s introduction: “In Mongolia spirituality is not optional. The spiritual world is real.” For these artists, connections with nature, shamanic practices and Buddhist heritage inform how the past is remembered and how the present is understood.',
  },
  { type: 'h2', text: 'From a water mill to Paris' },
  {
    type: 'p',
    text: 'Behind the presentation is Thomas Eller, the German artist, curator and writer who is also a member of Yuranja’s editorial team.',
  },
  {
    type: 'p',
    text: 'His gallery is based in a water mill in Mürsbach, near Bamberg. From this rural setting, its activities reach across continents.',
  },
  {
    type: 'p',
    text: 'Eller’s experience has taken him through Europe, the United States and Asia. During six years in Beijing, he founded Gallery Weekend Beijing, bringing international audiences into contact with the city’s art scene. He later spent three years as founding director of the China Arts & Sciences Project in Jingdezhen. His curatorial work includes the seventh Guangzhou Triennial in 2023 and, this year, the Mongolia Pavilion at the Venice Biennale.',
  },
  {
    type: 'p',
    parts: [
      { text: 'That last connection is particularly relevant to ' },
      { em: 'SPIRIT WORLD' },
      {
        text: '. Nomin Bold and Gerelkhuu Ganbold both feature in the 2026 Mongolia Pavilion. In Paris, their work is presented alongside that of Batjargal and Jambalsuren.',
      },
    ],
  },
  { type: 'h2', text: 'Four ways into the spirit world' },
  {
    type: 'p',
    parts: [
      {
        text: 'Nomin Bold participated in documenta in 2017 and the Venice Biennale in 2026. Her ',
      },
      { em: 'Oron' },
      {
        text: ' series brings Buddhist and shamanic references together with gas masks. Mounted on long handles, the objects resemble hobby horses, with colourful fabrics giving each its own character. The masks introduce a more troubling association: the need for protection from the air we breathe.',
      },
    ],
  },
  {
    type: 'figure',
    src: NOMIN_BOLD_IMAGE,
    width: 1560,
    height: 1568,
    alt: 'Two gas-mask sculptures side by side: one wrapped in pink fabric with beaded strands and skull-like forms, the other covered in patterned fabric with round glass lenses',
    captionParts: [
      { text: 'Nomin Bold, ' },
      { em: 'Oron series 6' },
      { text: ', 2023. Gas mask and mixed media installation, 20 × 60 × 20 cm.' },
    ],
  },
  {
    type: 'p',
    parts: [
      { text: 'Gerelkhuu Ganbold’s ' },
      { em: 'Interference' },
      {
        text: ' takes a personal route. The four-part painting stretches over six metres and gathers memories of people and experiences that have stayed with him. In his accompanying statement, he describes including things he both loves and hates about his past. Painting becomes a way to preserve those connections while keeping them distinct from life in the present.',
      },
    ],
  },
  {
    type: 'figure',
    src: GERELKHUU_IMAGE,
    width: 1556,
    height: 1526,
    alt: 'Close view of a painting: a blue mythical beast with tusks and yellow eyes, surrounded by skeletal figures against red ornament',
    captionParts: [
      { text: 'Gerelkhuu Ganbold, ' },
      { em: 'Interference' },
      {
        text: ', 2020. Acrylic on canvas, 150 × 640 cm overall; four panels, each 150 × 160 cm.',
      },
    ],
  },
  {
    type: 'p',
    parts: [
      { text: 'Baatarzorig Batjargal’s ' },
      { em: 'Mantra' },
      {
        text: ' creates a sharp encounter between devotion and military history. Four Buddha figures, presented as votive candles, stand on a German Second World War ammunition box. The work reverses a familiar gesture: instead of offering a candle to the Buddha, the Buddha figure itself becomes the candle.',
      },
    ],
  },
  {
    type: 'figure',
    src: BAATARZORIG_IMAGE,
    width: 1196,
    height: 1562,
    alt: 'Four white Buddha figures with lit wicks standing on a dark wooden ammunition crate with rope handles and red grid panels',
    captionParts: [
      { text: 'Baatarzorig Batjargal, ' },
      { em: 'Mantra' },
      { text: ', 2024. Paraffin and Second World War ammunition box, 140 × 70 × 40 cm.' },
    ],
  },
  {
    type: 'p',
    parts: [
      { text: 'Shijirbaatar Jambalsuren’s ' },
      { em: 'Urbanization' },
      {
        text: ' series draws us towards quieter encounters. Young women look outward or lower their eyes, their faces accompanied by historical documents, newspaper clippings and postcards. These fragments connect the portraits with Mongolia’s landscape and cultural heritage.',
      },
    ],
  },
  {
    type: 'p',
    parts: [
      { text: 'An inspiration for the series is ' },
      { em: 'White Tara' },
      {
        text: ', the seventeenth-century sculpture by Zanabazar, the artist and spiritual leader. Its influence brings a historical image of contemplation into these contemporary portraits.',
      },
    ],
  },
  {
    type: 'figure',
    src: SHIJIRBAATAR_IMAGE,
    width: 1258,
    height: 1388,
    alt: 'Mixed-media portrait on a turquoise wooden panel: a woman’s face assembled from photographic fragments, including a cart and a camel at sunset',
    captionParts: [
      { text: 'Shijirbaatar Jambalsuren, ' },
      { em: 'Urbanization series' },
      { text: ', 2024. Mixed media on wood, 45 × 40 cm.' },
    ],
  },
  { type: 'h2', text: 'Tradition in the present tense' },
  {
    type: 'p',
    parts: [
      {
        text: 'The exhibition also introduces audiences to Mongol Zurag, a modern Mongolian art tradition that draws on older visual practices. In ',
      },
      { em: 'SPIRIT WORLD' },
      {
        text: ', that relationship between inheritance and invention takes many forms. Spiritual imagery can hold a memory, confront violence or express concern for the environment.',
      },
    ],
  },
  {
    type: 'p',
    text: 'Eller and THEgallery bring these approaches together while allowing each artist’s concerns to emerge. You might first notice the scale of a painting, the expression on a face or the strange familiarity of a masked horse. The histories behind those images unfold more slowly.',
  },
  {
    type: 'p',
    text: 'There is plenty here to pause over during Paris’s busy art week. The works ask how beliefs and memories survive change, and what happens when familiar traditions take unexpected forms.',
  },
  {
    type: 'p',
    compact: true,
    parts: [
      { strong: 'SPIRIT WORLD @ Asia NOW Paris' },
      { text: '\n' },
      { strong: 'THEgallery · Stand R01, Cour des Remises' },
      { text: '\nMonnaie de Paris, 11 Quai de Conti, 75006 Paris\n\nArtists\n' },
      { link: 'Nomin Bold', href: `${THEGALLERY_URL}/artists/nomin-bold`, external: true },
      { text: '\n' },
      {
        link: 'Gerelkhuu Ganbold',
        href: `${THEGALLERY_URL}/artists/gerelkhuu-ganbold`,
        external: true,
      },
      { text: '\n' },
      {
        link: 'Baatarzorig Batjargal',
        href: `${THEGALLERY_URL}/artists/baatarzorig-batjargal`,
        external: true,
      },
      { text: '\n' },
      {
        link: 'Shijirbaatar Jambalsuren',
        href: `${THEGALLERY_URL}/artists/shijirbaatar-jambalsuren`,
        external: true,
      },
      { text: '\n\n' },
      { strong: 'October 19–24, 2026' },
      {
        text: '\nOctober 19: VIP preview, by invitation\nOctober 20–24: open to the public\n\nMore information: ',
      },
      { link: 'THEgallery', href: THEGALLERY_URL, external: true },
      { text: ' · ' },
      { link: 'Asia NOW Paris', href: ASIA_NOW_URL, external: true },
    ],
  },
]

export const spiritWorldThegalleryDocument = {
  id: 'spirit-world-thegallery-asia-now-paris',
  path: SPIRIT_WORLD_THEGALLERY_PATH,
  label: 'Journal',
  title: 'SPIRIT WORLD: THEgallery at Asia NOW Paris',
  subtitle: 'October 19–24, 2026 · Monnaie de Paris',
  description:
    'Four Buddha figures on a wartime ammunition box. THEgallery presents four Mongolian artists in SPIRIT WORLD at Asia NOW Paris, 19–24 October 2026.',
  teaser:
    'Four Buddha figures on a wartime ammunition box. Gas masks incorporated into sculptures resembling hobby horses. Painted faces surrounded by fragments of Mongolia’s past.',
  schemaType: 'Article',
  about: [
    'SPIRIT WORLD',
    'THEgallery',
    'Asia NOW Paris',
    'Nomin Bold',
    'Gerelkhuu Ganbold',
    'Baatarzorig Batjargal',
    'Shijirbaatar Jambalsuren',
  ],
  socialImage: SPIRIT_WORLD_BOOTH_IMAGE,
  figure: {
    src: SPIRIT_WORLD_BOOTH_IMAGE,
    width: 1928,
    height: 1350,
    alt: 'THEgallery booth with a large blue-and-red painting, two tall gas-mask sculptures on poles, a dark crate topped with small white figures, and works on the white walls',
    caption: 'Installation view of THEgallery’s booth.',
  },
  backLink: { to: '/journal', label: '← Back to Journal' },
  blocks: spiritWorldBlocks,
}
