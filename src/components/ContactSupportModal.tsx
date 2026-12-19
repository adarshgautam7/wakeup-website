import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, X } from 'lucide-react';

const SUPPORT_EMAIL = 'wakeup.app.team@gmail.com';
const MAILTO_URL = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('WakeUp Support')}`;
const GMAIL_WEB_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  SUPPORT_EMAIL
)}&su=${encodeURIComponent('WakeUp Support')}`;

interface ContactSupportModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactSupportModal({ open, onClose }: ContactSupportModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
    } catch {
      const input = document.createElement('input');
      input.value = SUPPORT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-support-title"
      >
        <div className="modal-header">
          <div className="modal-title-wrap">
            <span className="modal-icon">
              <Mail size={18} aria-hidden="true" />
            </span>
            <div>
              <h2 id="contact-support-title" className="modal-title">
                Contact WakeUp Support
              </h2>
              <p className="modal-subtitle">
                We&apos;re here to help with alarms, missions, or legal questions.
              </p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close contact support dialog"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <div className="support-email-box">
            <div>
              <span className="support-email-label">Support Email</span>
              <div className="support-email-value">{SUPPORT_EMAIL}</div>
            </div>
            <button
              type="button"
              className={`btn ${copied ? 'btn-copied' : 'btn-secondary'}`}
              onClick={handleCopyEmail}
            >
              {copied ? (
                <>
                  <Check size={15} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="modal-actions-grid">
            <a href={MAILTO_URL} className="btn btn-primary">
              <Mail size={15} aria-hidden="true" />
              <span>Open Email App</span>
            </a>
            <a
              href={GMAIL_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Open in Gmail Web</span>
            </a>
          </div>

          <p className="modal-tip">
            For faster troubleshooting, please include your <strong>Android device model</strong>{' '}
            and <strong>Android OS version</strong> in your message.
          </p>
        </div>
      </div>
    </div>
  );
}
