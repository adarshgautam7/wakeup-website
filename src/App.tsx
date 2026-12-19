import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ContactSupportModal } from './components/ContactSupportModal';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { FaqPage } from './pages/FaqPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  const [supportOpen, setSupportOpen] = useState(false);
  const openSupport = () => setSupportOpen(true);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header onContactSupport={openSupport} />

        <main id="main-content" className="main-content">
          <Routes>
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/faq" element={<FaqPage onContactSupport={openSupport} />} />
            <Route path="/" element={<Navigate to="/faq" replace />} />
            <Route path="*" element={<Navigate to="/faq" replace />} />
          </Routes>
        </main>

        <Footer onContactSupport={openSupport} />

        <ContactSupportModal
          open={supportOpen}
          onClose={() => setSupportOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
