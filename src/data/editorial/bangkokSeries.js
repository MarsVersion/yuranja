/**
 * Bangkok, Beyond the Biennale.
 * Body prose follows the supplied essay text: wording, order, and emphasis preserved.
 * Photographs are used whole. No image credit was supplied, so none is added.
 */

function bangkokImage(filename) {
  return `/images/journal/bangkok/${encodeURI(filename)}`
}

export const BANGKOK_SPECIAL_PATH = '/journal/bangkok-beyond-the-biennale'
export const ANOTHER_BIENNALE_PATH = '/journal/another-biennale-really'
export const ANGELS_AND_MARA_PATH = '/journal/bangkok-art-biennale-angels-and-mara'
export const BANGKOK_JEWELS_PATH = '/journal/bangkok-and-its-jewels'
export const SACRED_MOUNTAIN_PATH = '/journal/jinjoon-lee-the-sacred-mountain'

export const BANGKOK_PATHS = [
  ANOTHER_BIENNALE_PATH,
  ANGELS_AND_MARA_PATH,
  BANGKOK_JEWELS_PATH,
  SACRED_MOUNTAIN_PATH,
]

export function isBangkokPath(pathname) {
  const normalized = pathname.replace(/\/$/, '') || '/'
  return BANGKOK_PATHS.includes(normalized)
}

export const BANGKOK_LANDING_TOP = bangkokImage('BK landing top.png')
export const BANGKOK_LANDING_TOP_ALT =
  'A dog sits in a pool of light on a wooden floor, looking upward in a dark room'

export const BANGKOK_SPECIAL_HERO = bangkokImage('BK langing2.png')
export const BANGKOK_SPECIAL_HERO_ALT =
  'A figure in segmented metal armor raises a jagged sword amid smoke, with a rope across the foreground'

export const BANGKOK_SPECIAL_ATRIUM = bangkokImage('BK landing1.png')
export const BANGKOK_SPECIAL_ATRIUM_ALT =
  'Looking down through the Bangkok Art and Culture Centre atrium, with Angels & Mara banners beside the escalators'

export const BANGKOK_SPECIAL_FRAMES = [
  {
    src: bangkokImage('BK BAB BillV.png'),
    alt: 'Two figures stand under a sheet of falling water against a black ground',
    width: 966,
    height: 1760,
  },
  {
    src: bangkokImage('BK BAB Sylvie Selig.png'),
    alt: 'A drawn figure holds a gun to their flower-crowned head, with a bird, a rat, and a pig at their feet',
    width: 1610,
    height: 2154,
  },
  {
    src: bangkokImage('BK dip turell.jpeg'),
    alt: 'A steep concrete stair rises to a small door in a cylindrical tower',
    width: 4284,
    height: 5712,
  },
  {
    src: bangkokImage('BK VER Lee1.png'),
    alt: 'Colored threads and data readouts spread across a black screen',
    width: 2664,
    height: 1532,
  },
]

export const BANGKOK_SPECIAL_IMAGE = bangkokImage('BK BAB AESF.png')
export const BANGKOK_SPECIAL_IMAGE_ALT =
  'Masked, costumed figures, including animal hybrids, stand in a dense green jungle'

/** Table of contents, in reading order. Article 04 returns to the special. */
export const BANGKOK_ARTICLES = [
  {
    number: '01',
    path: ANOTHER_BIENNALE_PATH,
    title: 'Another Biennale, Really?',
    subtitle: 'New Art, Old Exhibition Formats',
  },
  {
    number: '02',
    path: ANGELS_AND_MARA_PATH,
    title: 'Bangkok Art Biennale – Angels & Mara',
    subtitle: 'Encountering Māra in the City of Angels',
  },
  {
    number: '03',
    path: BANGKOK_JEWELS_PATH,
    title: 'Bangkok and Its Jewels',
    subtitle: 'Contemporary Art Beyond the Biennale',
  },
  {
    number: '04',
    path: SACRED_MOUNTAIN_PATH,
    title: 'Jinjoon Lee, The Sacred Mountain – Gallery VER',
    subtitle: 'Can a Machine Pray?',
  },
]

export const anotherBiennaleDocument = {
  "id": "another-biennale-really",
  "path": "/journal/another-biennale-really",
  "label": "Journal",
  "title": "Another Biennale, Really?",
  "subtitle": "New Art, Old Exhibition Formats",
  "description": "At one of the biennales I visited this year, an enormous shopping mall was among the exhibition venues.",
  "teaser": "At one of the biennales I visited this year, an enormous shopping mall was among the exhibition venues.",
  "schemaType": "Article",
  "about": [
    "Biennale",
    "Exhibition formats"
  ],
  "socialImage": "/images/journal/bangkok/BK%20landing%20top.png",
  "figure": {
    "src": "/images/journal/bangkok/BK%20landing%20top.png",
    "alt": "A dog sits in a pool of light on a wooden floor, looking upward in a dark room",
    "caption": "Piero Golia, The Dog and the Drop, Bangkok Art and Culture Centre, Bangkok, photo: Yuranja."
  },
  "nextLink": {
    "to": "/journal/bangkok-art-biennale-angels-and-mara",
    "label": "Next — Bangkok Art Biennale – Angels & Mara"
  },
  "blocks": [
    {
      "type": "p",
      "text": "At one of the biennales I visited this year, an enormous shopping mall was among the exhibition venues. After wandering through crowds of shoppers and endless displays of merchandise in search of the artwork, I eventually gave up and left. Had I come to see art or to take part in a treasure hunt? Perhaps not finding the artwork was part of the artistic experience."
    },
    {
      "type": "p",
      "text": "This year, I visited the biennales in Gwangju, Busan and Bangkok. Different cities, different cultures, different artists. And yet, something felt strangely familiar."
    },
    {
      "type": "p",
      "text": "Art has changed. The world has changed. But what about the biennale?"
    },
    {
      "type": "h2",
      "text": "The Age of the Biennale"
    },
    {
      "type": "p",
      "text": "Since the first Venice Biennale in 1895, the biennale has become a global phenomenon. Include triennials, documenta and other recurring international art exhibitions, and the number runs into the hundreds."
    },
    {
      "type": "p",
      "text": "The proliferation of biennales gained particular momentum in the 1990s, following the end of the Cold War and the acceleration of globalisation. Regions wanted a voice in the international art world; cities wanted to put themselves on the cultural map. The biennale proved a rather convenient way of accommodating both ambitions."
    },
    {
      "type": "p",
      "text": "And so biennales began popping up around the world."
    },
    {
      "type": "p",
      "text": "The basic recipe for a contemporary biennale goes something like this:"
    },
    {
      "type": "p",
      "text": "An ambitious theme addressing the zeitgeist, an artistic director with an international profile, artists invited from around the world, exhibition venues scattered across the city, and an accompanying programme of symposia, artist talks and workshops."
    },
    {
      "type": "p",
      "text": "Change the name of the city and the list of artists, and you have the makings of another biennale."
    },
    {
      "type": "h2",
      "text": "Back Then, It Made Sense"
    },
    {
      "type": "p",
      "text": "There were good reasons for art to venture beyond the walls of the museum. With the emergence of large-scale installations and media art, conventional exhibition spaces were no longer always adequate. The museum itself, as an institutional space, had also become the subject of criticism."
    },
    {
      "type": "p",
      "text": "Disused factories, warehouses and docklands became sites of artistic experimentation. Art moved into the city, and the city's history and social fabric, in turn, became part of the art."
    },
    {
      "type": "p",
      "text": "Back then, it made sense."
    },
    {
      "type": "p",
      "text": "Changes in artistic practice demanded changes in exhibition formats."
    },
    {
      "type": "p",
      "text": "But have we now reversed that relationship? Rather than developing new ways of exhibiting art in response to artistic practice, are we fitting art into a predetermined exhibition format?"
    },
    {
      "type": "p",
      "text": "What was once an innovation became a tradition. And what became a tradition eventually became a habit."
    },
    {
      "type": "p",
      "text": "The biennale has become remarkably adept at imitation."
    },
    {
      "type": "h2",
      "text": "Venue, Venue, Venue"
    },
    {
      "type": "p",
      "text": "The first thing one needs when visiting a biennale is a map. Then comes the itinerary. Check the locations, opening hours and transport connections, and plan the day accordingly."
    },
    {
      "type": "p",
      "text": "An appreciation of contemporary art is useful. A working knowledge of logistics is equally advisable."
    },
    {
      "type": "p",
      "text": "Of course, there is nothing inherently wrong with an exhibition taking place across multiple venues. Nor do all the venues necessarily have to share a common context."
    },
    {
      "type": "p",
      "text": "But surely, after encountering a work, one ought to have some sense of why it is there, of all places?"
    },
    {
      "type": "p",
      "text": "There should be a reason for choosing a temple rather than a museum, a disused factory rather than a gallery, or a shopping mall rather than somewhere else entirely."
    },
    {
      "type": "p",
      "text": "Otherwise, the site is not part of the work. It is simply an address."
    },
    {
      "type": "p",
      "text": "And a longer list of addresses does not necessarily make for a richer exhibition."
    },
    {
      "type": "p",
      "text": "Nor does spending an entire day crossing a city from one venue to another necessarily amount to a more rewarding artistic experience."
    },
    {
      "type": "p",
      "text": "It does, however, do wonders for one's daily step count. In terms of public health, the biennale may well be making a valuable contribution to society."
    },
    {
      "type": "h2",
      "text": "New Art, Old Exhibition Formats"
    },
    {
      "type": "p",
      "text": "The biennale asks artists to offer new perspectives, to experiment and to challenge established conventions."
    },
    {
      "type": "p",
      "text": "How well does the biennale itself live up to these expectations?"
    },
    {
      "type": "p",
      "text": "New themes, new artists, new venues. And a reassuringly familiar exhibition format."
    },
    {
      "type": "p",
      "text": "Every two years, the biennale is reborn, yet somehow manages to retain the habits of its previous life. A curious case of institutional reincarnation."
    },
    {
      "type": "p",
      "text": "Why do cities with such different histories, cultures and urban landscapes continue to reproduce such remarkably similar exhibition models?"
    },
    {
      "type": "p",
      "text": "Must a city emulate an internationally acclaimed biennale to be considered successful in its own right? Or is a tried-and-tested model simply easier to sell to governments, municipal authorities and funding bodies?"
    },
    {
      "type": "p",
      "text": "The number of participating countries, the number of artists, the number of venues, the number of visitors. All conveniently quantifiable achievements, and particularly well suited to a final report."
    },
    {
      "type": "p",
      "text": "How long a visitor spent in front of a work, what they discovered, or what it made them think about is, unfortunately, rather more difficult to put into a spreadsheet."
    },
    {
      "type": "h2",
      "text": "And the Next Biennale?"
    },
    {
      "type": "p",
      "text": "This is not an argument for abolishing biennales. Nor is it an argument against exhibitions spread across multiple venues."
    },
    {
      "type": "p",
      "text": "But if the biennale is committed to presenting new art every two years, might it occasionally reconsider the way it presents that art?"
    },
    {
      "type": "p",
      "text": "At the next biennale, I would like to see some experimentation not only on the part of the artists, but also on the part of the biennale itself."
    },
    {
      "type": "p",
      "text": "The exhibition map can wait."
    }
  ]
}

export const angelsAndMaraDocument = {
  "id": "bangkok-art-biennale-angels-and-mara",
  "path": "/journal/bangkok-art-biennale-angels-and-mara",
  "label": "Journal",
  "title": "Bangkok Art Biennale – Angels & Mara",
  "subtitle": "Encountering Māra in the City of Angels",
  "description": "Launched in 2018, the Bangkok Art Biennale (BAB) is now in its fifth edition.",
  "teaser": "Launched in 2018, the Bangkok Art Biennale (BAB) is now in its fifth edition.",
  "schemaType": "Article",
  "about": [
    "Bangkok Art Biennale",
    "Angels & Mara",
    "AES+F",
    "Piero Golia",
    "Sylvie Selig",
    "Bill Viola"
  ],
  "socialImage": "/images/journal/bangkok/BK%20BAB%20AESF.png",
  "figure": {
    "src": "/images/journal/bangkok/BK%20BAB%20AESF.png",
    "alt": "Masked, costumed figures, including animal hybrids, stand in a dense green jungle",
    "caption": "AES+F, Digital Safari: Fables of the Jungle, 2025, One Bangkok, photo: Yuranja."
  },
  "journalImage": {
    "src": "/images/journal/bangkok/BK%20landing1.png",
    "alt": "Looking down through the Bangkok Art and Culture Centre atrium, with Angels & Mara banners beside the escalators",
    "width": 3448,
    "height": 2450
  },
  "exhibition": {
    "category": "Review",
    "venue": "Bangkok Art and Culture Centre",
    "city": "Bangkok"
  },
  "nextLink": {
    "to": "/journal/bangkok-and-its-jewels",
    "label": "Next — Bangkok and Its Jewels"
  },
  "blocks": [
    {
      "type": "p",
      "text": "Launched in 2018, the Bangkok Art Biennale (BAB) is now in its fifth edition. Compared with Venice or Gwangju, it is still a relatively young event, and its profile in the international art world seems to reflect that."
    },
    {
      "type": "p",
      "text": "In any case, I came to Bangkok to see angels and Māra."
    },
    {
      "type": "h2",
      "text": "Before the Art"
    },
    {
      "type": "p",
      "text": "There is a familiar ritual upon arriving in a city hosting a biennale. One opens the exhibition map, whether on paper or on a screen."
    },
    {
      "type": "p",
      "text": "At an ordinary exhibition, I would first look at the artists and their works. At a biennale, priorities are somewhat different. Where is the main exhibition venue? What is the best way to get there? How many venues can reasonably be covered in a day?"
    },
    {
      "type": "p",
      "text": "This year's Bangkok Art Biennale brings together 72 artists and collectives of 29 nationalities, presenting more than 200 works across 11 venues. These range from contemporary art spaces, museums and university art centres to Buddhist temples and enormous shopping malls."
    },
    {
      "type": "p",
      "text": "Some venues house just two works; another accommodates more than half the participating artists. The fact that every dot on the exhibition map is the same size seems a little misleading."
    },
    {
      "type": "p",
      "text": "The most challenging venues were the two large shopping malls, Central World and Siam Paragon. Amid the merchandise, shoppers and tourists, finding the artworks was difficult enough, let alone looking at them. In some cases, it was hard to tell whether a sculpture belonged to the biennale or was simply part of the mall's décor."
    },
    {
      "type": "p",
      "text": "Of course, if the intention was to dissolve the boundaries between art and merchandise, the artists and curators can congratulate themselves."
    },
    {
      "type": "h2",
      "text": "Māra in the City of Angels"
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Artistic director Apinan Poshyananda has chosen "
        },
        {
          "em": "Angels & Mara"
        },
        {
          "text": " as the title of this year's biennale."
        }
      ]
    },
    {
      "type": "p",
      "text": "Bangkok's Thai name, Krung Thep Maha Nakhon, means ‘the Great City of Angels’. In Buddhism, Māra personifies the forces of desire, temptation and fear that stand in the way of enlightenment."
    },
    {
      "type": "p",
      "text": "Rather than presenting angels and Māra as a straightforward opposition between good and evil, the biennale sets out to explore the conflicting impulses that coexist within us, and the ambiguous territory in between."
    },
    {
      "type": "p",
      "text": "An intriguing proposition. In Bangkok, where Buddhist temples and vast shopping malls coexist, it hardly needs much explanation. Enlightenment and the temptations of consumerism are never terribly far apart."
    },
    {
      "type": "p",
      "text": "Putting aside, for the moment, the question of why the exhibition needs to be spread across so much of the city, let us see what the artists have made of angels and Māra."
    },
    {
      "type": "h2",
      "text": "A Masquerade in the Digital Jungle"
    },
    {
      "type": "h3",
      "text": "AES+F – Digital Safari: Fables of the Jungle (2025)"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "One Bangkok"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Presented at One Bangkok, an enormous mixed-use urban development, the video installation "
        },
        {
          "em": "Digital Safari: Fables of the Jungle"
        },
        {
          "text": " by the Russian artist collective AES+F offers one of the biennale's most compelling contemporary interpretations of its theme."
        }
      ]
    },
    {
      "type": "p",
      "text": "Against the backdrop of a digitally constructed jungle, six human-animal hybrids appear: a wolf, a tiger, a bird of prey, a black jaguar, a Pallas's cat and a hyena. Elaborately costumed and masked, these creatures, neither quite human nor quite animal, perform a curious ritual."
    },
    {
      "type": "p",
      "text": "It is beautiful, yet distinctly unsettling. Elegance and cruelty, innocence and predatory instinct inhabit the same image."
    },
    {
      "type": "p",
      "text": "Nature provides the setting, although nature itself is a digitally manufactured illusion."
    },
    {
      "type": "p",
      "text": "Here, the digital spectacle becomes a relentless producer of desire and fantasy. Perhaps a contemporary Māra need not appear particularly frightening. It might, instead, come to us in the form of an irresistibly seductive, beautifully crafted image."
    },
    {
      "type": "p",
      "text": "What makes the work particularly interesting is its relationship to the exhibition venue."
    },
    {
      "type": "p",
      "text": "One Bangkok is a monumental landscape of consumption and aspiration, a product of contemporary capitalism. Encountering a work about desire and illusion in the digital age within such a setting lends it an additional resonance."
    },
    {
      "type": "p",
      "text": "At least here, I did not find myself wondering why the work had been placed where it was."
    },
    {
      "type": "h2",
      "text": "A Drop of Water and a Dog"
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20BAB%20The%20Dog%20and%20the%20Drop.png",
      "alt": "A life-sized mechanical dog sits in a pool of light in the corner of a dark room",
      "caption": "Piero Golia, The Dog and the Drop, Bangkok Art and Culture Centre, Bangkok, photo: Yuranja."
    },
    {
      "type": "h3",
      "text": "Piero Golia – The Dog and the Drop"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "Bangkok Art and Culture Centre (BACC)"
        }
      ]
    },
    {
      "type": "p",
      "text": "The Bangkok Art and Culture Centre is, in effect, the main venue of this year's biennale. Of the 72 participating artists and collectives, 38 are represented here, among them Nobuyoshi Araki, Piero Golia, Sylvie Selig and Bill Viola."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Piero Golia's installation "
        },
        {
          "em": "The Dog and the Drop"
        },
        {
          "text": " could hardly be further removed from the elaborate digital spectacle of AES+F."
        }
      ]
    },
    {
      "type": "p",
      "text": "At regular intervals, a drop of water falls from the ceiling. A life-sized mechanical dog follows its descent, lowering its head before looking up again."
    },
    {
      "type": "p",
      "text": "A drop falls. The dog moves its head. Another drop falls."
    },
    {
      "type": "p",
      "text": "That's it."
    },
    {
      "type": "p",
      "text": "The dog appears to be waiting for something, although the waiting never comes to an end. The water keeps falling. The dog keeps repeating the same gesture."
    },
    {
      "type": "p",
      "text": "Out of this remarkably simple movement emerge questions of desire and attachment, anticipation and repetition."
    },
    {
      "type": "p",
      "text": "As it turns out, a mechanical dog needs remarkably little in the way of equipment to make a point about the human condition."
    },
    {
      "type": "h2",
      "text": "Fairy Tales Are Not Quite So Innocent"
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20BAB%20Sylvie%20Selig.png",
      "alt": "An embroidered figure with a gun to their head, a bird in the hair, and a crow, rat, and pig below",
      "caption": "Sylvie Selig, Little Red Riding Hood, Bangkok Art and Culture Centre, Bangkok, photo: Yuranja."
    },
    {
      "type": "h3",
      "text": "Sylvie Selig – Little Red Riding Hood"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "Bangkok Art and Culture Centre (BACC)"
        }
      ]
    },
    {
      "type": "p",
      "text": "Fairy tales, memories, fantasies and anxieties mingle in the world of Sylvie Selig. Moving between painting, drawing, embroidery, textiles and installation, her work is at once poetic and grotesque."
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "Little Red Riding Hood"
        },
        {
          "text": " takes us back to a familiar childhood story."
        }
      ]
    },
    {
      "type": "p",
      "text": "A little girl and a wolf. Innocence and danger. Temptation and fear."
    },
    {
      "type": "p",
      "text": "Come to think of it, the fairy tales we grew up with were not particularly child-friendly. Stories of human desire, violence and terror, accompanied by rather lovely illustrations."
    },
    {
      "type": "p",
      "text": "In Selig's work, too, something unsettling lurks beneath the expressive lines and colours, and the tactile warmth of fabric and embroidery."
    },
    {
      "type": "p",
      "text": "Following her textile works across several floors of the exhibition, I had the sensation of leafing through an illustrated book or watching a film unfold in fragments."
    },
    {
      "type": "p",
      "text": "There is no single, discernible narrative. What happens between one scene and the next is left to the viewer's imagination."
    },
    {
      "type": "p",
      "text": "There is no need to introduce angels or Māra into Selig's world. Both seem to have been there all along."
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20BAB%20BillV.png",
      "alt": "Two figures stand under a sheet of falling water against a black ground",
      "width": 966,
      "height": 1760,
      "caption": "Bill Viola, Incarnation, 2008, Bangkok Art and Culture Centre (BACC), Photo: Yuranja."
    },
    {
      "type": "h2",
      "text": "Through a Veil of Water"
    },
    {
      "type": "h3",
      "text": "Bill Viola – Incarnation (2008)"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "Bangkok Art and Culture Centre (BACC)"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Bill Viola's "
        },
        {
          "em": "Incarnation"
        },
        {
          "text": ", produced in 2008, belongs to his "
        },
        {
          "em": "Transfigurations"
        },
        {
          "text": " series."
        }
      ]
    },
    {
      "type": "p",
      "text": "A figure slowly approaches through a dark, indistinct, monochromatic space. As it passes through an almost invisible boundary – in fact, a thin curtain of water – the blurred figure emerges in vivid colour, suddenly possessing the physical presence of a living body."
    },
    {
      "type": "p",
      "text": "In Viola's extraordinarily slow-moving imagery, water becomes both a boundary between two worlds and the means of passing from one to the other."
    },
    {
      "type": "p",
      "text": "Birth and death, matter and spirit, the visible and the invisible: familiar preoccupations throughout Viola's work."
    },
    {
      "type": "p",
      "text": "Within the context of this biennale, the passage from darkness into light might also be read as a journey between spiritual affliction and enlightenment."
    },
    {
      "type": "p",
      "text": "There is, however, little reason to assign darkness to Māra and light to the angels. The work allows for considerably more than that."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Made eighteen years ago, "
        },
        {
          "em": "Incarnation"
        },
        {
          "text": " was not commissioned for this biennale. Yet it sits remarkably naturally within its curatorial framework."
        }
      ]
    },
    {
      "type": "p",
      "text": "Good curating does not necessarily begin with commissioning new work. Finding a new context for an existing work is no less a part of the curator's practice."
    },
    {
      "type": "h2",
      "text": "Neither Angel nor Māra, Just a Visitor"
    },
    {
      "type": "p",
      "text": "I did not, of course, manage to visit all eleven venues or see every work. There were occasions when I reached a venue but failed to locate the artwork, and others when a work blended so seamlessly into its surroundings that I apparently walked straight past it."
    },
    {
      "type": "p",
      "text": "On those works, I shall reserve judgement. I have yet to acquire the ability to review art I haven't seen."
    },
    {
      "type": "p",
      "text": "Nevertheless, of the three biennales I visited this year – Gwangju, Busan and Bangkok – Bangkok was the most impressive in terms of artistic quality, the range of interpretations offered by the artists and the curatorial selection of works."
    },
    {
      "type": "p",
      "text": "What interested me particularly was the way a theme rooted in Buddhist thought extended beyond religious discourse into questions of digital technology, consumer culture, human desire and anxiety."
    },
    {
      "type": "p",
      "text": "Bangkok hardly needs to imitate the art of other cities to establish its presence in the international art world. It already has a rich cultural context of its own, and the artistic and curatorial capacity to engage with it in contemporary terms."
    },
    {
      "type": "p",
      "text": "As for the exhibition format, however, Bangkok's biennale was not different from those elsewhere."
    },
    {
      "type": "p",
      "text": "The artworks moved freely across the boundaries between angels and Māra, humans and animals, reality and fiction, life and death. The biennale itself seemed rather less inclined to venture beyond the boundaries of its familiar exhibition format."
    },
    {
      "type": "p",
      "text": "I encountered some excellent works. There were several I would happily see again."
    },
    {
      "type": "p",
      "text": "Next time, though, I would prefer to spend a little more time in front of the artworks and a little less time trying to find them."
    },
    {
      "type": "p",
      "text": "The path to enlightenment may well be long and arduous. The path to an artwork need not be."
    },
    {
      "type": "externalLink",
      "href": "https://www.bkkartbiennale.com/",
      "label": "Bangkok Art Biennale – Angels & Mara"
    }
  ]
}

export const bangkokJewelsDocument = {
  "id": "bangkok-and-its-jewels",
  "path": "/journal/bangkok-and-its-jewels",
  "label": "Journal",
  "title": "Bangkok and Its Jewels",
  "subtitle": "Contemporary Art Beyond the Biennale",
  "description": "The biennale was what brought me to Bangkok, but some of the most interesting art I encountered in the city was not at the biennale.",
  "teaser": "The biennale was what brought me to Bangkok, but some of the most interesting art I encountered in the city was not at the biennale.",
  "schemaType": "Article",
  "about": [
    "Bangkok Kunsthalle",
    "The Jim Thompson Art Center",
    "Dib Bangkok"
  ],
  "socialImage": "/images/journal/bangkok/BK%20dip%20out.png",
  "figure": {
    "src": "/images/journal/bangkok/BK%20dip%20out.png",
    "alt": "A long planted façade with a wide abstract painting, solar panels, and sculptures in the plaza",
    "caption": "Dib Bangkok, Bangkok, photo: Yuranja."
  },
  "nextLink": {
    "to": "/journal/jinjoon-lee-the-sacred-mountain",
    "label": "Next — Jinjoon Lee, The Sacred Mountain – Gallery VER"
  },
  "blocks": [
    {
      "type": "p",
      "text": "The biennale was what brought me to Bangkok, but some of the most interesting art I encountered in the city was not at the biennale."
    },
    {
      "type": "p",
      "text": "Putting the exhibition map aside for a while, I set out to explore some of Bangkok's other art spaces. A former printing house near Chinatown, an art centre named after an American famous for Thai silk, and a private museum tucked away in a neighbourhood where even a taxi driver might need to check the directions."
    },
    {
      "type": "p",
      "text": "Three very different approaches to presenting art. And that, precisely, was what made them interesting."
    },
    {
      "type": "h2",
      "text": "Bangkok Kunsthalle"
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20KH%20Colour.png",
      "alt": "An unfinished concrete interior looking through black-framed glass onto an open industrial hall",
      "caption": "Bangkok Kunsthalle, Bangkok, photo: Yuranja."
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "An Unfinished Space, an Exhibition That Need Not Be Finished"
        }
      ]
    },
    {
      "type": "p",
      "text": "In German, the term Kunsthalle generally refers to an art institution that presents temporary exhibitions rather than maintaining a permanent collection. Today, many European Kunsthallen differ little from museums in terms of their architecture and exhibition spaces."
    },
    {
      "type": "p",
      "text": "Bangkok Kunsthalle, however, brings to mind the original proposition behind the term: to provide a place where artistic experimentation can take place."
    },
    {
      "type": "p",
      "text": "Occupying a former printing house near Chinatown, Bangkok Kunsthalle makes a rather unconventional first impression. Walls still bearing the traces of a fire, exposed concrete structures and interiors that have retained much of their rough character."
    },
    {
      "type": "p",
      "text": "The building looks as though construction work has yet to be completed. The exhibition programme, however, suggests a considerably more accomplished institution."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "At the time of my visit, the programme included "
        },
        {
          "em": "The Limits of Control"
        },
        {
          "text": " by the Thai artist Latthapon Duke Korkiatarkul, Bruce Nauman's "
        },
        {
          "em": "Mapping the Studio I (Fat Chance John Cage)"
        },
        {
          "text": " and "
        },
        {
          "em": "A Bit Fountain and a Bit Not"
        },
        {
          "text": " by the Swiss artist Not Vital."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "In "
        },
        {
          "em": "The Limits of Control"
        },
        {
          "text": ", the exhibition space serves as both the artist's studio and a laboratory. Works continue to be produced throughout the exhibition period, and their arrangement and composition remain subject to change. There is no guarantee that the exhibition one sees on the opening day will be the same as the one encountered towards the end."
        }
      ]
    },
    {
      "type": "p",
      "text": "An exhibition normally opens after a considerable number of decisions have been made by the artist and the curator. Here, the decision-making continues after the opening."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Bruce Nauman's "
        },
        {
          "em": "Mapping the Studio I (Fat Chance John Cage)"
        },
        {
          "text": " records the artist's studio at night, in his absence. Barely perceptible movements and sounds emerge from the darkness. Rather than looking at an artwork in the conventional sense, one finds oneself spending time in an artist's studio without the artist."
        }
      ]
    },
    {
      "type": "p",
      "text": "Not Vital, meanwhile, transforms a staircase handrail into a sculpture through which water flows. Where the architecture ends and the artwork begins is not entirely clear."
    },
    {
      "type": "p",
      "text": "In different ways, all three works engage with space and time, with the artist's capacity for control and with what escapes it."
    },
    {
      "type": "p",
      "text": "The rough interiors of Bangkok Kunsthalle seem particularly well suited to these works. The traces of the building's past have not been erased to accommodate the art, nor has the art been used merely to accentuate the character of the building."
    },
    {
      "type": "p",
      "text": "Of course, exhibiting contemporary art in an old building does not automatically make an exhibition experimental. Putting art in a disused factory is hardly a radical proposition these days."
    },
    {
      "type": "p",
      "text": "What matters is what one does with the space."
    },
    {
      "type": "p",
      "text": "Bangkok Kunsthalle offers a rather convincing answer."
    },
    {
      "type": "h2",
      "text": "The Jim Thompson Art Center"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "A Legacy of Silk and a Rather Less Smooth Reality"
        }
      ]
    },
    {
      "type": "p",
      "text": "Look up Bangkok or consult one of the city's tourist maps, and the name Jim Thompson is almost certain to appear. An American businessman and collector who helped develop the Thai silk industry, Thompson left behind a former residence that is now one of Bangkok's well-known tourist attractions."
    },
    {
      "type": "p",
      "text": "Follow the name a little further, however, and one encounters an institution of a rather different kind."
    },
    {
      "type": "p",
      "text": "The Jim Thompson Art Center."
    },
    {
      "type": "p",
      "text": "Established in 2003 by the James H. W. Thompson Foundation, this non-profit art institution is dedicated to the research and presentation of contemporary art from Thailand and the wider Asian region. Its programme ranges from exhibitions of emerging local artists to international collaborative projects."
    },
    {
      "type": "p",
      "text": "Anyone arriving in anticipation of Jim Thompson's silk might be in for a slight surprise."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "The realities addressed in the current exhibition, "
        },
        {
          "em": "And Still, Another After"
        },
        {
          "text": ", do not lend themselves quite so readily to elegant presentation."
        }
      ]
    },
    {
      "type": "p",
      "text": "Curated by Rinrada Na Chiangmai, the exhibition brings together a generation of young Thai artists born between the mid-1990s and the early 2000s."
    },
    {
      "type": "p",
      "text": "The Asian financial crisis of 1997, the economic insecurity that followed, migration, border conflicts and environmental change. These are not necessarily events the artists remember first-hand. Their consequences, however, remain very much a part of everyday life."
    },
    {
      "type": "p",
      "text": "The past may be over, but the bills are still coming in."
    },
    {
      "type": "p",
      "text": "Alongside video, photography and sound works, the exhibition features such ordinary objects as leaflets advertising loans."
    },
    {
      "type": "p",
      "text": "The leaflets speak of individual financial circumstances, while clouds in a video work lead into the history of weather modification and the geopolitical interests surrounding it. Questions of borders and migration are approached through the lives of individuals and families rather than through grand political narratives."
    },
    {
      "type": "p",
      "text": "It does not necessarily take a monumental artwork to address a major historical event. Sometimes, a piece of paper picked up in the street can tell us rather more about the economic realities of an era."
    },
    {
      "type": "p",
      "text": "What interested me about the exhibition was the way these young artists engaged with social conditions that had begun to take shape before they were even born."
    },
    {
      "type": "p",
      "text": "Globalisation has been part of the vocabulary of contemporary art for quite some time. For a generation living with its consequences, however, it is rather more than an art-world buzzword."
    },
    {
      "type": "p",
      "text": "What The Jim Thompson Art Center offers these young Thai artists is not so much an opportunity to acquire the language of the international art world as a space in which to begin with the realities of their own lives."
    },
    {
      "type": "p",
      "text": "And it is precisely from those realities that stories emerge which resonate well beyond Thailand."
    },
    {
      "type": "h2",
      "text": "Dib Bangkok"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "A Museum at the End of a Side Street"
        }
      ]
    },
    {
      "type": "p",
      "text": "Large museums tend to announce themselves well before one reaches the entrance. Imposing architecture, generous approaches, public squares. Long before encountering any art, one is made thoroughly aware of the presence of a museum."
    },
    {
      "type": "p",
      "text": "Dib Bangkok is somewhat different."
    },
    {
      "type": "p",
      "text": "As the taxi makes its way through a series of winding side streets, one begins to wonder whether there really is a museum here. Without knowing where the entrance is, one could quite easily pass it by."
    },
    {
      "type": "p",
      "text": "That impression changes rather abruptly upon entering."
    },
    {
      "type": "p",
      "text": "Opened in December 2025, Dib Bangkok is a private museum of contemporary art built around a collection assembled by the Osathanugrah family over several decades."
    },
    {
      "type": "p",
      "text": "The scale of the museum and the ambition of its exhibition programme are remarkable for a private institution."
    },
    {
      "type": "p",
      "text": "An extensive collection and substantial financial resources are, of course, useful assets in establishing a museum. But acquiring good art and making good exhibitions are two quite different accomplishments."
    },
    {
      "type": "p",
      "text": "It was the latter that particularly impressed me at Dib Bangkok."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "At the time of my visit, the museum was presenting "
        },
        {
          "em": "Giving Life"
        },
        {
          "text": ", an exhibition running until May 2027."
        }
      ]
    },
    {
      "type": "p",
      "text": "The exhibition brings together artists of different generations and cultural backgrounds, among them the Thai artist Rirkrit Tiravanija, Alexander Calder, Paul Chan, Ryan Gander and Bassim Al Shaker."
    },
    {
      "type": "p",
      "text": "Drawing up a list of internationally recognised artists is one thing. Establishing meaningful relationships between their works in an exhibition is quite another."
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "Giving Life"
        },
        {
          "text": " is more than a presentation of works by prominent artists from a private collection. The individual character of each work is allowed to emerge, while relationships develop between otherwise quite different artistic practices."
        }
      ]
    },
    {
      "type": "p",
      "text": "The quality of the works was impressive, but what held my attention was the curatorial judgement behind their selection and placement."
    },
    {
      "type": "p",
      "text": "The architecture does not overwhelm the art, nor is the art simply there to fill the architecture."
    },
    {
      "type": "p",
      "text": "A balance surprisingly difficult to achieve in large museums."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "Outside the museum building stands James Turrell's permanent installation "
        },
        {
          "em": "Straight Up"
        },
        {
          "text": "."
        }
      ]
    },
    {
      "type": "p",
      "text": "Working with architecture and light, Turrell has created a structure comprising a camera obscura on the lower level and a Skyspace above. Visitors enter the work itself to experience light and the sky."
    },
    {
      "type": "p",
      "text": "There is, of course, no shortage of sky outside the museum. Yet Turrell's work makes one wonder how attentively one has been looking at something supposedly seen every day."
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20dip%20turell.jpeg",
      "alt": "A long stair rises to a door in a cylindrical structure against a cloudy sky",
      "caption": "James Turrell, Straight Up, Dib Bangkok, Bangkok, photo: Yuranja."
    },
    {
      "type": "p",
      "text": "Admission to Dib Bangkok cost me 500 baht, rather more than one might expect to pay at other art spaces in Bangkok."
    },
    {
      "type": "p",
      "text": "On leaving the museum, I did not find myself questioning the expense."
    },
    {
      "type": "p",
      "text": "The quality of the art, the curating, the architecture and the use of exhibition space. This was an exhibition of the calibre one would expect from a major international museum of contemporary art."
    },
    {
      "type": "h2",
      "text": "Bangkok and Contemporary Art"
    },
    {
      "type": "p",
      "text": "Bangkok Kunsthalle, The Jim Thompson Art Center, Dib Bangkok."
    },
    {
      "type": "p",
      "text": "Three institutions of different scales, with different ways of operating. One focuses on artistic experimentation and the process of making art. Another explores the histories and social realities of its region. The third draws on an extensive collection to produce exhibitions of considerable curatorial quality."
    },
    {
      "type": "p",
      "text": "What is particularly interesting is that none of them seems especially concerned with resembling the others."
    },
    {
      "type": "p",
      "text": "Each has developed its own way of presenting art, informed by its spaces, resources and institutional purpose. It is this diversity that makes Bangkok's contemporary art scene all the richer."
    },
    {
      "type": "p",
      "text": "For some time, discussions of contemporary art in Asia have tended to direct our attention towards China, Japan and South Korea. Perhaps it is time to look a little further south."
    },
    {
      "type": "p",
      "text": "Even describing Bangkok as an emerging art city may say more about our own perspective than it does about Bangkok."
    },
    {
      "type": "p",
      "text": "Its artists, curators and art institutions have, after all, been getting on with their work long before we thought to pay attention."
    },
    {
      "type": "p",
      "text": "I came to Bangkok for the biennale."
    },
    {
      "type": "p",
      "text": "I see no particular reason to wait for the next one before coming back."
    },
    {
      "type": "externalLink",
      "href": "https://khaoyaiart.org/",
      "label": "Bangkok Kunsthalle"
    },
    {
      "type": "externalLink",
      "href": "https://dibbangkok.org/",
      "label": "Dib Bangkok"
    },
    {
      "type": "externalLink",
      "href": "https://www.jimthompsonartcenter.org/",
      "label": "The Jim Thompson Art Center"
    }
  ]
}

export const sacredMountainDocument = {
  "id": "jinjoon-lee-the-sacred-mountain",
  "path": "/journal/jinjoon-lee-the-sacred-mountain",
  "label": "Journal",
  "title": "Jinjoon Lee, The Sacred Mountain – Gallery VER",
  "subtitle": "Can a Machine Pray?",
  "description": "Turning former industrial and commercial buildings into art spaces is hardly a new phenomenon.",
  "teaser": "Turning former industrial and commercial buildings into art spaces is hardly a new phenomenon.",
  "schemaType": "Article",
  "about": [
    "Jinjoon Lee",
    "The Sacred Mountain",
    "Gallery VER"
  ],
  "socialImage": "/images/journal/bangkok/BK%20VER%20Lee3.png",
  "figure": {
    "src": "/images/journal/bangkok/BK%20VER%20Lee3.png",
    "alt": "A black-and-white film still of three hooded figures on a dark ledge beside a waterfall",
    "caption": "Jinjoon Lee, The Sacred Mountain, 2026, Gallery VER, Bangkok, photo: Yuranja."
  },
  "exhibition": {
    "category": "Review",
    "venue": "Gallery VER",
    "city": "Bangkok"
  },
  "blocks": [
    {
      "type": "h2",
      "text": "N22 – Where Art Meets Everyday Life"
    },
    {
      "type": "p",
      "text": "Turning former industrial and commercial buildings into art spaces is hardly a new phenomenon. Berlin and London have been doing it for decades. Bangkok is no exception."
    },
    {
      "type": "p",
      "text": "The taxi turns into a side street where there is little to suggest the presence of contemporary art. Here, at N22 Art Complex, half a dozen or so art spaces occupy a cluster of buildings, with businesses selling building materials in between."
    },
    {
      "type": "p",
      "text": "Art and building supplies make surprisingly comfortable neighbours. Nobody seems to have felt the need to give the entire neighbourhood a cultural makeover."
    },
    {
      "type": "p",
      "text": "Among these spaces is Gallery VER."
    },
    {
      "type": "p",
      "text": "Established in 2006 on the initiative of Rirkrit Tiravanija, one of Thailand's leading contemporary artists, and his collaborators, Gallery VER began as a space for emerging artists and experimental practices that did not readily fit into the conventional commercial gallery system."
    },
    {
      "type": "p",
      "text": "Originally a place for publishing, artistic production, exhibitions and exchange between artists, it now operates as a commercial gallery while continuing to support artistic experimentation."
    },
    {
      "type": "p",
      "text": "By this point in my stay in Bangkok, certain names were beginning to recur. Rirkrit Tiravanija and the curator Gridthiya Gaweewong, for instance, connect Gallery VER, The Jim Thompson Art Center and Dib Bangkok in various ways."
    },
    {
      "type": "p",
      "text": "Following the people rather than the institutions offers another way of getting to know Bangkok's contemporary art scene."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "At Gallery VER, I encountered "
        },
        {
          "em": "The Sacred Mountain"
        },
        {
          "text": ", a solo exhibition by the Korean artist Jinjoon Lee."
        }
      ]
    },
    {
      "type": "h2",
      "text": "The Sacred Mountain"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "A Mountain of Mechanical Pilgrims"
        }
      ]
    },
    {
      "type": "p",
      "text": "The exhibition begins with sound and moving images. Before one has had much opportunity to look around, both have already claimed one's attention."
    },
    {
      "type": "p",
      "text": "There are moving figures, charred pieces of wood, monitors and small framed drawings. Against the deep green and red walls, ink and gold leaf occupy the same exhibition space as AI-generated images and digitally produced sound."
    },
    {
      "type": "p",
      "text": "The list of technologies involved is impressive enough. But it is not necessarily what one thinks about when standing in the gallery."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "I found myself drawn to the black-and-white film "
        },
        {
          "em": "The Sacred Mountain"
        },
        {
          "text": " (2026), which lends the exhibition its title."
        }
      ]
    },
    {
      "type": "p",
      "text": "The AI-assisted film runs for thirty-four minutes. A short film in a cinema, a rather long one in an exhibition. Yet once one begins watching, leaving is surprisingly difficult."
    },
    {
      "type": "p",
      "text": "A mountain rises within a landscape reminiscent of traditional East Asian imagery. Its silhouette recalls Japan's Mount Fuji. Indeed, the pilgrimage depicted in the film follows a sixteenth-century Japanese Fuji Pilgrimage Mandala."
    },
    {
      "type": "p",
      "text": "Around it, figures appear. Some look recognisably human, others less so, although none of the pilgrims are human. They bow, dance and make their way up the mountain. Their movements have something of the precision of a machine and something of the repetition of a religious ritual."
    },
    {
      "type": "p",
      "text": "One watches these strange pilgrims perform their seemingly purposeful actions."
    },
    {
      "type": "p",
      "text": "What exactly are they bowing to? And where do they intend to go?"
    },
    {
      "type": "p",
      "text": "Then something unexpected happens. Stage lighting and rows of spectators come into view."
    },
    {
      "type": "p",
      "text": "Until that moment, I had been watching the mountain and its pilgrims. Now I was watching people watching them."
    },
    {
      "type": "p",
      "text": "Sitting in the gallery, facing the screen, I found myself occupying much the same position as the audience within the film."
    },
    {
      "type": "p",
      "text": "It is a particularly effective shift in perspective. The act of looking, which until then had seemed entirely natural, suddenly becomes part of the work itself."
    },
    {
      "type": "p",
      "text": "Machines have become remarkably proficient at reproducing human movements. Bowing and dancing should present no particular difficulty."
    },
    {
      "type": "p",
      "text": "But is bowing the same as praying?"
    },
    {
      "type": "h2",
      "text": "Soom: Breath Drawing Series"
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "One Breath, No Undo Button"
        }
      ]
    },
    {
      "type": "p",
      "text": "Thirty small framed drawings are arranged in a horizontal sequence along the gallery walls. Against the red wall, the white sheets of paper stand out with particular clarity."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "After the moving images of "
        },
        {
          "em": "The Sacred Mountain"
        },
        {
          "text": ", these modest works on paper offer an altogether different encounter. One can move along the wall, looking at them individually or taking in the sequence as a whole."
        }
      ]
    },
    {
      "type": "p",
      "text": "Sumi ink and gold leaf. Thirty variations produced through the same simple action."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "For "
        },
        {
          "em": "Soom: Breath Drawing Series"
        },
        {
          "text": ", Lee began a daily practice in April 2023, blowing ink across paper with a single breath and applying gold leaf once the paper had dried. The thirty drawings exhibited here are from the first month of this ongoing series."
        }
      ]
    },
    {
      "type": "p",
      "text": "Once a day. One breath."
    },
    {
      "type": "p",
      "text": "The action is repeated, but the image is never quite the same. The force of the breath, the consistency of the ink, the artist's physical condition on that particular day and, not least, chance all contribute to the result."
    },
    {
      "type": "p",
      "text": "Looking at the drawings in succession, one becomes aware of the small differences between them. What initially appears to be a series of abstract compositions gradually takes on the character of a diary."
    },
    {
      "type": "p",
      "text": "A diary written without words."
    },
    {
      "type": "p",
      "text": "In digital image-making, an unsatisfactory result can generally be deleted or modified. There is usually an undo button."
    },
    {
      "type": "p",
      "text": "An exhaled breath offers no such convenience."
    },
    {
      "type": "p",
      "text": "The thirty drawings record thirty days in the artist's life. Not through descriptions of what happened on those days, but through a physical action performed on each of them."
    },
    {
      "type": "p",
      "text": "For an artist working with some of the most sophisticated technologies available, the choice of medium is remarkably elementary."
    },
    {
      "type": "p",
      "text": "There is no software between the artist's breath and the paper."
    },
    {
      "type": "h2",
      "text": "On Some Faraway Shore"
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20VER%20Lee2.png",
      "alt": "Two brightly colored, fragmented landscape paintings hung side by side",
      "caption": "Jinjoon Lee, On Some Faraway Shore No. 10 and No. 20, 2026, Gallery VER, Bangkok, photo: Yuranja."
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "Another Way of Remembering a Place"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "In "
        },
        {
          "em": "On Some Faraway Shore No. 10"
        },
        {
          "text": " and "
        },
        {
          "em": "No. 20"
        },
        {
          "text": " (2026), the encounter with an image takes a rather different course."
        }
      ]
    },
    {
      "type": "p",
      "text": "The two large canvases are strikingly colourful. Fragments of landscapes, areas of turquoise, red and yellow, and abruptly interrupted forms give the paintings the appearance of collages."
    },
    {
      "type": "p",
      "text": "They began, however, somewhere quite inaccessible to the viewer."
    },
    {
      "type": "p",
      "text": "In the artist's childhood memories."
    },
    {
      "type": "p",
      "text": "Lee describes to AI the landscape of his hometown, a place where mountains met the sea and where industrialisation gradually altered the scenery. The generated images are printed, cut into fragments, reassembled, scanned and transferred onto canvas before being painted over."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "The paintings belong to a series entitled "
        },
        {
          "em": "Nine Reincarnations"
        },
        {
          "text": ", in which images pass repeatedly between hand and machine."
        }
      ]
    },
    {
      "type": "p",
      "text": "There is, of course, a slight complication. AI has never seen the landscape as the artist remembers it. Nor can the artist himself be entirely certain that his recollections correspond to what was once there."
    },
    {
      "type": "p",
      "text": "Standing before the finished works, one has no way of distinguishing what belongs to the original landscape, what has changed in the course of remembering it and what has been contributed by the machine."
    },
    {
      "type": "p",
      "text": "Perhaps the artist can no longer distinguish them entirely either."
    },
    {
      "type": "p",
      "text": "Whose landscape, then, are we looking at?"
    },
    {
      "type": "p",
      "text": "One might expect the use of AI to bring greater clarity to an image. Here, rather interestingly, it contributes to its fragmentation."
    },
    {
      "type": "p",
      "text": "The paintings are less convincing as geographical descriptions than they are as images of the peculiar way in which we remember places."
    },
    {
      "type": "p",
      "text": "We have all returned to a familiar place only to discover that it looks rather different from the one we remember."
    },
    {
      "type": "p",
      "text": "Lee has found another way of returning."
    },
    {
      "type": "h2",
      "text": "Mnemosyne Series"
    },
    {
      "type": "figure",
      "src": "/images/journal/bangkok/BK%20VER%20Lee1.png",
      "alt": "A screen of tangled, brightly colored lines",
      "caption": "Jinjoon Lee, Mnemosyne Series, 2026, Gallery VER, Bangkok, photo: Yuranja."
    },
    {
      "type": "p",
      "parts": [
        {
          "em": "The Sound of Charred Wood"
        }
      ]
    },
    {
      "type": "p",
      "text": "Elsewhere in the exhibition, the material changes again."
    },
    {
      "type": "p",
      "text": "There is wood. Burnt, irregular in form and blackened by fire."
    },
    {
      "type": "p",
      "text": "Four pieces of driftwood sit on speaker plinths fitted with monitors. Beneath the dark forms of the wood, colourful patterns move across the small screens."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "In "
        },
        {
          "em": "Mnemosyne Series"
        },
        {
          "text": " (2026), Lee works with driftwood collected in Thailand. The wood is charred and its form digitally scanned. The resulting data is processed through a computational model based on the neural connections of a fruit fly and translated into sound."
        }
      ]
    },
    {
      "type": "p",
      "text": "A piece of driftwood, the nervous system of a fruit fly and a digital sound composition. Not an entirely obvious combination."
    },
    {
      "type": "p",
      "text": "Yet the work is more readily experienced than its technical description might suggest."
    },
    {
      "type": "p",
      "text": "The charred surface of the wood carries visible traces of a physical transformation. Sound introduces another dimension, one that cannot be read from the surface of the object itself."
    },
    {
      "type": "p",
      "text": "Under the name of Mnemosyne, the Greek goddess of memory, organic matter, biological data and digital technology come together."
    },
    {
      "type": "p",
      "text": "The blackened wood brings to mind the burning mountain in the film. What one encounters there as a moving image is present here as a material object bearing the consequences of fire."
    },
    {
      "type": "p",
      "text": "One finds oneself returning, mentally, to images encountered earlier in the exhibition."
    },
    {
      "type": "p",
      "text": "The technical processes behind the work are complex. Fortunately, the viewer is not required to acquire a working knowledge of neuroscience before looking at a piece of wood."
    },
    {
      "type": "p",
      "text": "The material and the sound are already there."
    },
    {
      "type": "h2",
      "text": "Between Technology and the Sacred"
    },
    {
      "type": "p",
      "text": "Moving through the exhibition, one encounters very different ways of making and experiencing images."
    },
    {
      "type": "p",
      "text": "In the film, figures endlessly repeat their ritual gestures. Along the gallery walls, each drawing records an action that cannot be repeated in quite the same way. Elsewhere, remembered landscapes are reconstructed through AI, while pieces of burnt wood retain the physical consequences of an irreversible process."
    },
    {
      "type": "p",
      "text": "The works begin to inform the way one looks at the others."
    },
    {
      "type": "p",
      "text": "What impressed me about Jinjoon Lee's exhibition was not simply his combination of digital technologies and analogue media. There is nothing particularly unusual about such a combination in contemporary art today."
    },
    {
      "type": "p",
      "text": "Nor does the use of AI, in itself, make an artwork interesting."
    },
    {
      "type": "p",
      "text": "What matters is the relationship established between these different media and the experiences they produce."
    },
    {
      "type": "p",
      "text": "The moving image does not render the drawings redundant. The sound does not reduce the objects to mere illustrations of a technological process. Nor does the sophistication of the digital works diminish the significance of something as ordinary as a human breath."
    },
    {
      "type": "p",
      "text": "Each medium has its own place in the exhibition."
    },
    {
      "type": "p",
      "parts": [
        {
          "text": "This is, from a curatorial perspective, one of the strengths of "
        },
        {
          "em": "The Sacred Mountain"
        },
        {
          "text": ". Despite the technological complexity of the individual works, the exhibition never feels like a demonstration of technical capabilities."
        }
      ]
    },
    {
      "type": "p",
      "text": "One is not constantly being asked to marvel at what the technology can do."
    },
    {
      "type": "p",
      "text": "Instead, one is invited to consider what it means."
    },
    {
      "type": "p",
      "text": "We live in an age in which vanished landscapes can be reconstructed, memories turned into images and human gestures reproduced with increasing precision."
    },
    {
      "type": "p",
      "text": "But reconstructing a memory and reliving the time to which it belongs are two quite different things."
    },
    {
      "type": "p",
      "text": "I return to the image of the mountain and its strange pilgrims."
    },
    {
      "type": "p",
      "text": "A machine can now climb a mountain, bow before it and even give form to the landscapes of our childhood."
    },
    {
      "type": "p",
      "text": "What makes that mountain sacred remains, for the time being, a question for us."
    },
    {
      "type": "externalLink",
      "href": "https://galleryver.com/",
      "label": "Gallery VER"
    },
    {
      "type": "externalLink",
      "href": "https://jinjoonlee.com/",
      "label": "Jinjoon Lee Studio"
    }
  ]
}

export const bangkokDocuments = [
  anotherBiennaleDocument,
  angelsAndMaraDocument,
  bangkokJewelsDocument,
  sacredMountainDocument,
]
