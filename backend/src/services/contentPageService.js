const ContentPage = require('../models/ContentPage');
const { validateSeo } = require('./seoFields');

// Google titles and descriptions for the starter pages: keyword first, then
// a reason to click (price, rating, delivery). Admin edits override these.
const SEARCH_SNIPPETS = {
  'service/wedding-photography': {
    metaTitle: 'Wedding Photography Services in Bangalore | Shoot At Sight',
    metaDescription: 'Candid and editorial wedding photography for every ritual, from haldi to reception. Lead photographer and second shooter, photos in 6–8 weeks, from ₹1.7 lakh.',
  },
  'service/cinematic-wedding-films': {
    metaTitle: 'Cinematic Wedding Film Services | Shoot At Sight',
    metaDescription: '3–5 minute highlight films and full-length documentary wedding films, filmed with your photography or booked on their own. Watch real films from our couples.',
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
  { kind: 'service', slug: 'wedding-photography', title: 'Wedding Photography', body: 'Wedding photography that follows the people, traditions and details of your celebration. Our approach combines candid moments with considered portraits.\n\nShare your wedding dates, venues and the events you would like photographed. We will discuss the coverage and delivery with you before confirming your booking.' },
  { kind: 'service', slug: 'cinematic-wedding-films', title: 'Cinematic Wedding Films', body: 'Wedding films bring together movement, sound and the moments that connect your celebration. Explore our films to see how we tell each story.\n\nTell us about your events and the kind of film you would like to receive. Contact the studio to discuss coverage, editing and delivery.' },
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
    'A pre-wedding shoot can be booked on its own or added to your wedding package. Wedding packages start at ₹1.7 lakh; see [wedding photography packages and cost in Bangalore](/wedding-photography-packages-bangalore). For a pre-wedding quote, [contact us](/contact) with your dates and location ideas.',
  ].join('\n\n'), faqs: [
    { q: 'What are the best places for a pre-wedding shoot in Bangalore?', a: 'In the city, Cubbon Park, Lalbagh and Bangalore Palace. Within an hour or two: Nandi Hills and Skandagiri for sunrise, Hesaraghatta and Manchanabele Dam for sunset, and Ramanagara for rugged granite hills.' },
    { q: 'Can we book a pre-wedding shoot without wedding coverage?', a: 'Yes. A pre-wedding shoot can be booked on its own or added to your wedding package.' },
    { q: 'Do you make pre-wedding films as well as photos?', a: 'Yes. We shoot pre-wedding photos, short pre-wedding films and save-the-date videos, on their own or together.' },
    { q: 'Do you travel for pre-wedding shoots?', a: 'Yes. Besides Bangalore, we have shot pre-wedding sessions in Mysore, Paris, Dubai and Europe, and we travel to places like Ooty.' },
    { q: 'What is the best time for a pre-wedding shoot in Bangalore?', a: 'Early morning or the hour before sunset, for soft light and fewer people. October to February is the most popular season, with cool mornings and clear skies.' },
  ] },
  { kind: 'service', slug: 'drone-aerial-coverage', title: 'Drone and Aerial Coverage', body: 'Aerial photography and film can show a celebration in the context of its venue and surroundings. Discuss aerial coverage with the studio when planning your event.\n\nAvailability depends on the location, venue permissions, weather and applicable flight restrictions. Contact us to discuss what is suitable for your celebration.' },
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
