import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="page-wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
    <h1 className="section-title" style={{ fontSize: '64px', color: 'var(--color-gold)' }}>404</h1>
    <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>This page could not be found on our menu.</p>
    <Link to="/" className="btn btn-solid">Back to Home</Link>
  </div>
);

export default NotFound;
