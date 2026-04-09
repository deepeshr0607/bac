import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BLOGS = [
  {
    slug: 'renting-house-vs-apartment',
    title: 'Renting a House vs Renting an Apartment',
    desc: 'Explore the key differences between renting a house and an apartment, including costs, space, amenities, and lifestyle factors to help you make the right choice.',
    image: 'https://images.pexels.com/photos/1370704/pexels-photo-1370704.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Renting',
    date: 'Mar 28, 2026',
    readTime: '5 min read',
    takeaway: 'Choose a house for privacy/space, or an apartment for amenities and simpler upkeep — then compare total monthly costs beyond just rent.',
    content: [
      { type: 'p', text: 'Renting is all about trade-offs. The right choice depends on your lifestyle (quiet vs community), your commute, and how much time you want to spend maintaining your home.' },
      { type: 'h2', text: '1) Total cost: look beyond rent' },
      { type: 'p', text: 'Apartments often bundle security, common area maintenance, and amenities into a fixed maintenance fee. Houses may have lower “society” charges but higher variable costs (repairs, water tankers, garden upkeep).' },
      { type: 'ul', items: ['Add maintenance + utilities to compare fairly', 'Ask who pays for repairs (owner vs tenant)', 'Factor in parking costs and power backup'] },
      { type: 'h2', text: '2) Space, privacy, and noise' },
      { type: 'p', text: 'Independent houses usually offer more usable space, storage, and privacy. Apartments can be noisier but often provide better security and a stronger community environment.' },
      { type: 'h2', text: '3) Amenities and convenience' },
      { type: 'p', text: 'If gym, pool, play area, elevators, and 24/7 security are important, apartments win. If you value a private terrace, garden, or pet-friendly freedom, a house can be better.' },
      { type: 'h2', text: 'Decision checklist' },
      { type: 'ul', items: ['Commute time + parking availability', 'Security expectations', 'Pet policy', 'Maintenance responsibility', 'Noise tolerance', 'Budget for deposits + brokerage'] },
    ],
  },
  {
    slug: 'seller-present-during-home-showing',
    title: 'Should the Seller Be Present During Home Showing?',
    desc: 'Discover the pros and cons of sellers being present during property viewings and how it affects buyer decisions and negotiation dynamics.',
    image: 'https://images.pexels.com/photos/7578891/pexels-photo-7578891.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Selling',
    date: 'Mar 22, 2026',
    readTime: '4 min read',
    takeaway: 'Best practice: let the agent handle showings, but be available on-call for quick questions — buyers feel freer and decisions move faster.',
    content: [
      { type: 'p', text: 'A home showing is not just a tour — it’s a decision moment. The goal is to help buyers imagine themselves living there without pressure.' },
      { type: 'h2', text: 'When the seller being present hurts' },
      { type: 'ul', items: ['Buyers feel rushed or judged', 'They avoid honest reactions/questions', 'Negotiation starts emotionally (“awkward to bargain”)'] },
      { type: 'h2', text: 'When it can help' },
      { type: 'p', text: 'For unique properties, owners can explain custom work, warranties, renovation history, or society rules. This works best if the seller stays in the background.' },
      { type: 'h2', text: 'A good middle path' },
      { type: 'p', text: 'Have the agent host the visit. The seller can step out (or stay in another room) and remain reachable by phone for quick clarifications.' },
      { type: 'h2', text: 'Make showings convert better' },
      { type: 'ul', items: ['Declutter and open curtains', 'Fix minor issues (leaks, loose handles)', 'Keep documents ready (tax receipts, approvals)', 'Share a simple “home fact sheet”'] },
    ],
  },
  {
    slug: 'tips-before-buying-first-home',
    title: 'Top Tips Before Buying Your First Home',
    desc: 'From budgeting and location research to legal checks and loan approvals — here are the essential tips every first-time homebuyer needs to know.',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
    tag: 'Buying',
    date: 'Mar 15, 2026',
    readTime: '6 min read',
    takeaway: 'If you do only three things: set a realistic budget, verify the legal docs, and evaluate the neighborhood for 3–5 years ahead.',
    content: [
      { type: 'p', text: 'Buying your first home is exciting — and expensive. The smartest buyers reduce surprises by doing structured checks before paying a token amount.' },
      { type: 'h2', text: '1) Start with a realistic budget' },
      { type: 'p', text: 'Include registration, interiors, society charges, and moving costs. Keep a buffer for unexpected expenses.' },
      { type: 'ul', items: ['Monthly EMI should feel comfortable, not tight', 'Keep an emergency fund even after down payment', 'Compare total cost, not just price per sq ft'] },
      { type: 'h2', text: '2) Location > layout' },
      { type: 'p', text: 'A slightly smaller home in a better location often outperforms a bigger home far away. Check commute times at peak hours, not Google’s best-case.' },
      { type: 'h2', text: '3) Verify legal and property documents' },
      { type: 'ul', items: ['Title chain / ownership documents', 'Approvals and occupancy/completion certificates', 'Encumbrance and pending dues', 'Society NOC (for resale)'] },
      { type: 'h2', text: '4) Evaluate future livability' },
      { type: 'p', text: 'Think 3–5 years ahead: schools, hospitals, metro plans, traffic, water availability, and resale demand.' },
    ],
  },
];

export default function BlogCard({ blog, index }) {
  const b = blog || BLOGS[index] || BLOGS[0];

  return (
    <motion.article
      className="blog-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index || 0) * 0.12, duration: 0.5 }}
      whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(0,0,0,.1)' }}
    >
      <div className="blog-card-image">
        <img src={b.image} alt={b.title} loading="lazy" />
        <span className="blog-card-tag">{b.tag}</span>
      </div>
      <div className="blog-card-body">
        <div className="blog-card-meta">
          <span>{b.date}</span>
          <span>•</span>
          <span>{b.readTime}</span>
        </div>
        <h3 className="blog-card-title">{b.title}</h3>
        <p className="blog-card-desc">{b.desc}</p>
        <Link className="blog-card-btn" to={`/news/${b.slug}`}>Read More →</Link>
      </div>
    </motion.article>
  );
}

BlogCard.BLOGS = BLOGS;
