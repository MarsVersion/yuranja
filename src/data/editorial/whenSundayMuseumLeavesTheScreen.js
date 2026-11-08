/**
 * When Sunday Museum Leaves the Screen — editorial document.
 * Body prose follows src/assets/texts/NHK Sunday Museum 50th Anniversary Exhibition.docx
 * (wording, paragraph order and emphasis preserved).
 * Captions follow src/assets/texts/Captions  NHK Sunday Museum 50th Anniversary Exhibition.docx.
 */

export const WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_PATH =
  '/journal/when-sunday-museum-leaves-the-screen'

function nhkImage(filename) {
  return `/images/journal/NHK/${encodeURI(filename)}`
}

export const ISHIDA_FLY_IMAGE = nhkImage('A Man Who Has Lost the Ability to Fly.png')
export const KONOIKE_CURTAIN_IMAGE = nhkImage('Drop Curtain of Cowhide.png')
export const NAKANOSHIMA_MUSEUM_IMAGE = nhkImage('Nakanoshima Museum.jpg')

/** @type {import('./blocks.js').EditorialBlock[]} */
const whenSundayMuseumLeavesTheScreenBlocks = [
  {
    type: 'p',
    text: 'The Nakanoshima Museum of Art is hard to miss. Its matte black walls make it look almost solid from a distance, until you catch sight of the broad windows cut into the façade. Inside, daylight spills into an atrium that rises through all five floors. Katsuhiko Endo designed this space as a public passage. You can walk through the building on your way somewhere else or stop for a moment and look up.',
  },
  {
    type: 'p',
    parts: [
      {
        text: 'The passage leads up to the fifth-floor galleries, where an exhibition marks fifty years of NHK’s ',
      },
      { em: 'Sunday Museum' },
      {
        text: '. The Japanese television programme has been on air since 1976. In Osaka, more than 140 works featured on the show are on view alongside clips from past episodes. There’s a Jōmon clay vessel from Niigata with a rim that curls like flames, as well as Paul Cézanne’s ',
      },
      { em: 'Bathers' },
      { text: ' and Alberto Giacometti’s ' },
      { em: 'The Nose' },
      { text: '. With so much to see, I found myself slowing down in front of a silk kimono.' },
    ],
  },
  {
    type: 'p',
    parts: [
      { text: 'Kunihiko Moriguchi’s ' },
      { em: 'Fresh Snow' },
      { text: ' (1986) is patterned with sharp geometric shapes. Moriguchi uses ' },
      { em: 'yūzen' },
      {
        text: ', a technique that keeps dye from reaching selected areas of the cloth. Looking at the kimono on display, I wondered what would happen to those precise shapes when someone put it on. A line might bend at the elbow or disappear into a fold.',
      },
    ],
  },
  {
    type: 'p',
    parts: [
      { text: 'At first, the plane in Tetsuya Ishida’s ' },
      { em: 'A Man Who Has Lost the Ability to Fly' },
      {
        text: ' (1996) looks as if it’s banking across a grey sky. Then you notice the metal supports beneath it. A man in a brown suit has become part of a battered amusement ride. His head sticks out of the plane’s nose, just below the propeller. Faded cartoon faces still smile from the wings.',
      },
    ],
  },
  {
    type: 'p',
    text: 'Ishida painted this in the years after Japan’s economic bubble burst. The man spreads his arms like a child pretending to fly. The pose is playful, but the longer I looked at him, the more I felt the frustration of being held in place.',
  },
  {
    type: 'figure',
    src: ISHIDA_FLY_IMAGE,
    width: 2506,
    height: 1774,
    alt: 'Tetsuya Ishida, A Man Who Has Lost the Ability to Fly: a man in a brown suit fused into a propeller plane, arms outstretched, held up by metal supports against a grey sky',
    captionParts: [
      { text: 'Ishida Tetsuya, ' },
      { em: 'A Man Who has Lost the Ability to Fly' },
      { text: ', 1996, Shizuoka Prefectural Museum of Art.' },
    ],
    credit: 'Photo: Yuranja.',
  },
  {
    type: 'p',
    parts: [
      { text: 'Tomoko Konoike’s ' },
      { em: 'Drop Curtain of Cowhide' },
      {
        text: ' (2015) stretches almost the full width of the gallery. At six metres high and twenty-four metres wide, it makes the people walking in front of it look small. Black lines spread like roots across a patch of yellow. Further along, fine white lines thread through a bright red shape that looks like a heart.',
      },
    ],
  },
  {
    type: 'p',
    text: 'Konoike worked in crayon and watercolour on pieces of cowhide stitched together. As you walk along the curtain, you can see seams crossing the image and irregular edges curling away from the wall. Some pieces near the top are left bare. In a work so full of colour, those quiet patches are where the cowhide is easiest to recognise as skin.',
  },
  {
    type: 'figure',
    src: KONOIKE_CURTAIN_IMAGE,
    width: 3474,
    height: 2086,
    alt: 'Tomoko Konoike, Drop Curtain of Cowhide: a vast painted cowhide mural with black root-like lines, yellow and red zones, spanning a white gallery wall as visitors walk past',
    captionParts: [
      { text: 'Konoike Tomoko, ' },
      { em: 'Drop Curtain of Cowhide' },
      { text: ', 2015, Takahashi Ryutaro Collection.' },
    ],
    credit: 'Photo: Yuranja.',
  },
  {
    type: 'p',
    parts: [
      {
        text: 'The exhibition covers centuries in the space of a few rooms. One moment you’re looking at the metal feathers of an owl-shaped helmet, the next at the sharp geometry of a silk kimono or the seams in Tomoko Konoike’s cowhide curtain. That variety feels right for an exhibition marking fifty years of ',
      },
      { em: 'Sunday Museum' },
      {
        text: '. A single episode can spend time with one artist or one work. In Osaka, you can see what fifty years of those encounters add up to, and make a few connections of your own.',
      },
    ],
  },
  {
    type: 'p',
    compact: true,
    parts: [
      { strong: 'NHK Sunday Museum 50th Anniversary Exhibition' },
      {
        text: '\nNakanoshima Museum of Art, Osaka · Fifth-floor galleries\n10 October–20 December 2026',
      },
    ],
  },
  {
    type: 'externalLink',
    href: 'https://nakka-art.jp/en/exhibition-post/nichibiten50-en/',
    label: 'Official exhibition page',
  },
]

export const whenSundayMuseumLeavesTheScreenDocument = {
  id: 'when-sunday-museum-leaves-the-screen',
  path: WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_PATH,
  label: 'Journal',
  title: 'When Sunday Museum Leaves the Screen',
  subtitle: 'NHK Sunday Museum 50th Anniversary Exhibition',
  author: 'Jung Me Chai',
  description:
    'A review of the NHK Sunday Museum 50th Anniversary Exhibition at Nakanoshima Museum of Art, Osaka, 10 October–20 December 2026.',
  teaser:
    'At first, the plane looks as if it’s banking across a grey sky. Then you notice the metal supports beneath it.',
  schemaType: 'Article',
  about: [
    'NHK Sunday Museum',
    'Nakanoshima Museum of Art, Osaka',
    'Ishida Tetsuya',
    'Konoike Tomoko',
  ],
  socialImage: ISHIDA_FLY_IMAGE,
  figure: {
    src: NAKANOSHIMA_MUSEUM_IMAGE,
    width: 960,
    height: 720,
    alt: 'Exterior view of the Nakanoshima Museum of Art, Osaka: a matte black cubic building with broad windows above a wide stone staircase',
    caption:
      'Exterior view of the Nakanoshima Museum of Art, Osaka. Architecture by Katsuhiko Endo. Photo: Sakai Yayoi / CC0 1.0 Universal',
  },
  exhibition: {
    category: 'Review',
    title: 'NHK Sunday Museum 50th Anniversary Exhibition',
    venue: 'Nakanoshima Museum of Art',
    city: 'Osaka',
    dates: { start: '2026-10-10', end: '2026-12-20' },
  },
  backLink: { to: '/exhibitions', label: '← Back to Exhibitions' },
  blocks: whenSundayMuseumLeavesTheScreenBlocks,
}
