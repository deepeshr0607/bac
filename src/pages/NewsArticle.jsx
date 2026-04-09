import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlogCard from '../components/BlogCard';

export default function NewsArticle() {
  const { slug } = useParams();
  const article = (BlogCard.BLOGS || []).find((b) => b.slug === slug) || null;

  if (!article) {
    return (
      <>
        <Navbar />
        <div className="pp-success-page">
          <div className="pp-success-card">
            <div className="pp-success-icon">📰</div>
            <h1 className="pp-success-title">Article Not Found</h1>
            <p className="pp-success-desc">This news article doesn’t exist (or the link is old).</p>
            <Link to="/services" className="btn-primary">Back to Services</Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: 'var(--nav-height)' }}>
        <section className="page-header">
          <motion.div className="page-header-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="section-tag">{article.tag?.toUpperCase?.() || 'NEWS'}</span>
            <h1 className="page-title">{article.title}</h1>
            <p className="page-subtitle">{article.desc}</p>
            <div style={{ marginTop: 10, color: 'rgba(255,255,255,.75)', fontWeight: 600 }}>
              <span>{article.date}</span> <span style={{ margin: '0 8px' }}>•</span> <span>{article.readTime}</span>
            </div>
          </motion.div>
        </section>

        <section style={{ maxWidth: 980, margin: '0 auto', padding: '0 var(--sp-12) var(--sp-16)' }}>
          <div
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ aspectRatio: '16/8', overflow: 'hidden' }}>
              <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ padding: 'var(--sp-10)' }}>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Link to="/services" className="btn-outline-small">← Back</Link>
                <Link to="/properties" className="btn-primary-small">Browse Properties</Link>
              </div>

              {(article.content || []).map((block, i) => {
                if (block.type === 'h2') {
                  return <h2 key={i} style={{ marginTop: i === 0 ? 0 : 22, marginBottom: 10, fontSize: 'var(--fs-xl)' }}>{block.text}</h2>;
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={i} style={{ paddingLeft: 18, margin: '10px 0 0', color: 'var(--text-secondary)' }}>
                      {(block.items || []).map((it, j) => <li key={j} style={{ marginBottom: 8 }}>{it}</li>)}
                    </ul>
                  );
                }
                return (
                  <p key={i} style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginTop: 10 }}>
                    {block.text}
                  </p>
                );
              })}

              {article.takeaway ? (
                <div style={{
                  marginTop: 26,
                  padding: '16px 18px',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(196,165,116,.35)',
                  background: 'rgba(196,165,116,.10)',
                  color: 'var(--text-secondary)',
                }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Quick takeaway:</strong> {article.takeaway}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

