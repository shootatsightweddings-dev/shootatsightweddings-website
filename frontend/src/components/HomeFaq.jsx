import { Link } from 'react-router-dom';
import { homeFaqs } from '../data/homeFaqs';
import './HomeFaq.css';

// [label](/path) in an answer becomes a router link; the FAQPage markup keeps
// just the words, so visitors and AI assistants read the same answer.
const renderAnswer = (text) => {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<Link key={match.index} to={match[2]}>{match[1]}</Link>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};

const HomeFaq = () => (
  <section className="home-faq section-padding" aria-labelledby="home-faq-title">
    <div className="container home-faq-inner">
      <span className="subtitle-accent">GOOD TO KNOW</span>
      <h2 id="home-faq-title" className="section-title-large">Wedding photography <i>questions</i></h2>
      {homeFaqs.map((faq) => (
        <details key={faq.q}>
          <summary><h3>{faq.q}</h3></summary>
          <p>{renderAnswer(faq.a)}</p>
        </details>
      ))}
    </div>
  </section>
);

export default HomeFaq;
