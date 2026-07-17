import { Link } from 'react-router-dom';
import { BookOpen, CalendarCheck, UtensilsCrossed, Star, QrCode, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div className="page-wrap">
      {/* Hero */}
      <section
        style={{
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          position: 'relative',
          background:
            'radial-gradient(circle at 50% 30%, rgba(212,175,55,0.12), transparent 60%)',
        }}
      >
        <div className="container">
          <p
            style={{
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              fontSize: '13px',
              color: 'var(--color-gold)',
              marginBottom: '18px',
            }}
          >
            Fine Dining · Reservation · Pre-Order
          </p>
          <h1
            className="section-title"
            style={{
              fontSize: 'clamp(40px, 7vw, 78px)',
              color: 'var(--color-cream)',
              lineHeight: 1.1,
            }}
          >
            DineEase
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-script)',
              fontStyle: 'italic',
              fontSize: '22px',
              color: 'var(--color-text-muted)',
              marginTop: '14px',
            }}
          >
            Reserve your table, savour our digital recipe book, and let your meal arrive the moment you do.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              marginTop: '36px',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/menu" className="btn btn-solid">
              <BookOpen size={18} /> Explore The Menu
            </Link>
            <Link to="/reserve" className="btn">
              <CalendarCheck size={18} /> Reserve A Table
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container" style={{ marginTop: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="section-title" style={{ fontSize: '32px', color: 'var(--color-cream)' }}>
            A Complete Dining Experience
          </h2>
          <div className="divider-gold" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
          }}
        >
          {[
            {
              icon: <BookOpen size={26} />,
              title: 'Digital Recipe Book Menu',
              desc: 'Browse our menu as an immersive hardcover book, with smooth page-turning and chapter-based navigation.',
            },
            {
              icon: <CalendarCheck size={26} />,
              title: 'Smart Table Reservation',
              desc: 'Pick your date, time and table from a live floor plan, just like booking cinema seats.',
            },
            {
              icon: <UtensilsCrossed size={26} />,
              title: 'Pre-Order Your Meal',
              desc: 'Order ahead and schedule when your food should be served — immediately, after arrival, or course-wise.',
            },
            {
              icon: <QrCode size={26} />,
              title: 'QR Check-In',
              desc: 'Scan your reservation QR on arrival for instant table activation and kitchen notification.',
            },
            {
              icon: <Sparkles size={26} />,
              title: 'AI Recommendations',
              desc: 'Personalized dish suggestions based on your taste, previous orders and chef favourites.',
            },
            {
              icon: <Star size={26} />,
              title: 'Loyalty & Rewards',
              desc: 'Earn points on every order and redeem them for discounts on future visits.',
            },
          ].map((f) => (
            <div key={f.title} className="card" style={{ textAlign: 'center' }}>
              <div style={{ color: 'var(--color-gold)', marginBottom: '14px' }}>{f.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', marginBottom: '8px' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container" style={{ marginTop: '70px', textAlign: 'center' }}>
        <div
          className="card"
          style={{
            background: 'linear-gradient(135deg, rgba(212,175,55,0.1), rgba(20,20,26,0.4))',
            padding: '50px',
          }}
        >
          <h2 className="section-title" style={{ fontSize: '28px', color: 'var(--color-cream)' }}>
            Ready for an unforgettable evening?
          </h2>
          <p style={{ color: 'var(--color-text-muted)', margin: '12px 0 24px' }}>
            Reserve your table now and pre-order your favourite dishes before you arrive.
          </p>
          <Link to="/reserve" className="btn btn-solid">
            <CalendarCheck size={18} /> Book A Table
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
