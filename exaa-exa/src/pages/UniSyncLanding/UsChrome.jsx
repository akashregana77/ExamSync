import { Link } from 'react-router-dom';
import { PLAY_STORE_URL, INSTAGRAM_URL, CONTACT_EMAIL, APP_NAME } from './usSite';

export function UniSyncMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="us-mark">
      <rect x="4" y="4" width="34" height="34" fill="#141414" />
      <rect x="0" y="0" width="34" height="34" fill="#FFCB45" stroke="#141414" strokeWidth="2.5" />
      <path d="M9 9v9a8 8 0 0 0 16 0V9" fill="none" stroke="#141414" strokeWidth="4.5" />
      <circle cx="17" cy="27.5" r="2.6" fill="#6A35FF" />
    </svg>
  );
}

export function UsHeader() {
  return (
    <header className="us-header">
      <div className="us-wrap us-header__inner">
        <Link to="/" className="us-brand" aria-label={`${APP_NAME} home`}>
          <UniSyncMark size={30} />
          <span>{APP_NAME}</span>
        </Link>
        <nav className="us-nav" aria-label="Main">
          <a href="/#features">Features</a>
          <a href="/#examsync">ExamSync</a>
          <Link to="/privacypolicy">Privacy</Link>
          <a className="us-nav__cta" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}

export function UsFooter() {
  return (
    <footer className="us-footer">
      <div className="us-wrap us-footer__inner">
        <div className="us-footer__brand">
          <Link to="/" className="us-brand us-brand--light">
            <UniSyncMark size={28} />
            <span>{APP_NAME}</span>
          </Link>
          <p>Made by students at GMR Institute of Technology, Rajam.</p>
        </div>
        <ul className="us-footer__links">
          <li><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Play Store</a></li>
          <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><Link to="/examsync">ExamSync</Link></li>
          <li><Link to="/privacypolicy">Privacy Policy</Link></li>
          <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
        </ul>
      </div>
      <div className="us-wrap us-footer__bottom">
        <span>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
      </div>
    </footer>
  );
}

