const ContentPage = require('../models/ContentPage');
const { validateSeo } = require('./seoFields');

// Google titles and descriptions for the starter pages: keyword first, then
// a reason to click (price, rating, delivery). Admin edits override these.
const SEARCH_SNIPPETS = {
  'service/wedding-photography': {
    metaTitle: 'Wedding Photography Services in Bangalore | Shoot At Sight',
    metaDescription: 'Candid and editorial wedding photography for every ritual, from haldi to reception. Edited photos, raw images, a film and a reel, from ₹75,000 for one day.',
  },
  'service/cinematic-wedding-films': {
    metaTitle: 'Cinematic Wedding Film Services | Shoot At Sight',
    metaDescription: 'Cinematic wedding films of about 5–7 minutes plus a reel, included in our wedding packages or booked on their own. Watch real films from our couples.',
  },
  'service/pre-wedding-photography': {
    metaTitle: 'Pre-Wedding Shoot in Bangalore: Photos & Films | Shoot At Sight',
    metaDescription: 'Pre-wedding photos and films in Bangalore, from Cubbon Park to Nandi Hills, plus Ooty, Mysore, Paris and Dubai. Book on its own or with your wedding.',
  },
  'service/drone-aerial-coverage': {
    metaTitle: 'Drone & Aerial Wedding Coverage | Shoot At Sight',
    metaDescription: 'Aerial wedding photos and drone video that show your venue from above. We check no-fly zones and venue rules while planning. From a Bangalore studio.',
  },
  'location/bangalore': {
    metaTitle: 'Bangalore Weddings We Have Photographed | Shoot At Sight',
    metaDescription: "Weddings we have photographed in Bangalore, including Raghu Dixit & Varijashree's, plus pre-wedding films and portraits from around the city.",
  },
};

// Initial pages describe existing offerings only. Database entries override these,
// including drafts, so unpublishing a starter page never resurrects its fallback.
const defaults = [
  { kind: 'service', slug: 'wedding-photography', title: 'Wedding Photography', body: [
    'Our wedding photography follows the people, rituals and quiet in-between moments of your celebration as they happen, alongside the portraits and family photographs you want to keep. We are a Bengaluru studio, and most of the weddings we photograph are in and around Bangalore. For our approach, reviews and recent Bangalore weddings, see [candid wedding photographers in Bangalore](/wedding-photography-bangalore).',
    '## Every event, start to finish',
    '- Haldi and mehendi, often at home or a smaller venue\n- Sangeet and reception evenings\n- The muhurtham and wedding ceremony, including early-morning rituals\n- Getting ready, family portraits and the couple portraits in between',
    '## What the main package includes',
    '- Two photographers, two videographers and a director, covering the muhurtham and the reception over 2 days\n- 800 colour-corrected photos, all the raw images, a cinematic film and a reel; an album is an extra charge\n- Additional photographers for larger weddings, on request\n- A refined, timeless edit with true-to-life skin tones, not heavy filters\n- A private online gallery with full-resolution downloads you can share with family\n- The first 150 of the 800 photos in 5 to 6 working days, and everything within 45 to 50 days',
    '## Candid and editorial',
    'Ceremonies and family moments are photographed candidly, without staging. For couple portraits we can also work in a styled, fashion-led way; see [editorial wedding photography](/editorial-wedding-photography-bangalore). Browse complete weddings in our [wedding portfolio](/portfolio/wedding), including [Raghu Dixit & Varijashree](/portfolio/wedding/raghudixith-varijashree) and [Aishwarya & Akshay](/portfolio/wedding/aishwarya-and-akshay).',
    '## How booking works',
    '- Tell us your dates, venues and the events you want photographed\n- We suggest the coverage and team size for your wedding and send a quote\n- Before the wedding, we plan the timeline and your must-have family photographs with you\n- After the wedding, your photos, film and reel arrive within 45 to 50 days',
    '## Add films, drone and a pre-wedding shoot',
    'Add a [cinematic wedding film](/wedding-films-bangalore), [drone coverage](/drone-wedding-coverage) where the venue allows it, or a [pre-wedding shoot in Bangalore](/pre-wedding-photographer-bangalore). We also travel for [destination weddings](/destination-wedding-photographer).',
    '## Price',
    'Our packages cost ₹75,000 for a one-day wedding, ₹1.3 lakh for our more affordable 2-day package and ₹1.7 lakh for our main 2-day package. The final quote depends on the number of events, hours of coverage and team size; see [wedding photography packages and cost in Bangalore](/wedding-photography-packages-bangalore), or [contact us](/contact) with your dates.',
  ].join('\n\n'), faqs: [
    { q: 'Which wedding events do you photograph?', a: 'All of them, if you want: haldi, mehendi, sangeet, the wedding ceremony and the reception. You choose which events to cover, and the quote is built around them.' },
    { q: 'How many photographers will be at our wedding?', a: 'Our main wedding package includes two photographers, two videographers and a director. The one-day package has one photographer and one videographer. Additional photographers can be added for larger weddings.' },
    { q: 'How long until we get our wedding photos?', a: 'In our main package, the first 150 of your 800 photos arrive in 5 to 6 working days and everything within 45 to 50 days, through a private online gallery with full-resolution downloads.' },
    { q: 'How much does wedding photography cost?', a: 'Our packages cost ₹75,000 for a one-day wedding, ₹1.3 lakh for our more affordable 2-day package and ₹1.7 lakh for our main 2-day package. The final price depends on the number of events, hours of coverage, team size and add-ons.' },
    { q: 'Do you photograph weddings outside Bangalore?', a: 'Yes. Most of our weddings are in and around Bangalore, and we also travel across India and abroad; travel and stay are billed separately.' },
  ] },
  { kind: 'service', slug: 'cinematic-wedding-films', title: 'Cinematic Wedding Films', body: [
    'A wedding film keeps what photographs cannot: voices, music, movement and the way people react to one another. We film with the same documentary eye we bring to photography, then edit for story rather than a checklist of events. For our wedding videography in Bangalore and example films, see [cinematic wedding films in Bangalore](/wedding-films-bangalore).',
    '## Film options',
    '- Cinematic wedding film: about 5–7 minutes, delivered within 45–50 days\n- Reel: a short edit made for sharing, delivered within 45–50 days\n- Full-length documentary film: on request, with timing confirmed in your quote\n- Films are shared through a private streaming link',
    '## Story first',
    'Not every wedding film should run in order from morning to night. Some open on the vows or a speech and move back and forth through the day to build towards it; others are best told in sequence. We decide the structure with you once we know your events and what matters most to you.',
    '## Watch real films',
    'See wedding and pre-wedding films from our couples on the [films page](/films).',
    '## Film with photography, or on its own',
    'Every [wedding photography](/wedding-photography-bangalore) package includes one cinematic film and one reel, and films can also be booked on their own. Add [drone coverage](/drone-wedding-coverage) for aerial shots of your venue where the airspace and venue allow it. Packages start at ₹75,000 for a one-day wedding; see [wedding photography packages and cost in Bangalore](/wedding-photography-packages-bangalore).',
  ].join('\n\n'), faqs: [
    { q: 'How long is a cinematic wedding film?', a: 'Our cinematic wedding films run about 5–7 minutes. A longer documentary film can be discussed on request.' },
    { q: 'When will our wedding film be ready?', a: 'Within 45–50 days, together with the rest of your package.' },
    { q: 'Can we book a wedding film without photography?', a: 'Yes. A film and a reel are part of every wedding package, and films can also be booked as a standalone service.' },
  ] },
  { kind: 'service', slug: 'pre-wedding-photography', title: 'Pre-Wedding Shoot in Bangalore', body: [
    'A pre-wedding shoot is a relaxed session for the two of you before the wedding: photos, a short film, or both. We are a Bengaluru studio, so most of our pre-wedding shoots happen in and around Bangalore, and we also travel to Mysore, Ooty and abroad.',
    '## Where we shoot in Bangalore',
    '- City gardens and heritage: Cubbon Park, Lalbagh and Bangalore Palace\n- Sunrise and hills: Nandi Hills, Skandagiri and Ramanagara\n- Water and open land: Hesaraghatta, Manchanabele Dam and Muthyala Maduvu\n- Private and quiet: farmhouses and resorts on the outskirts',
    'Our guide to [12 pre-wedding shoot locations in Bangalore](/pre-wedding-shoot-locations-bangalore) covers the look, best light, distance and permissions for each place.',
    '## Outside Bangalore and abroad',
    '- [Ooty](/pre-wedding-shoot-ooty): tea estates, pine forests and mist\n- Mysore: Abhishek & Ashitha\'s pre-wedding film was shot at Lalitha Mahal\n- Abroad: [Paris](/pre-wedding-shoot-paris), [Dubai](/pre-wedding-shoot-dubai) and [Europe](/pre-wedding-shoot-europe)',
    '## Photos and films',
    'We photograph and film pre-wedding shoots. Watch real couples, including Kiran & Tejaswini and Keerthana & Shashank in Bangalore, on our [pre-wedding films](/films#pre-wedding) page, or browse the [pre-wedding photo portfolio](/portfolio/pre-wedding).',
    '## How it works',
    '- You tell us your ideas, the mood you want and your dates\n- We suggest a location and time of day that suit the light and your outfits\n- We check the permissions and fees for the place you choose\n- On the day, we guide you so the photos feel natural, not posed',
    '## Price',
    'A pre-wedding shoot can be booked on its own or added to your wedding package. Wedding packages start at ₹75,000 for a one-day wedding; see [wedding photography packages and cost in Bangalore](/wedding-photography-packages-bangalore). For a pre-wedding quote, [contact us](/contact) with your dates and location ideas.',
  ].join('\n\n'), faqs: [
    { q: 'What are the best places for a pre-wedding shoot in Bangalore?', a: 'In the city, Cubbon Park, Lalbagh and Bangalore Palace. Within an hour or two: Nandi Hills and Skandagiri for sunrise, Hesaraghatta and Manchanabele Dam for sunset, and Ramanagara for rugged granite hills.' },
    { q: 'Can we book a pre-wedding shoot without wedding coverage?', a: 'Yes. A pre-wedding shoot can be booked on its own or added to your wedding package.' },
    { q: 'Do you make pre-wedding films as well as photos?', a: 'Yes. We shoot pre-wedding photos, short pre-wedding films and save-the-date videos, on their own or together.' },
    { q: 'Do you travel for pre-wedding shoots?', a: 'Yes. Besides Bangalore, we have shot pre-wedding sessions in Mysore, Paris, Dubai and Europe, and we travel to places like Ooty.' },
    { q: 'What is the best time for a pre-wedding shoot in Bangalore?', a: 'Early morning or the hour before sunset, for soft light and fewer people. October to February is the most popular season, with cool mornings and clear skies.' },
  ] },
  { kind: 'service', slug: 'drone-aerial-coverage', title: 'Drone and Aerial Coverage', body: [
    'Aerial photography and drone video show a celebration in the context of its venue: the scale of a mandap, a baraat arriving, the setting of an outdoor ceremony. A few aerial shots give a wedding film its sense of place.',
    '## Shots that work at weddings',
    '- Establishing shots of the venue and its surroundings\n- Arrivals and processions seen from above\n- Large group photographs that are hard to fit in from the ground\n- Slow, cinematic movement that opens or closes a [wedding film](/services/cinematic-wedding-films)',
    '## Where we can fly',
    'Bangalore has a lot of restricted airspace, including the areas around HAL Airport, Kempegowda International Airport and Yelahanka Air Force Station. We check your venue against the government airspace map while planning, the venue must also allow drones, and weather can still rule out a flight. If aerial coverage is not possible at your venue, we tell you before you book it. Read more about [drone wedding videography in Bangalore](/drone-wedding-coverage).',
    '## How to book',
    'Drone coverage is planned as part of your [wedding photography](/wedding-photography-bangalore) or wedding film, not as a separate shoot. See [wedding photography packages and cost in Bangalore](/wedding-photography-packages-bangalore), or [contact us](/contact) with your venue.',
  ].join('\n\n'), faqs: [
    { q: 'Can you fly a drone at any wedding venue in Bangalore?', a: 'No. Several areas, including around HAL Airport, Kempegowda International Airport and Yelahanka Air Force Station, are restricted airspace. The venue must also permit drones, and weather can rule out a flight. We check this while planning.' },
    { q: 'Is drone coverage booked separately?', a: 'It is planned as part of your wedding photography or film, where the venue and airspace allow it.' },
  ] },
  { kind: 'location', slug: 'bangalore', title: 'Weddings We Have Shot in Bangalore', areaServed: 'Bengaluru', body: [
    'Shoot At Sight Weddings is a Bengaluru studio, and many of the weddings we photograph and film are here in the city. These are some of the Bangalore weddings and shoots in our portfolio.',
    '## Bangalore weddings',
    '- [Raghu Dixit & Varijashree](/portfolio/wedding/raghudixith-varijashree): the wedding of musicians Raghu Dixit and Varijashree Venugopal\n- [Aishwarya & Akshay](/portfolio/wedding/aishwarya-and-akshay)\n- [Gangi & Sakshi](/portfolio/wedding/gangi-sakshi)',
    '## Pre-wedding shoots and portraits in Bangalore',
    '- Kiran & Tejaswini and Keerthana & Shashank: watch their [pre-wedding films](/films#pre-wedding)\n- [Ragini](/portfolio/portrait/ragini): a bridal portrait session\n- Planning your own? See [12 pre-wedding shoot locations in Bangalore](/pre-wedding-shoot-locations-bangalore)',
    '## Planning a wedding in Bangalore?',
    'For what we offer, how we work and our reviews, see [candid wedding photography in Bangalore](/wedding-photography-bangalore). Prices are on [wedding photography packages and cost in Bangalore](/wedding-photography-packages-bangalore).',
  ].join('\n\n') },
].map(page => ({ faqs: [], ...page, metaTitle: '', metaDescription: page.body.split('\n')[0], ...SEARCH_SNIPPETS[`${page.kind}/${page.slug}`], heroImage: '', heroImageAlt: '', isPublished: true }));

async function listPages(includeDrafts = false) {
  if (ContentPage.db.readyState !== 1) {
    const error = new Error('Page content is temporarily unavailable.'); error.statusCode = 503; throw error;
  }
  const stored = await ContentPage.find().maxTimeMS(3000).lean();
  const key = page => `${page.kind}/${page.slug}`;
  const overridden = new Set(stored.map(key));
  const pages = [...stored, ...defaults.filter(page => !overridden.has(key(page)))];
  return includeDrafts ? pages : pages.filter(page => page.isPublished);
}

async function getPage(kind, slug) {
  return (await listPages()).find(page => page.kind === kind && page.slug === slug) || null;
}

async function savePage(data) {
  validateSeo(data);
  const allowed = ['kind', 'slug', 'title', 'metaTitle', 'metaDescription', 'canonicalUrl', 'heroImage', 'heroImageAlt', 'body', 'areaServed', 'faqs', 'isPublished'];
  const update = Object.fromEntries(allowed.filter(key => data[key] !== undefined).map(key => [key, data[key]]));
  if (!['service','location'].includes(update.kind) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(update.slug || '') || !update.title?.trim() || !update.body?.trim()) {
    const error = new Error('A page type, lowercase hyphenated slug, title and body are required.'); error.statusCode = 400; throw error;
  }
  if (update.heroImage && !update.heroImageAlt?.trim()) { const error = new Error('Describe the page hero image.'); error.statusCode = 400; throw error; }
  return ContentPage.findOneAndUpdate({kind:update.kind,slug:update.slug}, {$set:update}, {upsert:true,new:true,runValidators:true});
}

module.exports = { listPages, getPage, savePage };
