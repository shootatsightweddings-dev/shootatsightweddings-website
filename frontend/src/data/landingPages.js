// SEO landing pages, stored locally so they render (and prerender) without the
// database, admin panel or API. Source of truth for the page list, keywords and
// URLs: the "shoot_at_sight.xlsx" keyword plan ("pages to create" sheet).
//
// URLs must stay in sync with landingPageRoutes.json, which the prerender script
// and the Express server read (tests/landing-pages.test.mjs checks this).
//
// Text supports [label](/path) links. Every fact must already be confirmed by
// the studio (FAQ, About, Contact, real portfolio shoots). Items marked
// "CONFIRM" in docs/seo-handoff.md need the client's sign-off before launch.

import routeConfig from './landingPageRoutes.json' with { type: 'json' };

// While false: shareable links only (noindex, no sitemap, no site links).
export const LANDING_PAGES_PUBLIC = routeConfig.public === true;

// Photos and video are served from this site's own server (backend/media).
const MEDIA = '';

// Destination photos from the studio's own shoots abroad (served from backend/media/destinations).
const DEST = `${MEDIA}/destinations`;

const img = {
  raghuHero: `${MEDIA}/4%20RAGHUDIXITH%20AND%20VARIJASHREE_WEBP/NGD_6702.webp`,
  raghu1: `${MEDIA}/4%20RAGHUDIXITH%20AND%20VARIJASHREE_WEBP/NGD_6707.webp`,
  raghu2: `${MEDIA}/4%20RAGHUDIXITH%20AND%20VARIJASHREE_WEBP/NGD_6712.webp`,
  aishHero: `${MEDIA}/aishwarya%20and%20akshay/KRP_8213.webp`,
  aish1: `${MEDIA}/aishwarya%20and%20akshay/KRP_6193.webp`,
  aish2: `${MEDIA}/aishwarya%20and%20akshay/KRP_7208.webp`,
  aish3: `${MEDIA}/aishwarya%20and%20akshay/KRP_7791.webp`,
  aish4: `${MEDIA}/aishwarya%20and%20akshay/KRP_7896.webp`,
  naveen1: `${MEDIA}/NAVEEN%20AND%20KATE/SYD07968.webp`,
  naveen2: `${MEDIA}/NAVEEN%20AND%20KATE/SYD07976.webp`,
  naveenHaldi: `${MEDIA}/NAVEEN%20AND%20KATE/_UNI9937.webp`,
  ragini1: `${MEDIA}/ragini/_I3A6607.webp`,
  ragini2: `${MEDIA}/ragini/_I3A6392.webp`,
  ragini3: `${MEDIA}/ragini/_I3A6939.webp`,
};

const TEASER = {
  src: `${MEDIA}/Naveen%20%26%20Kate%204K%20Teaser.mp4`,
  poster: img.naveenHaldi,
  title: 'Naveen & Kate — wedding film teaser, Sydney',
};

// Facts shared across pages (from FAQ.jsx / Contact.jsx).
// Package details confirmed by the studio on 29 Dec 2026.
const PRICE = '₹1.7 lakh'; // main package: 2 days, team of five
const PRICE_VALUE = '₹1.3 lakh'; // more affordable package: same 2 days, fewer deliverables
const PRICE_DAY = '₹75,000'; // one day, 7-8 hours, 1 photographer and 1 videographer
const PACKAGE_PRICES = `${PRICE_DAY} for a one-day wedding, ${PRICE_VALUE} for our more affordable 2-day package and ${PRICE} for our main 2-day package`;

export const landingPages = [
  // 1 ─────────────────────────────────────────────────────────────────────
  {
    path: '/wedding-photography-bangalore',
    hub: 'locations',
    navLabel: 'Wedding Photographer in Bangalore',
    primaryKeyword: 'wedding photographer in bangalore',
    metaTitle: 'Wedding Photographer in Bangalore (Bengaluru) | Shoot At Sight',
    metaDescription: `Candid wedding photographers in Bangalore, rated 5.0 by 83 couples on WedMeGood. 250+ weddings, one-day packages from ${PRICE_DAY}.`,
    eyebrow: 'Bengaluru wedding studio',
    h1: 'Wedding Photographer in Bangalore (Bengaluru)',
    intro: [
      'Shoot At Sight Weddings is a team of candid wedding photographers in Bangalore (Bengaluru), making wedding photographs and films. We photograph weddings candidly: we follow the people, rituals and quiet in-between moments as they happen, rather than staging the day.',
      'We still make time for the portraits and family photographs you want to keep. Most of our celebrations take place in and around Bangalore, from intimate home ceremonies to multi-day weddings with several events.',
    ],
    hero: { src: img.aishHero, alt: 'Aishwarya and Akshay holding hands on stage at their wedding reception, with cold sparklers either side' },
    galleryTitle: 'Real weddings at Bangalore venues',
    gallery: [
      { src: '/shoots/ramya-lathendra/ssp02813.webp', alt: 'Groom arriving under a ceremonial umbrella with traditional dancers at Tridalam Resort, Bangalore', caption: 'Tridalam Resort' },
      { src: '/shoots/rakshak-anjali/ngd_2591.webp', alt: 'Groom dancing with traditional drummers at Royalton Leisure, Bangalore', caption: 'Royalton Leisure' },
      { src: '/shoots/gangi-sakshi/vij09948.webp', alt: 'Couple laughing with turmeric on their faces at their haldi at Happy Retreats KAI near Bangalore', caption: 'Happy Retreats KAI' },
      { src: '/shoots/ramya-lathendra/ssp03176.webp', alt: 'South Indian bride in gold jewellery smiling during a wedding ritual at Tridalam Resort', caption: 'Tridalam Resort' },
      { src: '/shoots/rakshak-anjali/ngd_3627.webp', alt: 'Couple dancing under string lights at their evening celebration at Royalton Leisure, Bangalore', caption: 'Royalton Leisure' },
      { src: '/shoots/ramya-lathendra/ssp04429.webp', alt: 'Bride and groom laughing together in flower garlands after their wedding at Tridalam Resort', caption: 'Tridalam Resort' },
      { src: img.raghu1, alt: 'A laughing guest in a green kurta and jasmine garland at Raghu Dixit and Varijashree’s wedding', caption: 'Raghu Dixit & Varijashree' },
      { src: img.aish2, alt: 'Haldi ceremony: family members applying turmeric to the groom’s face', caption: 'Aishwarya & Akshay' },
      { src: img.raghu2, alt: 'Black-and-white candid of an elderly woman in a garland at Raghu Dixit and Varijashree’s wedding', caption: 'Raghu Dixit & Varijashree' },
    ],
    sections: [
      {
        heading: 'Shoot At Sight Weddings at a glance',
        paragraphs: ['Shoot At Sight Weddings is a candid wedding photography and film studio based in Arekere, Bengaluru, led by founder Pavithra. It has photographed 250+ weddings in India and abroad and is rated 5.0 by 83 couples on WedMeGood.'],
        bullets: [
          'Style: candid and editorial wedding photography, plus cinematic wedding films',
          'Team: two photographers, two videographers and a director in our main package',
          `Price: ${PACKAGE_PRICES}`,
          'Delivery (main package): first 150 photos in 5 to 6 working days, all 800 photos, the film and the reel in 45 to 50 days',
          'Also: destination weddings, drone coverage and pre-wedding shoots',
        ],
      },
      {
        heading: 'Bangalore wedding venues we have photographed',
        paragraphs: ['These are real weddings from our portfolio. Each name opens the full gallery, so you can see how a complete celebration was covered at that venue.'],
        table: {
          head: ['Venue', 'Wedding', 'What we photographed'],
          rows: [
            ['Tridalam Resort, north Bangalore', '[Ramya & Latesh](/portfolio/wedding/ramya-latesh)', 'A South Indian wedding morning with the umbrella procession and muhurtham'],
            ['Vara The Pavilion, Yelahanka', '[Chinmayee & Vishnu](/portfolio/wedding/chinmayee-vishnu)', 'Sangeet with fireworks, haldi with dhol, and the muhurtham under rose petals'],
            ['Royalton Leisure, Bangalore', '[Rakshak & Anjali](/portfolio/wedding/rakshak-anjali)', 'Traditional drummers, an evening with sparklers and a morning wedding'],
            ['Happy Retreats KAI, near Bangalore', '[Gangi & Sakshi](/portfolio/wedding/gangi-sakshi)', 'A haldi in yellow and peach, a dance evening and a wedding under a white floral mandap'],
          ],
        },
      },
      {
        heading: 'Wedding types and rituals we photograph',
        paragraphs: ['Every community has its own order of rituals, and the moments that matter most often last only a few seconds. We go through your events with you beforehand so nothing important is missed. Some examples from our [wedding portfolio](/portfolio/wedding):'],
        bullets: [
          'South Indian weddings: the umbrella procession and muhurtham at [Ramya & Latesh’s wedding](/portfolio/wedding/ramya-latesh)',
          'Kerala-style weddings: a boat-shaped floral mandap and live traditional music at [Abhijitha & Taina’s wedding](/portfolio/wedding/abhijitha-taina) in Chennai',
          'Haldi, mehendi, sangeet and baraat: [Priyanka & Niranjan’s celebrations](/portfolio/wedding/priyanka-niranjan) in Hyderabad',
          'Beach and destination weddings: [Shipra & Kalpesh](/portfolio/wedding/shipra-kalpesh) at Mattu Beach, Udupi',
          'Musicians’ weddings: [Raghu Dixit & Varijashree](/portfolio/wedding/raghudixith-varijashree) in Bangalore',
          'Editorial weddings: [Aishwarya & Akshay](/portfolio/wedding/aishwarya-and-akshay)',
        ],
      },
      {
        heading: 'How to choose the best wedding photographer in Bangalore',
        paragraphs: ['Every studio calls itself one of the best wedding photographers in Bangalore, and "best" really means best for your wedding. Before you book anyone, including us, check these six things. Our [guide to choosing a wedding photographer in Bangalore](/how-to-choose-wedding-photographer-bangalore) goes further, with the questions to ask and what to get in writing.'],
        bullets: [
          'Full wedding galleries, not only a highlight reel. Ask to see one complete wedding from start to finish, so you know how the whole day is covered.',
          'Reviews on an independent site, such as WedMeGood or Google, and how many there are. A high rating from many couples tells you more than a few testimonials on the studio’s own website.',
          'Who will actually photograph your wedding: the person whose work you liked, or someone else from the team.',
          'Delivery time for the edited photographs and films, in writing.',
          'What the price includes: number of photographers, events, hours, films, albums and drone coverage.',
          'Whether their editing style will still look good in twenty years: natural skin tones age better than heavy filters.',
        ],
      },
      {
        heading: 'Why couples choose Shoot At Sight',
        bullets: [
          'Rated 5.0 by 83 couples on [WedMeGood](https://www.wedmegood.com/profile/Shoot-At-Sight-Weddings-4600076)',
          '250+ weddings photographed across India and abroad, including musicians [Raghu Dixit and Varijashree’s wedding](/portfolio/wedding/raghudixith-varijashree) in Bangalore',
          'We travel for [destination weddings](/destination-wedding-photographer) across India and abroad',
          'A studio led by founder [Pavithra](/about), with two photographers, two videographers and a director in our main wedding package',
          'Packages for different budgets, with photos, the film and the reel delivered within 45 to 50 days',
        ],
      },
      {
        heading: 'What couples say',
        paragraphs: ['A few recent reviews from couples on [WedMeGood](https://www.wedmegood.com/profile/Shoot-At-Sight-Weddings-4600076), where you can read all 83:'],
        bullets: [
          '“Pavitra and her team are true cinematic storytellers...their ability to capture heart and memory is what makes them elite.” — M Kiran Kumar',
          '“They captured the moments we wanted, and the ones we were happily surprised by. So hands on. So lovely.” — Priyanka Kamath',
          '“The team was very professional, friendly, and made us feel comfortable throughout the shoot.” — Shrinidhi T',
        ],
      },
      {
        heading: 'What candid wedding photography means to us',
        paragraphs: [
          'Candid photography is about being present without directing every moment. On the day, we read the room — who is about to laugh, who is close to tears, which grandparent is watching from the side — and position ourselves for it.',
          'That approach sits alongside a considered edit: true-to-life skin tones, balanced contrast and warmth, without heavy presets that date quickly. If you want a more fashion-led, styled look, see our [editorial wedding photography](/editorial-wedding-photography-bangalore).',
        ],
      },
      {
        heading: 'What your coverage includes',
        bullets: [
          'In our main package: two photographers, two videographers and a director, covering the muhurtham and the reception over 2 days',
          'Additional photographers for larger events, on request',
          'A [cinematic wedding film](/wedding-films-bangalore) of about 5–7 minutes and a reel',
          '[Aerial coverage](/drone-wedding-coverage) where the venue and airspace allow it',
          'A private online gallery with full-resolution downloads you can share with family',
        ],
      },
      {
        heading: 'What a wedding photographer in Bangalore costs',
        paragraphs: ['We have three wedding packages, so you can choose by budget and by how many days you need covered. See [wedding photography packages and pricing in Bangalore](/wedding-photography-packages-bangalore) for the full comparison and payment terms.'],
        table: {
          head: ['Package', 'Price', 'In short'],
          rows: [
            ['One-day wedding', PRICE_DAY, '7–8 hours on one day, one photographer and one videographer, with the same deliverables as the main package'],
            ['Affordable wedding package', PRICE_VALUE, '2 days, 400–800 edited photos, all raw images, one film and one reel'],
            ['Main wedding package', PRICE, '2 days, a team of five, 800 edited photos, all raw images, one film and one reel'],
          ],
        },
      },
      {
        heading: 'How booking works',
        bullets: [
          'Tell us your dates, venues and the events you want photographed',
          'We suggest the coverage and team size for your wedding and send a quote',
          'Before the wedding, we plan the timeline and your must-have family photographs with you',
        ],
      },
      {
        heading: 'When to book',
        paragraphs: ['Bengaluru’s peak wedding season runs from October to February. For those months, book 9–12 months ahead; for other months, around six months is usually enough.'],
      },
      {
        heading: 'Pre-wedding shoots and weddings outside Bangalore',
        paragraphs: ['Planning a couple shoot first? See how our [pre-wedding photographer service in Bangalore](/pre-wedding-photographer-bangalore) works, read our guide to [pre-wedding shoot locations in Bangalore](/pre-wedding-shoot-locations-bangalore), or consider a [pre-wedding shoot in Ooty](/pre-wedding-shoot-ooty). We also travel for weddings across India and abroad — see [destination wedding photography](/destination-wedding-photographer).'],
      },
    ],
    faqs: [
      { q: 'Who is the best wedding photographer in Bangalore?', a: 'It depends on the style you want and your budget. Shortlist studios whose full wedding galleries you love, then compare independent reviews, who will shoot your day, delivery times and what the price includes. Shoot At Sight Weddings is rated 5.0 by 83 couples on WedMeGood and has photographed 250+ weddings.' },
      { q: 'Are you based in Bangalore?', a: 'Yes. Shoot At Sight Weddings is based in Bengaluru, and most of the weddings we photograph take place in and around the city.' },
      { q: 'Which wedding venues in Bangalore have you worked at?', a: 'Our portfolio includes full weddings at Tridalam Resort in north Bangalore, Vara The Pavilion in Yelahanka, Royalton Leisure, and Happy Retreats KAI near Bangalore. We also photograph weddings at homes and other venues across the city.' },
      { q: 'Do you photograph South Indian weddings?', a: 'Yes. We have photographed South Indian weddings in Bangalore, including the procession and muhurtham, and a Kerala-style wedding in Chennai. Share your order of rituals with us before the day so we can plan the coverage around it.' },
      { q: 'How much does a candid wedding photographer cost in Bangalore?', a: `Our packages cost ${PACKAGE_PRICES}. The final quote depends on the number of events, hours of coverage, team size and add-ons.` },
      { q: 'How many photographers will cover our wedding?', a: 'Our main wedding package has a team of five: two photographers, two videographers and a director. The one-day package has one photographer and one videographer. Additional photographers can be arranged for larger events.' },
      { q: 'How far in advance should we book?', a: 'For October to February, book 9–12 months ahead. For other months, around six months is usually sufficient.' },
      { q: 'How long until we receive our photographs?', a: 'In our main package, the first 150 of your 800 photos arrive in 5 to 6 working days, and everything is delivered within 45 to 50 days, through a private online gallery.' },
      { q: 'Which wedding events do you photograph?', a: 'All of them, if you want: haldi, mehendi, sangeet, the wedding ceremony and the reception. You choose which events to cover, and the quote is built around them.' },
    ],
    schema: { type: 'Service', serviceType: 'Wedding photography', areaServed: 'Bengaluru' },
  },

  // 2 ─────────────────────────────────────────────────────────────────────
  {
    path: '/editorial-wedding-photography-bangalore',
    hub: 'services',
    navLabel: 'Editorial Wedding Photography',
    primaryKeyword: 'editorial wedding photography bangalore',
    metaTitle: 'Editorial Wedding Photography in Bangalore | Shoot At Sight',
    metaDescription: 'Fashion-led, magazine-style wedding photography from a Bengaluru studio: styled portraits and documentary storytelling with a timeless edit.',
    eyebrow: 'Fashion-led wedding portraiture',
    h1: 'Editorial Wedding Photography in Bangalore',
    intro: [
      'Editorial wedding photography borrows from fashion and magazine work: deliberate composition, strong use of light and architecture, and portraits that feel styled rather than snapped.',
      'It is the approach our studio is built around. We pair it with documentary coverage of the day, so you receive both — high-fashion portraits and the honest, unscripted story of your wedding.',
    ],
    hero: { src: img.aish3, alt: 'Editorial bridal portrait: the bride in an embroidered blouse, looking down in low, warm light' },
    gallery: [
      { src: img.aish4, alt: 'Editorial portrait of the groom in a velvet tuxedo jacket, seated against heavy curtains' },
      { src: img.naveen1, alt: 'Bride in a black and gold lehenga seated in an ornate, lamp-lit room' },
      { src: img.ragini1, alt: 'Portrait in a red sari with a long train on steps beside a carved wooden door' },
      { src: img.naveen2, alt: 'Fashion-style portrait of the bride doubled in a reflection, framed by soft gold blur' },
      { src: img.ragini2, alt: 'Red sari spread across the floor in front of an ornate carved doorway' },
      { src: img.ragini3, alt: 'Playful portrait in an orange lehenga against a textured stone wall' },
    ],
    sections: [
      {
        heading: 'How editorial differs from candid',
        paragraphs: [
          'Candid photography waits for moments; editorial photography also builds them. For portraits we choose the setting, direct posture and movement lightly, and use the light and lines of your venue the way a fashion shoot would.',
          'We do not pose the whole day. Ceremonies and family moments are still documented as they happen — see our [candid wedding photographers in Bangalore](/wedding-photography-bangalore). Editorial work is concentrated in planned portrait sessions within your timeline.',
        ],
      },
      {
        heading: 'Editorial stories from our portfolio',
        bullets: [
          '[Aishwarya & Akshay](/portfolio/wedding/aishwarya-and-akshay) — an editorial wedding narrative captured with timeless sophistication, Bangalore',
          '[Naveen & Kate](/portfolio/wedding/naveen-kate) — a high-fashion wedding celebration, Sydney',
          '[Ragini](/portfolio/portrait/ragini) — a portrait story of grace, in soft, cinematic light, Bangalore',
        ],
      },
      {
        heading: 'Planning an editorial wedding shoot',
        bullets: [
          'Share a mood board — magazine spreads, fashion campaigns, colours and textures you like',
          'We plan dedicated portrait windows into your timeline, ideally in good light',
          'Outfit changes, jewellery and styling are considered as part of the frame',
          'A [pre-wedding shoot](/pre-wedding-shoot-locations-bangalore) is a good place to try the editorial look before the wedding',
        ],
      },
      {
        heading: 'The edit',
        paragraphs: ['We apply a refined, timeless edit — true-to-life skin tones, balanced contrast and cinematic warmth — rather than heavy presets or filters that can look dated in a few years. Packages start at ' + PRICE_DAY + ' for a one-day wedding; see [packages and pricing](/wedding-photography-packages-bangalore).'],
      },
    ],
    faqs: [
      { q: 'What is editorial wedding photography?', a: 'A fashion- and magazine-influenced approach to wedding photography: considered composition, strong use of light and styled portraits, combined with documentary coverage of the day.' },
      { q: 'Will the whole wedding be posed?', a: 'No. Editorial portraits happen in planned portrait windows. Ceremonies, rituals and family moments are documented naturally as they unfold.' },
      { q: 'Can we share reference images?', a: 'Yes. We encourage a mood board before the wedding, and we always make sure your must-have portraits and family formals are captured.' },
    ],
    schema: { type: 'Service', serviceType: 'Editorial wedding photography', areaServed: 'Bengaluru' },
  },

  // 3 ─────────────────────────────────────────────────────────────────────
  {
    path: '/wedding-films-bangalore',
    hub: 'services',
    navLabel: 'Cinematic Wedding Films',
    primaryKeyword: 'cinematic wedding films bangalore',
    metaTitle: 'Wedding Videography & Cinematic Films, Bangalore | Shoot At Sight',
    metaDescription: 'Cinematic wedding films of about 5–7 minutes from a Bengaluru studio, delivered in 45–50 days. Included in our wedding packages or booked on their own.',
    eyebrow: 'Wedding cinematography',
    h1: 'Cinematic Wedding Films in Bangalore',
    intro: [
      'A wedding film keeps what photographs cannot: voices, music, movement and the way people react to one another. We film with the same documentary eye we bring to photography, then edit for story rather than a checklist of events.',
      'A cinematic film and a reel are part of every wedding package, and films can also be booked on their own.',
    ],
    hero: { src: img.raghu1, alt: 'A laughing guest in a green kurta and jasmine garland at Raghu Dixit and Varijashree’s wedding' },
    video: TEASER,
    sections: [
      {
        heading: 'Our wedding films at a glance',
        bullets: [
          'Cinematic wedding film: about 5–7 minutes, delivered within 45–50 days',
          'One film and one reel are included in every wedding package',
          'Can also be booked on its own',
          'Shared through a private streaming link',
        ],
      },
      {
        heading: 'Film options',
        table: {
          head: ['Film', 'Length', 'Delivery'],
          rows: [
            ['Cinematic wedding film', 'About 5–7 minutes', 'Within 45–50 days'],
            ['Reel', 'Short, made for sharing', 'Within 45–50 days'],
            ['Full-length documentary film', 'Longer; keeps ceremonies and speeches in fuller detail', 'On request; confirmed in your quote'],
          ],
        },
        paragraphs: ['Films are shared through a private streaming link.'],
      },
      {
        heading: 'Story first: linear and non-linear films',
        paragraphs: [
          'Not every wedding film should run in order from morning to night. A non-linear film might open on the vows or a speech, then move back and forth through the day to build towards it — the way a feature film is structured.',
          'Other weddings are best told in sequence. We decide the structure with you once we know your events and what matters most to you.',
        ],
      },
      {
        heading: 'Film and photography together',
        paragraphs: ['Booking both from one studio means one team planning around your timeline. Combine your film with [candid wedding photography](/wedding-photography-bangalore), and add [aerial footage](/drone-wedding-coverage) where the venue allows. Packages start at ' + PRICE_DAY + ' for a one-day wedding — see [packages and pricing](/wedding-photography-packages-bangalore).'],
      },
      {
        heading: 'Watch more',
        paragraphs: ['See more of our work on the [films page](/films), or read what is included in our [cinematic wedding films](/services/cinematic-wedding-films) service.'],
      },
    ],
    faqs: [
      { q: 'Can we book a wedding film without photography?', a: 'Yes. A cinematic film and a reel are part of every wedding package, and films can also be booked on their own.' },
      { q: 'How long is a cinematic wedding film?', a: 'Our cinematic wedding films run about 5–7 minutes. A longer documentary film, which keeps the ceremonies and speeches in more detail, can be discussed on request.' },
      { q: 'When will our wedding film be ready?', a: 'Within 45–50 days, together with the rest of your package. For a longer documentary film, we confirm the timing in your quote.' },
    ],
    schema: { type: 'Service', serviceType: 'Wedding videography', areaServed: 'Bengaluru' },
  },

  // 4 ─────────────────────────────────────────────────────────────────────
  {
    path: '/pre-wedding-shoot-locations-bangalore',
    hub: 'locations',
    navLabel: 'Pre-Wedding Shoot Locations in Bangalore',
    primaryKeyword: 'pre wedding shoot locations in bangalore',
    metaTitle: 'Best Pre-Wedding Shoot Places & Locations, Bangalore | Shoot At Sight',
    metaDescription: '12 pre-wedding shoot places in and around Bangalore, from Cubbon Park to Nandi Hills: the look, best light, distance, permissions and low-cost options.',
    eyebrow: 'Guide',
    h1: 'Pre-Wedding Shoot Locations in Bangalore: 12 Best Places',
    intro: [
      'Bangalore has more variety for a pre-wedding shoot than most couples expect: century-old gardens, colonial architecture, a palace and, an hour or two north, hills that sit above the clouds at sunrise.',
      'Below are twelve places for a pre-wedding photoshoot in and around Bangalore: four in the city, six within a short drive, and two easy options when you want privacy. For each one we cover what it looks like on camera, when the light is best, and what to check before you go. Rules, timings and fees change, so we confirm current permissions while planning every shoot.',
      'Want us to plan it for you? See how our [pre-wedding photographers in Bangalore](/pre-wedding-photographer-bangalore) work, from choosing the place to the finished photos and film.',
    ],
    hero: { src: img.ragini2, alt: 'Portrait in a red sari spread across the floor in front of an ornate carved doorway' },
    video: {
      src: `${MEDIA}/film-videos/kiran-tejaswini.mp4`,
      poster: `${MEDIA}/film-videos/kiran-tejaswini-poster.webp`,
      title: 'Kiran & Tejaswini — pre-wedding film',
    },
    sections: [
      {
        heading: 'The best places for a pre-wedding shoot in Bangalore, at a glance',
        paragraphs: [
          'The best places for a pre-wedding shoot in Bangalore are Lalbagh and Cubbon Park for gardens, Bangalore Palace for a regal look, Nandi Hills and Skandagiri for sunrise above the clouds, and Hesaraghatta or Manchanabele Dam for open, golden-hour landscapes. Each is described in detail below.',
        ],
        bullets: [
          'Best for gardens and greenery: Lalbagh Botanical Garden, Cubbon Park',
          'Best for a royal, heritage look: Bangalore Palace, Devanahalli Fort',
          'Best for sunrise and clouds: Nandi Hills, Skandagiri',
          'Best for sunset and open skies: Hesaraghatta Lake, Manchanabele Dam',
          'Best for nature and waterfalls: Muthyala Maduvu, Ramanagara hills',
          'Best for privacy: a farmhouse or resort on the outskirts',
          'Best free options: Hesaraghatta, Manchanabele, Ramanagara and the city streets',
        ],
      },
      {
        heading: '1. Lalbagh Botanical Garden',
        paragraphs: [
          'Lalbagh is one of Bangalore’s best-known gardens, with its Victorian-style Glass House, a lake, mature trees and an ancient rock outcrop that looks out over the city. It suits romantic, classic portraits and gives you several distinct looks in one location.',
        ],
        bullets: [
          'Best light: early morning, soon after the gates open, before the garden fills up',
          'Avoid: weekends and flower-show periods, when it is crowded',
          'Permissions: Lalbagh is run by the Karnataka Horticulture Department; professional photo and video shoots need prior permission and a fee',
        ],
      },
      {
        heading: '2. Cubbon Park',
        paragraphs: [
          'Cubbon Park sits in the middle of the city, close to the Vidhana Soudha. Tree-lined avenues, bamboo groves and the red colonial State Central Library give it a calm, green and slightly vintage feel — easy to reach from almost anywhere in Bangalore.',
        ],
        bullets: [
          'Best light: early morning, when the tree canopy filters soft light across the paths',
          'Good to know: parts of the park are closed to traffic at certain times, which makes it quieter for a shoot',
          'Permissions: also managed by the Horticulture Department; commercial shoots need permission in advance',
        ],
      },
      {
        heading: '3. Bangalore Palace',
        paragraphs: [
          'Built in the late nineteenth century in a Tudor-inspired style, Bangalore Palace has turrets, arches and carved interiors that suit a regal, editorial look — a strong backdrop for traditional outfits.',
        ],
        bullets: [
          'Best light: depends on the area of the palace you shoot; we plan around the opening hours',
          'Permissions: the palace is privately owned; pre-wedding shoots are arranged with its management and are charged separately from regular entry',
          'Pairs well with: an [editorial wedding photography](/editorial-wedding-photography-bangalore) look',
        ],
      },
      {
        heading: '4. Nandi Hills',
        paragraphs: [
          'About 60 km north of the city, Nandi Hills is known for sunrise above a sea of clouds, old stone structures and wide views. It gives the most dramatic, cinematic results of the four — if you are happy to start very early.',
        ],
        bullets: [
          'Best light: sunrise; plan to leave Bangalore well before dawn',
          'Avoid: weekends and holidays, when traffic and visitor numbers are high',
          'Good to know: mist depends on the season and the day — there is no guarantee of clouds below you',
          'Drones: flying is restricted in many areas around Bangalore; see our note on [drone permissions](/drone-wedding-coverage)',
        ],
      },
      {
        heading: '5. Hesaraghatta Lake and grasslands',
        paragraphs: [
          'About 30 km northwest of the city, Hesaraghatta has a wide lake and open grassland that turns gold in the dry months. It gives a clean, open, almost countryside look with big skies, and suits flowing outfits that catch the wind.',
        ],
        bullets: [
          'Best light: the hour before sunset, when the grass glows',
          'Good to know: parts of the grassland are a protected conservation area, so we check which areas are open for a shoot',
          'Bring: comfortable footwear for walking between spots',
        ],
      },
      {
        heading: '6. Muthyala Maduvu (Pearl Valley)',
        paragraphs: [
          'Near Anekal, about 40 km south of the city, Muthyala Maduvu is a small waterfall in a rocky, wooded valley. It gives a fresh, green, nature-led look that feels far from the city.',
        ],
        bullets: [
          'Best time of year: after the monsoon, when the water is flowing',
          'Best light: morning, before the valley gets crowded',
          'Good to know: rocks near the water are slippery, so we plan safe spots for each outfit',
        ],
      },
      {
        heading: '7. Ramanagara hills',
        paragraphs: [
          'About 50 km southwest on the Mysore road, Ramanagara is known for huge granite hills and rocky, rugged landscapes. It suits bold, cinematic frames and pairs well with a stop on the way to Mysore.',
        ],
        bullets: [
          'Best light: sunrise or late afternoon; midday is harsh and hot on the rocks',
          'Good to know: some hills are protected areas with their own entry rules, which we check while planning',
          'Pairs well with: a [cinematic pre-wedding film](/films#pre-wedding)',
        ],
      },
      {
        heading: '8. Manchanabele Dam',
        paragraphs: [
          'About 40 km west of the city, Manchanabele is a reservoir surrounded by low hills. Still water, open sky and wide views make it a favourite for golden-hour and sunset portraits.',
        ],
        bullets: [
          'Best light: sunset',
          'Avoid: weekends, when visitor numbers are higher',
          'Good to know: access to parts of the waterside can change, so we confirm it shortly before the shoot',
        ],
      },
      {
        heading: '9. Devanahalli Fort',
        paragraphs: [
          'Near the airport, about 40 km north, Devanahalli Fort has old stone walls, bastions and arches. It gives a heritage look without the crowds of the city monuments, and suits traditional outfits.',
        ],
        bullets: [
          'Best light: early morning or late afternoon, when the stone turns warm',
          'Good to know: it is a protected monument, so professional shoots may need permission',
          'Easy to combine with: a sunrise at Nandi Hills on the same morning',
        ],
      },
      {
        heading: '10. Skandagiri',
        paragraphs: [
          'Close to Nandi Hills, Skandagiri is a hilltop reached on foot, known for sunrise above the clouds. It is for adventurous couples who are happy to hike in the dark for a truly dramatic dawn.',
        ],
        bullets: [
          'Best light: sunrise',
          'Good to know: treks run with limited, pre-booked entry, so we book well in advance',
          'Plan for: a light outfit change at the top, and comfortable shoes for the climb',
        ],
      },
      {
        heading: '11. City streets and markets',
        paragraphs: [
          'Bangalore’s old neighbourhoods, flower markets and colourful streets make a lively, candid backdrop. They suit couples who want everyday, story-led photos rather than formal poses. You can see this style in some of our [pre-wedding films](/films#pre-wedding).',
        ],
        bullets: [
          'Best light: early morning, when markets are busy but the light is still soft',
          'Good to know: public streets are busy, so we keep the crew small and the shoot moving',
        ],
      },
      {
        heading: '12. Farmhouses and resorts on the outskirts',
        paragraphs: [
          'Private farmhouses and resorts around Bangalore give you complete privacy, no crowds and room for set-ups like a picnic, props or several outfit changes. It is the easiest choice if you are camera-shy or want a styled concept.',
        ],
        bullets: [
          'Best light: you choose; most properties allow the full day',
          'Good to know: booking and fees are arranged directly with the property',
        ],
      },
      {
        heading: 'Compare all 12 places: distance, best time, fees and permission',
        table: {
          head: ['Location', 'Look', 'Distance from the city', 'Best time', 'Shoot fee and permission'],
          rows: [
            ['Lalbagh', 'Garden, glasshouse, lake', 'Central (south)', 'Early morning, weekdays', 'Fee and prior permission'],
            ['Cubbon Park', 'Green avenues, colonial buildings', 'Central', 'Early morning', 'Fee and prior permission'],
            ['Bangalore Palace', 'Regal, architectural', 'Central (north)', 'Within opening hours', 'Charged by the palace, separate from entry'],
            ['Nandi Hills', 'Sunrise, clouds, hills', 'About 60 km north', 'Sunrise, weekdays', 'Check current rules before you go'],
            ['Hesaraghatta', 'Lake, open grassland', 'About 30 km northwest', 'Before sunset', 'Usually no shoot fee; some areas are protected'],
            ['Muthyala Maduvu', 'Waterfall, green valley', 'About 40 km south', 'Morning, after the monsoon', 'Check current rules before you go'],
            ['Ramanagara', 'Granite hills, rugged', 'About 50 km southwest', 'Sunrise or late afternoon', 'Usually no shoot fee; some hills are protected'],
            ['Manchanabele', 'Reservoir, hills, sky', 'About 40 km west', 'Sunset', 'Usually no shoot fee'],
            ['Devanahalli Fort', 'Stone walls, heritage', 'About 40 km north', 'Morning or late afternoon', 'Protected monument; may need permission'],
            ['Skandagiri', 'Hilltop sunrise, clouds', 'Near Nandi Hills', 'Sunrise (pre-booked trek)', 'Pre-booked trek entry'],
            ['City streets', 'Candid, colourful', 'Central', 'Early morning', 'Usually no shoot fee'],
            ['Farmhouse or resort', 'Private, styled', 'Outskirts', 'Any time', 'Set by the property'],
          ],
        },
      },
      {
        heading: 'Low-cost and free pre-wedding shoot places',
        paragraphs: [
          'If you want to keep costs down, public places such as Hesaraghatta’s grasslands, the open land around Manchanabele Dam, Ramanagara’s hills and the city’s streets and markets do not usually charge a shoot fee. Gardens, the palace and private farmhouses do. Rules change, and some places still restrict tripods, drones or large crews, so we check before every shoot.',
        ],
      },
      {
        heading: 'Planning your pre-wedding shoot',
        paragraphs: [
          'Start with your ideas — the places that matter to you, the mood you want and what you will wear. A mood board helps; read our guide to [designing a pre-wedding moodboard](/blog/behind-the-lens-designing-your-pre-wedding-moodboard). We then suggest a location and time of day that suit the light and the look.',
          'Pre-wedding sessions are available as an add-on to wedding coverage or as a standalone booking; see what is included and how it is priced on our [pre-wedding photographer in Bangalore](/pre-wedding-photographer-bangalore) page. Want somewhere outside the city? See our [pre-wedding shoot in Ooty](/pre-wedding-shoot-ooty). Browse recent sessions in the [pre-wedding portfolio](/portfolio/pre-wedding).',
        ],
      },
    ],
    faqs: [
      { q: 'Do we need permission for a pre-wedding shoot in Lalbagh or Cubbon Park?', a: 'Yes. Both are managed by the Karnataka Horticulture Department, and professional photo or video shoots need prior permission and a fee. We check the current rules while planning.' },
      { q: 'What is the best time of day for a pre-wedding shoot in Bangalore?', a: 'Early morning, for soft light and fewer people. For Nandi Hills and Skandagiri, plan for sunrise; for Hesaraghatta and Manchanabele, the hour before sunset.' },
      { q: 'What are the best pre-wedding shoot places near Bangalore, outside the city?', a: 'Nandi Hills, Skandagiri, Hesaraghatta, Muthyala Maduvu, Ramanagara, Manchanabele Dam and Devanahalli Fort are all within about 30 to 60 km. For somewhere further away, consider Ooty or Mysore.' },
      { q: 'Are there free places for a pre-wedding shoot in Bangalore?', a: 'Public places such as Hesaraghatta, Manchanabele Dam, Ramanagara and the city streets do not usually charge a shoot fee, while Lalbagh, Cubbon Park, Bangalore Palace and private farmhouses do. Rules change, so we confirm before every shoot.' },
      { q: 'Which location is best if we are camera-shy?', a: 'A private farmhouse or resort, or a quiet weekday morning in Cubbon Park. Fewer people around makes it much easier to relax.' },
      { q: 'What is the best season for a pre-wedding shoot in Bangalore?', a: 'Bangalore is pleasant most of the year. October to February is the most popular, with cool mornings and clear skies; after the monsoon, waterfalls and green landscapes look their best.' },
      { q: 'Can we book a pre-wedding shoot without wedding coverage?', a: 'Yes. Pre-wedding sessions are available as a standalone booking or as an add-on to wedding coverage.' },
    ],
    schema: { type: 'Article' },
  },

  // 5 ─────────────────────────────────────────────────────────────────────
  {
    path: '/pre-wedding-shoot-ooty',
    hub: 'locations',
    navLabel: 'Pre-Wedding Shoot in Ooty',
    primaryKeyword: 'pre wedding shoot in ooty',
    metaTitle: 'Ooty Pre-Wedding Shoot: Places, Best Months & Cost | Shoot At Sight',
    metaDescription: 'Ooty pre-wedding shoot places, from tea estates and pine forests to lakes, plus the best months to go, travel from Bangalore and how packages are priced.',
    eyebrow: 'Destination pre-wedding shoot',
    h1: 'Pre-Wedding Shoot in Ooty',
    intro: [
      'Ooty, in the Nilgiris, gives a pre-wedding shoot a look you cannot find in the city: rolling tea estates, tall pine forests, cold air and mist that can soften a whole landscape in minutes.',
      'We are based in Bengaluru and travel to Ooty for couple shoots. Here is how an Ooty pre-wedding shoot works, the best time to go, and how packages are priced.',
    ],
    // No hero until the studio supplies photographs actually taken in Ooty.
    sections: [
      {
        heading: 'Ooty pre-wedding shoot at a glance',
        bullets: [
          'Best places: tea estates, pine forests, lakes and grassland, heritage buildings and the hill railway',
          'Best light: early morning and late afternoon',
          'Season: cool all year; winter is often clear, the monsoon brings mist and rain',
          'From Bangalore: a long drive via Mysuru, so most couples stay at least one night',
          'Cost: quoted individually; travel and accommodation are billed separately',
        ],
      },
      {
        heading: 'Where we shoot in Ooty',
        bullets: [
          'Tea estates — layered green slopes that work in clear light and in mist (most are private, so access is arranged in advance)',
          'Pine forests — tall, straight trunks and filtered light for a quiet, cinematic look',
          'Lakes and open grassland — wide frames and reflections early in the morning',
          'Heritage buildings and the hill railway — a vintage feel that suits more styled looks',
        ],
      },
      {
        heading: 'Best time for an Ooty pre-wedding shoot',
        paragraphs: [
          'Ooty is cool all year. The winter months are cold and often clear; the monsoon brings heavy mist and rain, which can be beautiful but makes scheduling harder; the summer holidays bring the most visitors. We plan the dates with you around the look you want.',
          'We lean into the weather rather than fighting it — fog and soft light are part of what makes an Ooty shoot distinctive. Read more in [Misty Mountains: Capturing Love in Ooty’s Valleys](/blog/misty-mountains-capturing-love-in-ootys-valleys).',
        ],
      },
      {
        heading: 'A sample Ooty pre-wedding shoot plan',
        paragraphs: ['Most couples stay at least one night. This is an example, and we adjust it to the weather, your outfits and the places you choose:'],
        table: {
          head: ['When', 'Plan'],
          rows: [
            ['Day 1, daytime', 'Drive from Bangalore via Mysuru and check in'],
            ['Day 1, late afternoon', 'A short first session on open grassland or by a lake, in soft light'],
            ['Day 2, early morning', 'Tea estates or a lake, when mist and reflections are most likely'],
            ['Day 2, midday', 'A break, lunch and an outfit change while the light is harsh'],
            ['Day 2, afternoon', 'Pine forest, or a heritage building for a styled look, then the drive back or a second night'],
          ],
        },
      },
      {
        heading: 'Ooty pre-wedding shoot packages and cost',
        paragraphs: [
          'Ooty pre-wedding shoots are quoted individually. The price depends on the number of shoot days, the locations and permissions involved, and the size of the team. Travel and accommodation are billed separately, based on the location.',
          'Pre-wedding sessions can be booked on their own or added to wedding coverage. Send us your preferred dates and ideas and we will reply with a quote. For wedding packages, see [packages and pricing](/wedding-photography-packages-bangalore).',
        ],
      },
      {
        heading: 'Travel from Bangalore',
        bullets: [
          'Ooty is a long drive from Bengaluru, usually via Mysuru and the forest ghat roads — most couples plan at least one night there',
          'Some forest stretches on the way are closed to traffic at night, so travel is planned for daylight',
          'Shoots are scheduled for early morning and late afternoon, when the light is softest',
          'We help you plan outfits for the cold — layers, shawls and knitwear photograph beautifully in Ooty',
        ],
      },
      {
        heading: 'Prefer to stay in the city?',
        paragraphs: ['See how a [pre-wedding shoot in Bangalore](/pre-wedding-photographer-bangalore) works, our guide to [pre-wedding shoot locations in Bangalore](/pre-wedding-shoot-locations-bangalore), or browse the [pre-wedding portfolio](/portfolio/pre-wedding).'],
      },
    ],
    faqs: [
      { q: 'How much does a pre-wedding shoot in Ooty cost?', a: 'Ooty shoots are quoted individually, based on shoot days, locations and team size. Travel and accommodation are billed separately. Contact us with your dates for a quote.' },
      { q: 'Do you travel from Bangalore to Ooty for pre-wedding shoots?', a: 'Yes. We are based in Bengaluru and travel to Ooty for pre-wedding shoots.' },
      { q: 'How many days do we need for an Ooty pre-wedding shoot?', a: 'Plan for at least one night. It gives you an evening and an early morning session, and some spare time if the weather changes.' },
      { q: 'What is the best month for a pre-wedding shoot in Ooty?', a: 'It depends on the look you want. Winter is cold and often clear, the monsoon brings mist and rain, and the summer holidays are the busiest.' },
      { q: 'Can we shoot in the tea estates?', a: 'Many tea estates are private, so access has to be arranged with the owners in advance. We plan this with you.' },
    ],
    schema: { type: 'Service', serviceType: 'Pre-wedding photography', areaServed: 'Ooty' },
  },

  // 6 ─────────────────────────────────────────────────────────────────────
  {
    path: '/destination-wedding-photographer',
    hub: 'services',
    navLabel: 'Destination Wedding Photography',
    primaryKeyword: 'destination wedding photographer bangalore',
    metaTitle: 'Destination Wedding Photographer, Bangalore | Shoot At Sight',
    metaDescription: 'Bengaluru wedding photographers and filmmakers who travel worldwide: France, Italy, Switzerland, Thailand, Dubai, the Netherlands and Belgium.',
    eyebrow: 'India and international',
    h1: 'Destination Wedding Photographer from Bangalore',
    intro: [
      'We are a Bengaluru studio, and we travel for weddings — across India and abroad, with work in France, Italy, Switzerland, Thailand, Dubai, the Netherlands and Belgium. A destination wedding gets the same team, the same editorial approach and the same delivery as a wedding at home.',
      'A destination wedding is a bigger decision than a local one: you are trusting a team to arrive prepared, work in an unfamiliar venue and bring the story home. Here is how we handle it.',
    ],
    hero: { src: `${DEST}/paris-eiffel-bridge.webp`, alt: 'A couple on a Paris bridge, framed by its steel arches, with the Eiffel Tower behind them' },
    galleryTitle: 'Destination weddings and shoots abroad',
    gallery: [
      { src: `${DEST}/paris-louvre.webp`, caption: 'The Louvre, Paris', alt: 'Bride in a lace gown and groom in a black suit in front of the Louvre glass pyramid' },
      { src: `${DEST}/paris-sacre-coeur.webp`, caption: 'Sacré-Cœur, Paris', alt: 'A couple beside a vintage red car below the domes of Sacré-Cœur' },
      { src: `${DEST}/paris-courtyard.webp`, caption: 'Paris', alt: 'A long red fabric caught in the wind as a couple poses in a grand Parisian courtyard' },
      { src: `${DEST}/alpine-meadow.webp`, caption: 'Alpine meadow, Europe', alt: 'A woman reading in a green mountain meadow with snow-capped peaks behind' },
      { src: `${DEST}/europe-street.webp`, caption: 'City streets, Europe', alt: 'A couple in long coats embracing on a quiet European street' },
      { src: `${DEST}/canal-boat.webp`, caption: 'Giethoorn, the Netherlands', alt: 'A couple in a red wooden boat on a narrow canal lined with hydrangeas in Giethoorn' },
      { src: `${DEST}/dubai-burj-khalifa.webp`, caption: 'Burj Khalifa, Dubai', alt: 'A couple on a terrace with the Burj Khalifa rising behind them' },
      { src: `${DEST}/dubai-frame.webp`, caption: 'Dubai Frame, Dubai', alt: 'A couple walking towards the camera with the golden Dubai Frame behind' },
      { src: `${DEST}/dubai-sunset.webp`, caption: 'Dubai skyline at sunset', alt: 'A couple in silhouette under a white arch, with the Dubai skyline at sunset' },
    ],
    video: TEASER,
    sections: [
      {
        heading: 'Destination weddings at a glance',
        paragraphs: [`Shoot At Sight Weddings is a Bengaluru studio that travels for weddings and pre-wedding shoots across India and abroad, including France, Italy, Switzerland, Thailand, Dubai, the Netherlands, Belgium and Sydney. Our main 2-day package is ${PRICE} before travel; travel and accommodation are billed separately, and delivery is the same as at home: photos, the film and the reel within 45–50 days.`],
      },
      {
        heading: 'Where we have worked',
        paragraphs: ['Outside India, our team has photographed and filmed in:'],
        bullets: [
          'France — see [pre-wedding shoots in Paris](/pre-wedding-shoot-paris)',
          'Italy',
          'Switzerland',
          'Thailand',
          'Dubai, United Arab Emirates — see [pre-wedding shoots in Dubai](/pre-wedding-shoot-dubai)',
          'The Netherlands',
          'Brussels, Belgium',
          'Sydney, Australia — [Naveen & Kate](/portfolio/wedding/naveen-kate), a high-fashion wedding celebration photographed and filmed by our team',
        ],
      },
      {
        heading: 'Destination pre-wedding shoots',
        paragraphs: ['Planning a couple shoot abroad before the wedding? See our guides to [pre-wedding shoots in Paris](/pre-wedding-shoot-paris), [Dubai](/pre-wedding-shoot-dubai) and [Europe](/pre-wedding-shoot-europe).'],
      },
      {
        heading: 'How destination weddings work',
        bullets: [
          'Tell us where your celebration is and the events planned there',
          'We plan the team, schedule and travel around your itinerary, including any events before the wedding',
          'Travel and accommodation are billed separately, based on the location',
          'Photography, [films](/wedding-films-bangalore) and pre-wedding sessions can all be booked for destination weddings',
        ],
      },
      {
        heading: 'Weddings that bring traditions together',
        paragraphs: ['Destination weddings often bring families, languages and rituals together. Share the order of ceremonies and anything we should know about each tradition, and we will plan where to be for the moments that matter to both sides.'],
      },
      {
        heading: 'Pricing and delivery',
        paragraphs: [`Our main 2-day package is ${PRICE} before travel — see [packages and pricing](/wedding-photography-packages-bangalore) for all three options. Delivery is the same as for weddings in Bengaluru: photos, the film and the reel within 45–50 days.`],
      },
      {
        heading: 'Getting married in Bangalore instead?',
        paragraphs: ['See our page on hiring a [wedding photographer in Bangalore](/wedding-photography-bangalore).'],
      },
    ],
    faqs: [
      { q: 'Do you travel for destination weddings?', a: 'Yes. Besides weddings across India, we have worked in France, Italy, Switzerland, Thailand, Dubai, the Netherlands, Belgium and Australia. Tell us where your celebration is and we will plan accordingly.' },
      { q: 'Who pays for travel and accommodation?', a: 'Travel and accommodation are billed separately, based on the location.' },
      { q: 'Is delivery slower for destination weddings?', a: 'No. Photos, the film and the reel are delivered within 45–50 days, the same as for weddings in Bengaluru.' },
    ],
    schema: {
      type: 'Service', serviceType: 'Destination wedding photography',
      areaServed: ['India', 'France', 'Italy', 'Switzerland', 'Thailand', 'United Arab Emirates', 'Netherlands', 'Belgium', 'Australia'],
    },
  },

  // 6a ────────────────────────────────────────────────────────────────────
  {
    path: '/pre-wedding-shoot-paris',
    hub: 'locations',
    navLabel: 'Pre-Wedding Shoot in Paris',
    primaryKeyword: 'pre wedding shoot in paris',
    metaTitle: 'Pre-Wedding Shoot in Paris from Bangalore | Shoot At Sight',
    metaDescription: 'Plan a pre-wedding shoot in Paris with a Bengaluru studio that has filmed couples there: Eiffel Tower views, the Louvre and Montmartre. Timing, visas, cost.',
    eyebrow: 'Destination pre-wedding shoot',
    h1: 'Pre-Wedding Shoot in Paris',
    intro: [
      'Paris is one of the most asked-for pre-wedding destinations, and one we know first-hand: our team has photographed and filmed couples at the Eiffel Tower, the Louvre and Sacré-Cœur.',
      'We are a Bengaluru studio. Here is where we shoot in Paris, the best time to go, what to plan from India and how the shoot is priced.',
    ],
    hero: { src: `${DEST}/paris-eiffel-bridge.webp`, alt: 'A couple on a Paris bridge, framed by its steel arches, with the Eiffel Tower behind them' },
    galleryTitle: 'From our Paris shoots',
    gallery: [
      { src: `${DEST}/paris-louvre.webp`, caption: 'The Louvre', alt: 'Bride in a lace gown and groom in a black suit in front of the Louvre glass pyramid' },
      { src: `${DEST}/paris-sacre-coeur.webp`, caption: 'Sacré-Cœur, Montmartre', alt: 'A couple beside a vintage red car below the domes of Sacré-Cœur' },
      { src: `${DEST}/paris-courtyard.webp`, caption: 'A Parisian courtyard', alt: 'A long red fabric caught in the wind as a couple poses in a grand Parisian courtyard' },
    ],
    video: {
      src: `${MEDIA}/film-videos/manisha-akarsh.mp4`,
      poster: `${MEDIA}/film-videos/manisha-akarsh-poster.webp`,
      title: 'Manisha & Akarsh — pre-wedding film, Paris',
    },
    sections: [
      {
        heading: 'Our pre-wedding films in Paris',
        paragraphs: ['Manisha & Akarsh and Arjun & Shivangi both chose Paris for their pre-wedding films. Watch them, with our other pre-wedding films, on the [films page](/films#pre-wedding).'],
      },
      {
        heading: 'Where we shoot in Paris',
        bullets: [
          'The Eiffel Tower — from the bridges along the Seine and the viewpoints around it, where the tower frames the couple',
          'The Louvre — the glass pyramid and the palace courtyards, best before the crowds arrive',
          'Montmartre and Sacré-Cœur — cobbled lanes, steps and the white domes above the city',
          'Classic Paris streets and courtyards — stone façades, iron balconies and cafés for a quieter, editorial look',
        ],
      },
      {
        heading: 'Best time for a Paris pre-wedding shoot',
        paragraphs: [
          'Spring (April to June) and early autumn (September and October) usually bring mild weather and soft light. Summer is the busiest season at the landmarks; winter is cold, with short days.',
          'Whatever the month, we start at sunrise at the busiest landmarks. The light is at its best and the squares are almost empty, which is how the open, uncrowded frames in our Paris films were made.',
        ],
      },
      {
        heading: 'Planning a Paris shoot from India',
        bullets: [
          'Indian passport holders need a Schengen visa for France — apply well before your travel dates',
          'Covering several landmarks is easier over two mornings than in one rushed day',
          'Some landmarks and private courtyards need permission for professional shoots — we check this while planning',
          'Bring one or two outfits per location: gowns and suits, or Indian wear, both photograph beautifully against Paris stone',
          'Paris is easy to combine with other cities on the same visa — see [pre-wedding shoots in Europe](/pre-wedding-shoot-europe)',
        ],
      },
      {
        heading: 'Paris pre-wedding shoot cost',
        paragraphs: [
          'Paris shoots are quoted individually, based on the number of shoot days, the locations and the team. Travel and accommodation are billed separately.',
          'Pre-wedding shoots can be booked on their own or with wedding coverage — see [packages and pricing](/wedding-photography-packages-bangalore) and [destination wedding photography](/destination-wedding-photographer).',
        ],
      },
    ],
    faqs: [
      { q: 'Have you done pre-wedding shoots in Paris?', a: 'Yes. Our team has photographed and filmed pre-wedding shoots in Paris, including the films of Manisha & Akarsh and Arjun & Shivangi.' },
      { q: 'How much does a pre-wedding shoot in Paris cost?', a: 'Paris shoots are quoted individually, based on shoot days, locations and team size. Travel and accommodation are billed separately. Send us your dates for a quote.' },
      { q: 'Do we need a visa for a pre-wedding shoot in Paris?', a: 'Indian passport holders need a Schengen visa to travel to France. Apply well ahead of your travel dates.' },
      { q: 'What is the best time of day to shoot at the Eiffel Tower?', a: 'Sunrise. The light is soft and the viewpoints are far less crowded than later in the day.' },
    ],
    schema: { type: 'Service', serviceType: 'Pre-wedding photography', areaServed: 'Paris' },
  },

  // 6b ────────────────────────────────────────────────────────────────────
  {
    path: '/pre-wedding-shoot-dubai',
    hub: 'locations',
    navLabel: 'Pre-Wedding Shoot in Dubai',
    primaryKeyword: 'pre wedding shoot in dubai',
    metaTitle: 'Pre-Wedding Shoot in Dubai from Bangalore | Shoot At Sight',
    metaDescription: 'Plan a pre-wedding shoot in Dubai with a Bengaluru studio that has shot there: the Burj Khalifa, the Dubai Frame and skyline sunsets. Best months and cost.',
    eyebrow: 'Destination pre-wedding shoot',
    h1: 'Pre-Wedding Shoot in Dubai',
    intro: [
      'Dubai gives a pre-wedding shoot a look that is bold and modern: glass towers, golden landmarks and skyline sunsets, a short flight from India.',
      'Our team has photographed and filmed pre-wedding shoots in Dubai, including [Srinidhi & Ramya](/portfolio/pre-wedding/srinidhi-and-ramya). Here is where we shoot, when to go and how it is priced.',
    ],
    hero: { src: `${DEST}/dubai-burj-khalifa.webp`, alt: 'A couple on a terrace with the Burj Khalifa rising behind them' },
    galleryTitle: 'From our Dubai shoots',
    gallery: [
      { src: `${DEST}/dubai-frame.webp`, caption: 'The Dubai Frame', alt: 'A couple walking towards the camera with the golden Dubai Frame behind' },
      { src: `${DEST}/dubai-sunset.webp`, caption: 'Dubai skyline at sunset', alt: 'A couple in silhouette under a white arch, with the Dubai skyline at sunset' },
    ],
    video: {
      src: `${MEDIA}/film-videos/srinidhi-ramya.mp4`,
      poster: `${MEDIA}/film-videos/srinidhi-ramya-poster.webp`,
      title: 'Srinidhi & Ramya — pre-wedding film, Dubai',
    },
    sections: [
      {
        heading: 'Where we shoot in Dubai',
        bullets: [
          'Downtown and the Burj Khalifa — terraces and promenades with the tower rising behind the couple',
          'The Dubai Frame — the golden frame makes a striking backdrop for walking shots',
          'Skyline viewpoints at sunset — silhouettes and warm light over the city',
          'The desert outside the city — dunes at sunrise or sunset, for couples who want a contrast to the skyline',
        ],
      },
      {
        heading: 'Best time for a Dubai pre-wedding shoot',
        paragraphs: [
          'November to March is the most comfortable time, with warm days and cooler evenings. From May to September it is very hot, so shoots are kept to the hour after sunrise and the hour before sunset.',
          'Golden hour suits Dubai in any month: the glass towers glow, and the heat is easier on the couple and on outfits.',
        ],
      },
      {
        heading: 'Planning a Dubai shoot from India',
        bullets: [
          'Most Indian passport holders need a UAE visa arranged before travel',
          'Some hotels, malls and landmarks need permission for professional shoots — we check this while planning',
          'Two or three outfits work well: one for the skyline, one for sunset, and Indian wear if you want it',
          'Light, breathable fabrics photograph well and are kinder in the heat',
        ],
      },
      {
        heading: 'Dubai pre-wedding shoot cost',
        paragraphs: [
          'Dubai shoots are quoted individually, based on shoot days, locations and team size. Travel and accommodation are billed separately.',
          'See all our [pre-wedding films](/films#pre-wedding), or [destination wedding photography](/destination-wedding-photographer) if your wedding is abroad too.',
        ],
      },
    ],
    faqs: [
      { q: 'Have you done pre-wedding shoots in Dubai?', a: 'Yes. Our team has photographed and filmed pre-wedding shoots in Dubai, including Srinidhi & Ramya, at the Burj Khalifa, the Dubai Frame and the skyline at sunset.' },
      { q: 'What is the best month for a pre-wedding shoot in Dubai?', a: 'November to March is the most comfortable. In the summer months we shoot only around sunrise and sunset because of the heat.' },
      { q: 'How much does a pre-wedding shoot in Dubai cost?', a: 'Dubai shoots are quoted individually, based on shoot days, locations and team size. Travel and accommodation are billed separately.' },
    ],
    schema: { type: 'Service', serviceType: 'Pre-wedding photography', areaServed: 'Dubai' },
  },

  // 6c ────────────────────────────────────────────────────────────────────
  {
    path: '/pre-wedding-shoot-europe',
    hub: 'locations',
    navLabel: 'Pre-Wedding Shoot in Europe',
    primaryKeyword: 'pre wedding shoot in europe',
    metaTitle: 'Pre-Wedding Shoot in Europe from Bangalore | Shoot At Sight',
    metaDescription: 'Pre-wedding shoots in Europe by a Bengaluru studio that has worked in France, Switzerland, Italy, the Netherlands and Belgium. Locations, seasons and visas.',
    eyebrow: 'Destination pre-wedding shoot',
    h1: 'Pre-Wedding Shoot in Europe',
    intro: [
      'Mountain meadows, canal villages and old city streets — Europe offers more variety for a pre-wedding shoot than almost anywhere, often within one trip.',
      'Our Bengaluru team has photographed and filmed in France, Switzerland, Italy, the Netherlands and Belgium. Here is how a European pre-wedding shoot works.',
    ],
    hero: { src: `${DEST}/canal-boat.webp`, alt: 'A couple in a red wooden boat on a narrow canal lined with hydrangeas in Giethoorn, the Netherlands' },
    galleryTitle: 'From our shoots in Europe',
    gallery: [
      { src: `${DEST}/alpine-meadow.webp`, caption: 'An alpine meadow', alt: 'A woman reading in a green mountain meadow with snow-capped peaks behind' },
      { src: `${DEST}/europe-street.webp`, caption: 'Old city streets', alt: 'A couple in long coats embracing on a quiet European street' },
      { src: `${DEST}/paris-sacre-coeur.webp`, caption: 'Montmartre, Paris', alt: 'A couple beside a vintage red car below the domes of Sacré-Cœur' },
      { src: `${DEST}/giethoorn-boat-above.webp`, caption: 'Giethoorn, the Netherlands', alt: 'Looking down on a couple sitting together in a red wooden boat on a Giethoorn canal' },
      { src: `${DEST}/giethoorn-boat.webp`, caption: 'Giethoorn, the Netherlands', alt: 'A couple in a red boat drifting past a green canal bank in Giethoorn' },
      { src: `${DEST}/giethoorn-cottage.webp`, caption: 'Giethoorn, the Netherlands', alt: 'A woman in a white dress outside a dark wooden cottage in Giethoorn' },
      { src: `${DEST}/brussels-street.webp`, caption: 'Brussels, Belgium', alt: 'A couple walking hand in hand down a Brussels street, with a basilica dome in the distance' },
      { src: `${DEST}/europe-street-walk.webp`, caption: 'Old city streets', alt: 'A couple in long coats walking hand in hand along a quiet European street corner' },
      { src: `${DEST}/europe-roses.webp`, caption: 'A rose garden', alt: 'A woman in a floral dress smiling among climbing pink roses' },
    ],
    video: {
      src: `${MEDIA}/film-videos/shweta-madhu.mp4`,
      poster: `${MEDIA}/film-videos/shweta-madhu-poster.webp`,
      title: 'Shweta & Madhu — pre-wedding film, Europe',
    },
    sections: [
      {
        heading: 'Where we have shot in Europe',
        bullets: [
          'France — Paris landmarks and streets; see [pre-wedding shoots in Paris](/pre-wedding-shoot-paris)',
          'Switzerland — alpine meadows, lakes and snow-capped peaks',
          'Italy — old towns, lakes and coastline',
          'The Netherlands — canal villages like Giethoorn, with boats and flower-lined waterways',
          'Belgium — Brussels and its historic old town',
        ],
      },
      {
        heading: 'Giethoorn, the Netherlands',
        paragraphs: [
          'Giethoorn is a small Dutch village with canals instead of streets, thatched cottages and wooden footbridges. It is one of the places we have shot pre-wedding photos in Europe, from small boats gliding past gardens and hydrangeas. Mornings are the quietest time, before the tourist boats come out.',
          'See the full set in [Shweta & Madhu’s pre-wedding shoot](/portfolio/pre-wedding/shweta-madhu), which also takes in a mountain valley, rose gardens and city streets.',
        ],
      },
      {
        heading: 'One trip, several countries',
        paragraphs: [
          'France, Switzerland, Italy, the Netherlands and Belgium are all in the Schengen area, so one Schengen visa covers them on a single trip. Many couples pair a city with a landscape — Paris with the Swiss Alps, or Brussels with a Dutch canal village — for two very different looks in one film.',
        ],
      },
      {
        heading: 'Best time for a pre-wedding shoot in Europe',
        bullets: [
          'Late spring to early autumn (May to September) — green meadows, long days and open mountain roads',
          'April and May — spring flowers in the Netherlands',
          'Winter — snow in the Alps and festive city streets, with shorter days and cold weather to plan for',
        ],
      },
      {
        heading: 'Cost and planning',
        paragraphs: [
          'European pre-wedding shoots are quoted individually, based on the countries, shoot days and team. Travel and accommodation are billed separately.',
          'Tell us the places you have in mind and we will help plan a route that fits the light and your dates. See all our [pre-wedding films](/films#pre-wedding) and [destination wedding photography](/destination-wedding-photographer).',
        ],
      },
    ],
    faqs: [
      { q: 'Which countries in Europe have you shot in?', a: 'Our team has photographed and filmed in France, Switzerland, Italy, the Netherlands and Belgium.' },
      { q: 'Can we shoot in more than one country on one trip?', a: 'Yes. France, Switzerland, Italy, the Netherlands and Belgium are all in the Schengen area, so one Schengen visa covers them, and we can plan a route across them.' },
      { q: 'How much does a pre-wedding shoot in Europe cost?', a: 'It is quoted individually, based on the countries, shoot days and team size. Travel and accommodation are billed separately.' },
    ],
    schema: { type: 'Service', serviceType: 'Pre-wedding photography', areaServed: ['France', 'Switzerland', 'Italy', 'Netherlands', 'Belgium'] },
  },

  // 7 ─────────────────────────────────────────────────────────────────────
  {
    path: '/drone-wedding-coverage',
    hub: 'services',
    navLabel: 'Drone & Aerial Wedding Coverage',
    primaryKeyword: 'drone wedding videography bangalore',
    metaTitle: 'Drone Wedding Videography in Bangalore | Shoot At Sight',
    metaDescription: 'Aerial wedding photography and drone videography in Bangalore, and what airport no-fly zones like HAL mean for your venue.',
    eyebrow: 'Aerial photography and film',
    h1: 'Drone and Aerial Wedding Coverage in Bangalore',
    intro: [
      'Aerial photography and drone videography show a wedding in the context of its venue — the scale of a mandap, a baraat arriving, the setting of an outdoor ceremony. Used well, a few aerial shots give a wedding film its sense of place.',
      'Drone coverage is planned as part of your [wedding photography](/wedding-photography-bangalore) or [wedding film](/wedding-films-bangalore), not as a separate shoot.',
    ],
    // No hero until the studio supplies its own aerial footage (see seo-handoff.md).
    sections: [
      {
        heading: 'Where you can fly a drone in Bangalore',
        paragraphs: [
          'Not everywhere. Under India’s Drone Rules, 2021, airspace is divided into green, yellow and red zones on the government’s Digital Sky airspace map, and drones must respect them.',
          'Bangalore has a lot of controlled airspace. Areas around HAL Airport, Kempegowda International Airport and the Yelahanka Air Force Station are restricted, and some government and defence areas in the city are no-fly zones. A venue that looks open can still sit inside restricted airspace.',
        ],
        bullets: [
          'We check your venue against the airspace map while planning',
          'The venue must also allow drones — some do not, whatever the airspace',
          'Weather and wind on the day can still rule out a flight',
          'If aerial coverage is not possible at your venue, we tell you plainly before you book it',
        ],
      },
      {
        heading: 'Aerial shots that work at weddings',
        bullets: [
          'Establishing shots of the venue and its surroundings',
          'Arrivals and processions seen from above',
          'Large group photographs that are hard to fit in from the ground',
          'Slow, cinematic movement that opens or closes a [wedding film](/wedding-films-bangalore)',
        ],
      },
      {
        heading: 'FPV drone shots',
        paragraphs: ['FPV (first-person-view) drones fly close and fast through spaces, giving a single unbroken, immersive shot. Because they fly near people and structures, they need careful safety planning and the venue’s agreement. Ask us whether FPV suits your venue.'],
      },
    ],
    faqs: [
      { q: 'Can you fly a drone at any wedding venue in Bangalore?', a: 'No. Many areas — including around HAL Airport, Kempegowda International Airport and Yelahanka Air Force Station — are restricted airspace. The venue must also permit drones, and weather can rule out a flight. We check this while planning.' },
      { q: 'Is drone coverage booked separately?', a: 'Aerial coverage is planned as part of your wedding photography or film, where the venue and airspace allow it.' },
    ],
    schema: { type: 'Service', serviceType: 'Aerial wedding videography', areaServed: 'Bengaluru' },
  },

  // 8 ─────────────────────────────────────────────────────────────────────
  {
    path: '/pre-wedding-photographer-bangalore',
    hub: 'services',
    navLabel: 'Pre-Wedding Photographer in Bangalore',
    primaryKeyword: 'pre wedding photographer in bangalore',
    metaTitle: 'Pre-Wedding Photographer in Bangalore | Shoot At Sight Weddings',
    metaDescription: 'Pre-wedding photographers in Bangalore: candid couple shoots and cinematic films, planned from location to finished photos. Standalone or with your wedding.',
    eyebrow: 'Pre-wedding photography',
    h1: 'Pre-Wedding Photographer in Bangalore',
    datePublished: '2026-12-21',
    intro: [
      'A pre-wedding shoot is a few unhurried hours with your partner and a photographer who makes it feel natural. At Shoot At Sight, a Bengaluru studio, we shoot couples candidly, in the same editorial style as our weddings, and can add a cinematic film.',
      'Here is how our pre-wedding shoots work, what shapes the price, and what to ask any photographer before you book. Still choosing a place? See our guide to [pre-wedding shoot locations in Bangalore](/pre-wedding-shoot-locations-bangalore).',
    ],
    video: {
      src: `${MEDIA}/film-videos/kiran-tejaswini.mp4`,
      poster: `${MEDIA}/film-videos/kiran-tejaswini-poster.webp`,
      title: 'Kiran & Tejaswini — pre-wedding film',
    },
    sections: [
      {
        heading: 'What is a pre-wedding shoot?',
        paragraphs: [
          'A pre-wedding shoot is a couple portrait session before the wedding. You choose a few places and outfits, and the photographer captures natural moments between you. The photos are often used for invitations, a welcome board or a wedding-day video. It is also a chance to get comfortable in front of the camera before the big day.',
        ],
      },
      {
        heading: 'How a pre-wedding shoot with us works',
        bullets: [
          '1. Tell us your ideas: the places, the mood and what you plan to wear. A mood board helps.',
          '2. We suggest locations and a time of day that suit the light and the look you want.',
          '3. We check permissions and plan the route, so the shoot stays relaxed.',
          '4. On the day, we guide lightly and let the moments happen, rather than stacking poses.',
          '5. You receive your edited photographs, and a film if you added one.',
        ],
      },
      {
        heading: 'Pre-wedding shoot styles',
        table: {
          head: ['Style', 'What it looks like', 'Good for'],
          rows: [
            ['Candid, story-led', 'Walking, laughing, quiet in-between moments', 'Couples who dislike posing'],
            ['Editorial', 'Styled outfits, strong light and composition', 'Traditional wear, palaces, heritage places'],
            ['Cinematic film', 'A short film with movement and music', 'Playing at the wedding or sharing with family'],
            ['Destination', 'A trip to Ooty, Paris, Dubai or Europe', 'Couples who want a different backdrop'],
          ],
        },
      },
      {
        heading: 'Where we shoot',
        paragraphs: [
          'In and around Bangalore we shoot at gardens, heritage places, lakes and hilltops; every place, with the best light for each, is in our [pre-wedding shoot locations guide](/pre-wedding-shoot-locations-bangalore). We also travel for pre-wedding shoots in [Ooty](/pre-wedding-shoot-ooty), [Paris](/pre-wedding-shoot-paris), [Dubai](/pre-wedding-shoot-dubai) and [Europe](/pre-wedding-shoot-europe). Closer to home, we filmed Abhishek & Ashitha’s pre-wedding at Lalitha Mahal in Mysore.',
        ],
      },
      {
        heading: 'How much does a pre-wedding shoot cost in Bangalore?',
        paragraphs: [
          'Pre-wedding shoots are quoted individually. The price depends on the number of locations and shoot days, the permissions involved, whether you add a film, and the size of the team. Travel and accommodation are billed separately for shoots outside Bangalore.',
          'You can book a pre-wedding shoot on its own or add it to wedding coverage. Our wedding packages start at ' + PRICE_DAY + ' for a one-day wedding; see [packages and pricing](/wedding-photography-packages-bangalore) to compare. Send us your dates and ideas, and we will reply with a quote.',
        ],
      },
      {
        heading: 'Questions to ask a pre-wedding photographer',
        bullets: [
          'Can I see a full pre-wedding gallery, not only highlights?',
          'Who will actually shoot our session?',
          'Who handles location permissions, and are the fees included in the quote?',
          'How many edited photos will we get, and when?',
          'Is a film included, or priced separately?',
          'What happens if the weather changes the plan?',
        ],
      },
      {
        heading: 'Tips for a relaxed shoot',
        bullets: [
          'Choose outfits you can move in, and bring one backup for each look',
          'Aim for early morning or late afternoon, when the light is softest',
          'Pick a place that means something to you, not just a popular one',
          'Do not over-plan poses; a short walk-and-talk usually gives the best frames',
        ],
      },
      {
        heading: 'See our work',
        paragraphs: [
          'Browse the [pre-wedding portfolio](/portfolio/pre-wedding), or the full sessions of [Shweta & Madhu in Europe](/portfolio/pre-wedding/shweta-madhu) and [Srinidhi & Ramya in Dubai](/portfolio/pre-wedding/srinidhi-and-ramya). For ideas on styling, read our guide to [designing a pre-wedding moodboard](/blog/behind-the-lens-designing-your-pre-wedding-moodboard).',
        ],
      },
    ],
    galleryTitle: 'From our pre-wedding shoots abroad',
    gallery: [
      { src: `${DEST}/dubai-frame.webp`, caption: 'The Dubai Frame', alt: 'A couple walking towards the camera with the golden Dubai Frame behind' },
      { src: `${DEST}/giethoorn-boat-above.webp`, caption: 'Giethoorn, the Netherlands', alt: 'Looking down on a couple sitting together in a red wooden boat on a Giethoorn canal' },
      { src: `${DEST}/paris-louvre.webp`, caption: 'The Louvre, Paris', alt: 'Bride in a lace gown and groom in a black suit in front of the Louvre glass pyramid' },
    ],
    faqs: [
      { q: 'How much does a pre-wedding shoot cost in Bangalore?', a: 'Pre-wedding shoots are quoted individually, based on locations, shoot days, permissions, whether a film is added and team size. Travel and accommodation outside Bangalore are billed separately. Send us your dates and ideas for a quote.' },
      { q: 'Can we book a pre-wedding shoot without wedding coverage?', a: 'Yes. Pre-wedding sessions can be booked on their own or added to wedding coverage.' },
      { q: 'Do you also make pre-wedding films?', a: 'Yes. A cinematic pre-wedding film can be added to the photo shoot. You can watch examples on our [films page](/films#pre-wedding).' },
      { q: 'What is the best time of day for a pre-wedding shoot in Bangalore?', a: 'Early morning, for soft light and fewer people. For sunrise places such as Nandi Hills, plan to leave before dawn; for lakes and open grassland, the hour before sunset works well.' },
      { q: 'Which places do you shoot at near Bangalore?', a: 'Lalbagh, Cubbon Park, Bangalore Palace, Nandi Hills, Hesaraghatta, Manchanabele Dam and more. See the full list in our [pre-wedding shoot locations guide](/pre-wedding-shoot-locations-bangalore).' },
      { q: 'Do you travel outside Bangalore for pre-wedding shoots?', a: 'Yes. We have shot pre-wedding sessions in Ooty, Paris, Dubai and across Europe. Travel and accommodation are billed separately.' },
      { q: 'What should we wear for a pre-wedding shoot?', a: 'Pick outfits you feel comfortable moving in, with one backup for each look. We help plan colours and layers for the place, for example warm layers for Ooty.' },
    ],
    schema: { type: 'Service', serviceType: 'Pre-wedding photography', areaServed: 'Bengaluru' },
  },
  {
    path: '/wedding-photography-packages-bangalore',
    hub: 'services',
    navLabel: 'Packages & Pricing',
    primaryKeyword: 'wedding photography packages bangalore',
    metaTitle: 'Wedding Photography Packages & Cost in Bangalore 2026 | Shoot At Sight',
    metaDescription: `Compare 3 wedding photography packages in Bangalore: ${PRICE_DAY} for one day, ${PRICE_VALUE} and ${PRICE}. Edited photos, raw images, a film and a reel included.`,
    eyebrow: 'Packages and pricing',
    h1: 'Wedding Photography Packages and Cost in Bangalore',
    intro: [
      `We have three wedding photography packages in Bangalore: ${PACKAGE_PRICES}. Each one includes edited photos, all the raw images, a cinematic film and a reel.`,
      'Here is exactly what each package includes, what changes the price, and how booking and payment work — so there are no surprises.',
    ],
    hero: { src: img.aish4, alt: 'The groom in a velvet tuxedo jacket, seated against heavy curtains' },
    sections: [
      {
        heading: 'Wedding photography cost in Bangalore, at a glance',
        paragraphs: [`Shoot At Sight packages cost ${PACKAGE_PRICES}. All three include colour-corrected photos, all the raw images, a cinematic film of about 5–7 minutes and a reel. A printed album is not included and is charged separately. The final price depends on the number of events, hours of coverage, team size and add-ons. Payment is 30% at booking, 60% on the event day and 10% before the raw images are delivered.`],
      },
      {
        heading: 'Compare our three wedding packages',
        table: {
          head: ['', `One day: ${PRICE_DAY}`, `Affordable: ${PRICE_VALUE}`, `Main: ${PRICE}`],
          rows: [
            ['Best for', 'A wedding held on a single day', 'Couples working to a lower budget', 'A muhurtham and reception, with the full team'],
            ['Coverage', 'One full day, 7–8 hours', '2 days: the muhurtham and the reception', '2 days: the muhurtham and the reception'],
            ['Team', '1 photographer and 1 videographer', 'Confirmed in your quote', '2 photographers, 2 videographers and 1 director'],
            ['Edited photos', '800, as in the main package', '400–800', '800'],
            ['First photos', '150 of the 800 in 5–6 working days', 'Best 80 in 5–6 working days', '150 of the 800 in 5–6 working days'],
            ['Raw images', 'All of them', 'All of them, from every event covered', 'All of them'],
            ['Film and reel', 'One cinematic film (5–7 minutes) and one reel', 'One cinematic film (5–7 minutes) and one reel', 'One cinematic film (5–7 minutes) and one reel'],
            ['Delivery', 'Within 45–50 days', 'All edited photos in 15–20 working days; film and reel within 45–50 days', 'Within 45–50 days'],
            ['You provide', '—', 'A 1 TB SSD, given to the team during the wedding', '—'],
            ['Album', 'Extra charge', 'Extra charge', 'Extra charge'],
          ],
        },
      },
      {
        heading: 'How wedding photography is priced in Bangalore (2026)',
        paragraphs: [
          'Wedding photography prices in Bangalore vary a lot, mostly because studios quote in different ways. Before comparing numbers, check which kind of quote you are looking at:',
        ],
        table: {
          head: ['Type of quote', 'What it usually covers', 'What to check'],
          rows: [
            ['Per day, photography only', 'One photographer or a small team for a single event day', 'How many days your wedding needs in total, and whether a second shooter costs extra'],
            ['Per day, photo + video', 'A photographer and a videographer for one day', 'Whether a cinematic film edit is included or only raw or basic footage'],
            ['Full wedding package', 'All events over two or three days, a team, edited photos, and often a film', 'Which events and hours are included, delivery times and the payment schedule'],
            ['Shoot At Sight packages', `${PRICE_DAY} for one day, or ${PRICE_VALUE} and ${PRICE} for 2 days, each with edited photos, raw images, a cinematic film and a reel`, 'An album, extra events, a pre-wedding shoot and drone coverage can be added; travel outside Bengaluru is extra'],
          ],
        },
      },
      {
        heading: 'Per-day rates vs a wedding package',
        paragraphs: [
          'A low per-day rate can end up costing more once every event is added. A three-day South Indian wedding needs three days of coverage before a film, albums or travel are added. Multiply the day rate by the days you need, then compare that total with a package price.',
          'Also check what each quote leaves out: second shooters, the cinematic film edit, the number of edited photographs, and the unedited images are the items most often charged as extras.',
        ],
      },
      {
        heading: `Main wedding package — ${PRICE}`,
        paragraphs: ['Our most complete package. One team covers your muhurtham and reception, with photos, a film and a reel included:'],
        table: {
          head: ['Included', 'Details'],
          rows: [
            ['Coverage', '2 days: the muhurtham and the reception'],
            ['Team of 5', '2 photographers, 2 videographers and 1 director'],
            ['Edited photos', '800 colour-corrected images in total'],
            ['First photos', 'The first 150 of those 800 arrive in 5 to 6 working days'],
            ['Raw images', 'All of them, with no limit on the number'],
            ['Films', 'One cinematic film of about 5–7 minutes and one reel'],
            ['Online gallery', 'Easy to browse, with photo recognition so guests can quickly find their own pictures'],
            ['Delivery', 'All photos, the film and the reel within 45 to 50 days'],
            ['Album', 'Not included; available at an extra charge'],
          ],
        },
      },
      {
        heading: `Affordable wedding package — ${PRICE_VALUE}`,
        paragraphs: ['The same 2 days of coverage as the main package, the muhurtham and the reception, with a smaller set of deliverables for a lower budget:'],
        bullets: [
          'Unlimited raw images from every event covered',
          'The best 80 colour-corrected photos in 5–6 working days',
          'The complete set of 400–800 colour-corrected photos in 15–20 working days',
          'One reel and one cinematic film of the overall wedding, within 45–50 days',
          'You provide a 1 TB SSD, given to our team during the wedding',
        ],
      },
      {
        heading: `One-day wedding package — ${PRICE_DAY}`,
        paragraphs: ['For weddings held on a single day. You get 7–8 hours of coverage by one photographer and one videographer, and the same deliverables as the main package: 800 colour-corrected photos (the first 150 in 5–6 working days), all the raw images, one cinematic film and one reel, within 45–50 days.'],
      },
      {
        heading: 'What affects the price',
        bullets: [
          'The number of events you want covered (for example haldi, mehendi, sangeet, wedding and reception)',
          'Hours of coverage for each event',
          'Team size, including additional photographers for larger weddings',
          'Add-ons: an album, [aerial coverage](/drone-wedding-coverage) or a [pre-wedding shoot](/pre-wedding-photographer-bangalore)',
          'Travel and accommodation for weddings outside Bengaluru, billed separately — see [destination weddings](/destination-wedding-photographer)',
        ],
      },
      {
        heading: 'What a typical Bangalore wedding needs',
        paragraphs: [
          'Most weddings we photograph in Bangalore run over two or three days. A common plan looks like this:',
        ],
        bullets: [
          'Day 1: haldi and mehendi, often at home or a smaller venue',
          'Day 2: sangeet or reception in the evening',
          'Day 3: the muhurtham and wedding ceremony, often starting early in the morning',
        ],
      },
      {
        heading: 'More events, more coverage',
        paragraphs: [
          'Each extra event adds hours and sometimes another photographer, which is why two weddings on the same date can have very different quotes. If you are working to a budget, tell us which moments matter most and we will suggest where full coverage is worth it and where a shorter visit is enough.',
        ],
      },
      {
        heading: 'How to compare wedding photography quotes',
        paragraphs: ['Quotes are only comparable when they cover the same things. Before you choose, check the list below; for the full checklist, see [how to choose a wedding photographer in Bangalore](/how-to-choose-wedding-photographer-bangalore).'],
        bullets: [
          'How many photographers and videographers will be there, and for how many hours',
          'Which events are covered, and whether travel between venues is included',
          'How many edited photographs you get, and whether you also receive the unedited images',
          'Delivery times: our main package takes 45 to 50 days, with the first 150 photos in 5 to 6 working days',
          'Whether a film, an album or drone footage is included or extra',
          'The payment schedule, and what happens if a date changes',
          'Recent full weddings, not just highlights: see our [wedding portfolio](/portfolio/wedding) and [films](/films)',
        ],
      },
      {
        heading: 'How booking and payment work',
        table: {
          head: ['Stage', 'Payment'],
          rows: [
            ['Booking (with signed contract)', '30% of the total package'],
            ['Event day', '60%'],
            ['Before raw images are delivered', 'Final 10%'],
          ],
        },
      },
      {
        heading: 'Getting a quote',
        paragraphs: ['Send us your dates, venues, the events you want covered and any films or sessions you are considering through our [contact page](/contact), and we will reply with availability and a quote. For the October–February season, get in touch 9–12 months ahead.'],
      },
    ],
    faqs: [
      { q: 'How much does wedding photography cost in Bangalore?', a: `Our packages cost ${PACKAGE_PRICES}. Other studios may quote per day or per package, so compare the total for all your events, not a single day rate. The final price depends on the number of events, hours of coverage, team size, add-ons and any travel.` },
      { q: 'Is it cheaper to pay per day or book a package?', a: `For a one-day wedding, one day of coverage is usually enough; our one-day package is ${PRICE_DAY}. For a two- or three-day wedding, add up every day plus the film and any extras; a package often costs the same or less and keeps one team across all events.` },
      { q: 'How do we confirm our booking?', a: 'With a signed contract and an initial payment of 30% of the total package. The remaining 60% is paid on the event day and the final 10% before the raw images are delivered.' },
      { q: 'Is a wedding film included?', a: 'Yes. All three packages include one cinematic film, about 5–7 minutes long, and one reel. Films can also be booked on their own.' },
      { q: 'How many edited photos do we get?', a: `The main and one-day packages include 800 colour-corrected images in total; the first 150 of those arrive in 5 to 6 working days. The ${PRICE_VALUE} package includes 400–800. You also receive all the raw images.` },
      { q: 'Is a wedding album included?', a: 'No. An album is not part of the package price and is charged separately. Ask for it when you request your quote.' },
      { q: 'What is the most affordable wedding package?', a: `For a single day, the one-day package is ${PRICE_DAY} for 7–8 hours. For a 2-day wedding on a lower budget, the ${PRICE_VALUE} package includes 400–800 edited photos, all the raw images, a cinematic film and a reel.` },
      { q: 'Are travel costs included?', a: 'No. For weddings outside Bengaluru, travel and accommodation are billed separately based on the location.' },
      { q: 'Why do wedding photography prices in Bangalore vary so much?', a: 'Quotes differ mainly in team size, hours of coverage, the number of events, and what is delivered: a film, albums or unedited images. Compare what each quote actually includes, not just the total.' },
      { q: 'Can we book a pre-wedding shoot with our wedding package?', a: 'Yes. A [pre-wedding shoot](/pre-wedding-photographer-bangalore) can be added to your wedding package or booked on its own.' },
      { q: 'How far in advance should we book?', a: 'For weddings between October and February, the busiest season, get in touch 9–12 months ahead. For other months, a few months is often enough, but popular dates fill early.' },
      { q: 'When will we receive our photos and film?', a: `In the main and one-day packages, the first 150 photos arrive in 5 to 6 working days, and all photos, the film and the reel within 45 to 50 days. In the ${PRICE_VALUE} package, the best 80 photos arrive in 5 to 6 working days and the complete edited set in 15 to 20 working days.` },
    ],
    schema: { type: 'Service', serviceType: 'Wedding photography', areaServed: 'Bengaluru', packages: [
      { name: 'One-day wedding package', price: 75000 },
      { name: 'Affordable wedding package', price: 130000 },
      { name: 'Main wedding package', price: 170000 },
    ] },
  },
  {
    path: '/how-to-choose-wedding-photographer-bangalore',
    hub: 'services',
    navLabel: 'How to Choose a Wedding Photographer',
    primaryKeyword: 'how to choose a wedding photographer in bangalore',
    metaTitle: 'How to Choose a Wedding Photographer in Bangalore | Shoot At Sight',
    metaDescription: 'A 7-step guide to choosing a wedding photographer in Bangalore: style, budget, full galleries, reviews, questions to ask, the contract and when to book.',
    eyebrow: 'Guide',
    h1: 'How to Choose a Wedding Photographer in Bangalore',
    intro: [
      'Choosing a wedding photographer in Bangalore comes down to seven checks: decide the style you want, count your events before comparing prices, look at full wedding galleries, read recent reviews, ask the right questions, get the deliverables in writing, and book early enough for your date.',
      'This guide walks through each step, with the questions we suggest asking any studio — including us — and the warning signs worth noticing before you pay an advance.',
    ],
    hero: { src: img.aishHero, alt: 'Aishwarya and Akshay holding hands on stage at their wedding reception, with cold sparklers either side' },
    datePublished: '2026-12-15',
    sections: [
      {
        heading: 'The short answer: 7 steps',
        bullets: [
          'Pick a style: candid, traditional, editorial or a mix, and whether you also want a film',
          'Count your events and days, then compare total prices, not day rates',
          'Ask for two or three complete wedding galleries, not just highlights',
          'Read recent reviews on Google and wedding directories, and look for detail',
          'Call or meet the photographer who will actually shoot your wedding',
          'Get the team size, hours, deliverables, delivery times and payment schedule in writing',
          'Book 9–12 months ahead for an October–February wedding',
        ],
      },
      {
        heading: '1. Decide the style you want',
        paragraphs: [
          'Most Bangalore studios offer more than one style, but each has a strength. Know which one matters most to you before you compare portfolios:',
        ],
        table: {
          head: ['Style', 'What it looks like', 'Best for'],
          rows: [
            ['Candid', 'Unposed moments: reactions, laughter, family interactions', 'Couples who want the day as it felt, not as it was arranged'],
            ['Traditional', 'Posed family groups and every ritual covered in order', 'Families who want a complete record of the ceremonies and every guest'],
            ['Editorial', 'Composed, magazine-style portraits with careful light', 'Couples who want a few striking portraits of themselves'],
            ['Cinematic film', 'A short, edited film with music, plus a longer film of the day', 'Couples who want to relive the sound and movement of the day'],
          ],
        },
      },
      {
        heading: '2. Count your events before you compare prices',
        paragraphs: [
          'A South Indian wedding in Bangalore often runs over two or three days: haldi and mehendi, a sangeet or reception, then the muhurtham, which can start early in the morning. Some studios quote per day and others quote a package for the whole wedding, so list every event and its hours first, then compare the total.',
          'Check what each quote leaves out: a second shooter, the cinematic film edit, the number of edited photographs, the unedited images and travel are the items most often charged as extras. Our own [packages and pricing](/wedding-photography-packages-bangalore) page shows what we include.',
        ],
      },
      {
        heading: '3. Look at complete weddings, not just highlights',
        paragraphs: [
          'Any photographer can show twenty great frames. A full gallery shows whether they are consistent through the whole day: the dim mandap, the crowded reception, the family photos, the moments between rituals. Ask for two or three complete weddings similar to yours in size and venue. You can see full weddings in our [wedding portfolio](/portfolio/wedding) and full films on our [films page](/films).',
        ],
      },
      {
        heading: '4. Read reviews the right way',
        bullets: [
          'Look for reviews from the last year or two, on Google and on wedding directories',
          'Specific reviews that name the event, the team or the delivery time are more useful than "great work!"',
          'Notice how the studio replies to a less-than-perfect review',
          'Ask the studio for a recent couple you can speak to',
        ],
      },
      {
        heading: '5. Questions to ask before you book',
        bullets: [
          'Who exactly will photograph our wedding, and can we speak to them before booking?',
          'How many photographers and videographers will there be, and for how many hours each day?',
          'Have you shot at our venue or a similar one? How do you handle low light at evening events?',
          'How many edited photographs do we receive, and do we also get the unedited images?',
          'When will we receive the photos, the highlight film and the full film?',
          'What is the payment schedule, and what happens if our date changes?',
          'Is travel between venues, or outside Bangalore, included?',
        ],
      },
      {
        heading: '6. Get the details in writing',
        paragraphs: ['A clear contract protects both sides. Before you pay an advance, make sure it states:'],
        table: {
          head: ['Item', 'What to confirm'],
          rows: [
            ['Team', 'Number of photographers and videographers, and who the lead is'],
            ['Coverage', 'Every event, date, venue and the hours for each'],
            ['Deliverables', 'Number of edited photos, unedited images, films, albums and how you receive them'],
            ['Delivery times', 'A date or number of weeks for photos and for each film'],
            ['Payment', 'The advance, when the rest is due, and the cancellation or date-change terms'],
            ['Extras', 'Travel, accommodation, drone coverage and anything else billed separately'],
          ],
        },
      },
      {
        heading: '7. Book at the right time',
        paragraphs: [
          'October to February is the busiest wedding season in Bangalore, and popular photographers fill those dates first. For a wedding in that season, start talking to studios 9–12 months ahead. For other months, a few months is often enough, though auspicious muhurtham dates fill early all year.',
        ],
      },
      {
        heading: 'Things to check for a Bangalore wedding',
        bullets: [
          'Travel time between venues: Bangalore traffic can turn a 10 km move into an hour, so plan the team around it',
          'Early muhurtham timings: confirm the team arrives in time for preparation, not just the ceremony',
          'Venue rules: some venues restrict flash, tripods or drones, so ask the venue and the photographer early — see [drone wedding coverage](/drone-wedding-coverage)',
          'A pre-wedding shoot: it is also a good trial run with your photographer — see [pre-wedding shoot locations in Bangalore](/pre-wedding-shoot-locations-bangalore)',
        ],
      },
      {
        heading: 'Warning signs',
        bullets: [
          'Only a highlight reel or a handful of photos, and no full galleries',
          'Vague answers about who will shoot or how many people are on the team',
          'No written contract, or no delivery time in writing',
          'A very low day rate that grows once every event, film and extra is added',
          'Pressure to pay a large advance immediately to "hold the date"',
        ],
      },
      {
        heading: 'How we work at Shoot At Sight',
        paragraphs: [
          `Shoot At Sight Weddings is a Bengaluru studio that has photographed 250+ weddings and holds a 5.0 rating from 83 reviews on WedMeGood. Our packages cost ${PACKAGE_PRICES}. The main package has two photographers, two videographers and a director. Payment is 30% at booking, 60% on the event day and 10% before the raw images are delivered. Photos, the film and the reel are delivered within 45 to 50 days. Send us your dates and venues on the [contact page](/contact) and we will reply with availability and a quote.`,
        ],
      },
    ],
    faqs: [
      { q: 'How do I choose a wedding photographer in Bangalore?', a: 'Decide the style you want, count your events and compare total prices, look at complete wedding galleries, read recent detailed reviews, ask who will actually shoot and what you will receive, get it in writing, and book 9–12 months ahead for an October–February wedding.' },
      { q: 'What should I ask a wedding photographer before booking?', a: 'Who will shoot your wedding, how many photographers and videographers there will be and for how long, how many edited photos you get and whether you receive the unedited images, the delivery times, the payment schedule, and whether travel is included.' },
      { q: 'How far in advance should I book a wedding photographer in Bangalore?', a: 'For weddings between October and February, the busiest season, book 9–12 months ahead. For other months a few months is often enough, though popular muhurtham dates fill early.' },
      { q: 'Should I choose candid or traditional wedding photography?', a: 'Candid captures unposed moments and emotion; traditional covers every ritual and posed family groups. Many couples book a mix, so ask how a studio balances the two on the day.' },
      { q: 'Why do wedding photography quotes in Bangalore vary so much?', a: 'Studios quote differently (per day or per package) and include different things: team size, hours, films, albums and unedited images. List your events and compare the total for the same deliverables.' },
      { q: 'How much does Shoot At Sight charge?', a: `Our packages cost ${PACKAGE_PRICES}. The main package has two photographers, two videographers and a director. The final quote depends on the events, hours, team size and add-ons.` },
    ],
    schema: { type: 'Article' },
  },
];

export const landingPageByPath = Object.fromEntries(landingPages.map(page => [page.path, page]));
