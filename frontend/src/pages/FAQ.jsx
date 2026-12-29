import { useState } from "react";
import { useSiteConfig } from "../context/siteConfigState";
import useSEO from "../hooks/useSEO";
import Breadcrumbs from "../components/Breadcrumbs";
import "./FAQ.css";

const defaultFaqs = [
  {
    category: "BOOKINGS & AVAILABILITY",
    items: [
      {
        q: "How far in advance should we book you?",
        a: "We recommend booking at least 9–12 months in advance for peak wedding season (October–February). For off-season dates, 6 months is usually sufficient. Popular dates fill up quickly, so the sooner you reach out, the better!"
      },
      {
        q: "Do you travel for destination weddings?",
        a: "Absolutely. We love destination weddings and have shot across India and internationally. Travel and accommodation costs are billed separately based on the location. Just tell us where your celebration is happening and we will plan accordingly."
      },
      {
        q: "How do we confirm our booking?",
        a: "A booking is confirmed with a signed contract and an initial payment of 30% of the total package. The remaining balance follows in two parts: 60% on the event day, and the final 10% before the raw images are delivered."
      },
    ],
  },
  {
    category: "PHOTOGRAPHY & FILMS",
    items: [
      {
        q: "How many photographers will be present on the wedding day?",
        a: "In our main wedding package, two. It has a team of five: two photographers, two videographers and a director. Our one-day package has one photographer and one videographer. For larger events, additional photographers can be arranged."
      },
      {
        q: "What style of photography do you specialise in?",
        a: "We shoot in a high-end editorial, documentary style — raw, cinematic, and emotive. We focus on unscripted moments, architectural light, and the quiet emotions that define your story. You can explore our portfolio to get a feel for our signature aesthetic."
      },
      {
        q: "Do you also offer wedding films?",
        a: "Yes! We offer cinematic wedding films of about 5–7 minutes. A cinematic film and a reel are part of every wedding package, and films can also be booked on their own."
      },
      {
        q: "Can we request specific shots or poses?",
        a: "Of course! We encourage you to share a mood board or inspiration images before the wedding. While we work best with natural, unposed moments, we always ensure your must-have portraits and family formals are captured perfectly."
      },
    ],
  },
  {
    category: "DELIVERY & EDITING",
    items: [
      {
        q: "How long does it take to receive our photos and films?",
        a: "All photos, the cinematic film and the reel are delivered within 45–50 days. In our main package, the first 150 of your 800 photos arrive in 5–6 working days. In the ₹1.3 lakh package, the complete edited photo set arrives in 15–20 working days."
      },
      {
        q: "How will our photos and videos be delivered?",
        a: "All images are delivered via a private online gallery where you can download full-resolution files, share with family and friends, and order prints directly. Videos are shared via a private streaming link."
      },
      {
        q: "What editing style do you apply to photos?",
        a: "We apply a refined, timeless edit — true-to-life skin tones, balanced contrast, and cinematic warmth. We do not apply heavy presets or filters that could look dated in years to come. Our goal is photos you'll cherish forever."
      },
    ],
  },
  {
    category: "PRICING & PACKAGES",
    items: [
      {
        q: "What are your packages and pricing?",
        a: "Our packages cost ₹75,000 for a one-day wedding, ₹1.3 lakh for our more affordable 2-day package and ₹1.7 lakh for our main 2-day package. Each includes edited photos, all the raw images, a cinematic film and a reel; an album is an extra charge. Please visit our Contact page or reach out via WhatsApp to receive a customised quote based on your wedding details."
      },
      {
        q: "Do you offer engagement or pre-wedding shoots?",
        a: "Yes! Pre-wedding shoots are one of our favourite sessions — it gives us a chance to understand how you move together and helps you feel comfortable in front of our cameras before the big day. Pre-wedding sessions are available as add-ons or as standalone bookings."
      },
      {
        q: "Is a second shooter included in all packages?",
        a: "Our main ₹1.7 lakh package includes two photographers, along with two videographers and a director. The ₹75,000 one-day package has one photographer and one videographer. For the ₹1.3 lakh package, we confirm the team in your quote."
      },
    ],
  },
];

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`faq-item ${open ? "faq-item--open" : ""}`}>
      <h3 className="faq-question-heading">
        <button className="faq-question" onClick={() => setOpen(!open)} aria-expanded={open}>
          <span>{q}</span>
          <span className="faq-icon">{open ? "−" : "+"}</span>
        </button>
      </h3>
      <div className="faq-answer-wrapper" style={{ maxHeight: open ? "400px" : "0px" }}>
        <p className="faq-answer">{a}</p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const { config } = useSiteConfig();

  const faqContent = config?.faq_page || {
    eyebrow: 'HAVE QUESTIONS?',
    titleMain: 'Frequently Asked',
    titleHighlight: 'Questions',
    subtitle: 'Everything you need to know before we begin your story.',
    ctaText: 'Still have questions? We would love to hear from you.',
    ctaBtnText: 'Start a Conversation',
    faqs: defaultFaqs
  };

  const activeFaqs = faqContent.faqs && faqContent.faqs.length > 0 ? faqContent.faqs : defaultFaqs;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: activeFaqs.flatMap((category) =>
      (category.items || []).map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      }))
    ),
  };

  useSEO({
    title: "Wedding Photography FAQ: Cost & Delivery | Shoot At Sight",
    description: "Packages from ₹75,000, with photos and films delivered in 45–50 days. How far ahead to book, team size and travel, answered by a Bangalore studio.",
    jsonLd: [faqJsonLd],
  });

  return (
    <div className="faq-page">
      <Breadcrumbs />
      {/* Page Header */}
      <div className="faq-page-header">
        <span className="faq-eyebrow">{faqContent.eyebrow}</span>
        <h1 className="faq-title">
          {faqContent.titleMain} <i>{faqContent.titleHighlight}</i>
        </h1>
        <p className="faq-subtitle">{faqContent.subtitle}</p>
      </div>

      {/* FAQ Sections */}
      <div className="faq-content">
        {activeFaqs.map((section) => (
          <div key={section.category} className="faq-section">
            <h2 className="faq-section-title">{section.category}</h2>
            <div className="faq-list">
              {section.items && section.items.map((item) => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CTA Strip */}
      <div className="faq-cta-strip">
        <p className="faq-cta-text">{faqContent.ctaText}</p>
        <a href="/contact" className="faq-cta-btn">{faqContent.ctaBtnText}</a>
      </div>
    </div>
  );
};

export default FAQ;
