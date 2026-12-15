// FAQPage structured data for questions shown on a page. Answers are written
// with [label](/path) links for the page; the markup keeps only the words, so
// AI assistants and search engines read the same answer the visitor sees.
const plain = text => String(text || '')
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/\s+/g, ' ')
  .trim();

export function faqSchema(faqs, url) {
  const items = (faqs || []).filter(faq => faq?.q && faq?.a);
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map(faq => ({
      '@type': 'Question',
      name: plain(faq.q),
      acceptedAnswer: { '@type': 'Answer', text: plain(faq.a) },
    })),
  };
}
