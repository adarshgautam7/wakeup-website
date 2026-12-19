import { Link } from 'react-router-dom';
import { WakeUpLogo } from './WakeUpLogo';

interface FooterProps {
  onContactSupport: () => void;
}

export function Footer({ onContactSupport }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/faq" className="brand-link" aria-label="WakeUp">
              <WakeUpLogo size={28} />
              <span>WakeUp</span>
            </Link>
            <p className="footer-brand-desc">
              Official Legal &amp; Support center for WakeUp, an Android alarm and
              productivity application designed to help you build reliable morning routines.
            </p>
          </div>

          <div>
            <h2 className="footer-col-title">Legal</h2>
            <ul className="footer-links">
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Support</h2>
            <ul className="footer-links">
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={onContactSupport}
                >
                  Contact Support
                </button>
              </li>
              <li>
                <a href="mailto:wakeup.app.team@gmail.com">wakeup.app.team@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 WakeUp. All rights reserved.</span>
          <span>Android Alarm &amp; Productivity Application</span>
        </div>
      </div>
    </footer>
  );
}
