import DigitalMenuBook from '../components/DigitalMenuBook';

const Menu = () => {
  return (
    <div className="page-wrap">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '12px', color: 'var(--color-gold)' }}>
            The Culinary Compendium
          </p>
          <h1 className="section-title" style={{ fontSize: '40px', color: 'var(--color-cream)', marginTop: '8px' }}>
            Our Menu
          </h1>
          <div className="divider-gold" />
        </div>

        <DigitalMenuBook />
      </div>
    </div>
  );
};

export default Menu;
