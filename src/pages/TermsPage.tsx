import { Link } from 'react-router-dom';
import { FileText, Calendar } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { LegalLayout, type TocItem } from '../components/LegalLayout';

const TERMS_TOC: TocItem[] = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'acceptance-of-terms', label: 'Acceptance of Terms' },
  { id: 'about-wakeup', label: 'About WakeUp' },
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'permitted-use', label: 'Permitted Use of the Application' },
  { id: 'alarm-functionality', label: 'Alarm Functionality' },
  { id: 'wakeup-missions', label: 'WakeUp Missions' },
  { id: 'free-features', label: 'Free Features' },
  { id: 'wakeup-max-subscription', label: 'WakeUp Max Subscription' },
  { id: 'subscription-payment-terms', label: 'Subscription and Payment Terms' },
  { id: 'cancellation-refunds', label: 'Cancellation and Refunds' },
  { id: 'user-responsibilities', label: 'User Responsibilities' },
  { id: 'device-compatibility', label: 'Device Compatibility' },
  { id: 'service-availability', label: 'Service Availability' },
  { id: 'intellectual-property', label: 'Intellectual Property' },
  { id: 'limitation-of-liability', label: 'Limitation of Liability' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'changes-to-terms', label: 'Changes to Terms' },
  { id: 'contact-information', label: 'Contact Information' },
];

export function TermsPage() {
  return (
    <div className="page-transition">
      <PageMeta
        title="Terms & Conditions — WakeUp"
        description="Official Terms & Conditions for WakeUp, the Android alarm and productivity application. Review permitted use, WakeUp Missions, WakeUp Max, and user responsibilities."
      />

      <PageHero
        eyebrow="Legal Documentation"
        title="Terms & Conditions"
        description="Please read these Terms & Conditions carefully before using the WakeUp Android application. They outline how WakeUp works, your responsibilities, and the terms governing free and upcoming subscription features."
        meta={
          <>
            <span className="hero-meta-item">
              <Calendar size={14} aria-hidden="true" />
              <span>Last Updated: December 19, 2026</span>
            </span>
            <span className="hero-meta-item">
              <FileText size={14} aria-hidden="true" />
              <span>Android Application Terms</span>
            </span>
          </>
        }
      />

      <LegalLayout toc={TERMS_TOC}>
        <section id="introduction" className="legal-section">
          <h2>1. Introduction</h2>
          <p>
            These Terms &amp; Conditions (&ldquo;Terms&rdquo;) govern your access to and
            use of the WakeUp Android mobile application (&ldquo;WakeUp&rdquo; or the
            &ldquo;Application&rdquo;) and this official Legal &amp; Support website,
            operated by the WakeUp Team, based in Delhi, India (&ldquo;we,&rdquo;
            &ldquo;our,&rdquo; or &ldquo;us&rdquo;).
          </p>
        </section>

        <section id="acceptance-of-terms" className="legal-section">
          <h2>2. Acceptance of Terms</h2>
          <p>
            By downloading, installing, or using WakeUp, you agree to be bound by these
            Terms and our <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree
            to these Terms, please do not use the Application.
          </p>
        </section>

        <section id="about-wakeup" className="legal-section">
          <h2>3. About WakeUp</h2>
          <p>
            WakeUp is an Android alarm and productivity application designed to help users
            wake up on time and build consistent daily routines. The Application offers
            customizable alarms, interactive dismissal challenges called WakeUp Missions, and
            local personalization settings such as Light/Dark Mode, language selection, and
            a local user profile.
          </p>
        </section>

        <section id="eligibility" className="legal-section">
          <h2>4. Eligibility</h2>
          <p>
            You must be at least 18 years old to enter into these Terms independently, or
            have the consent and supervision of a parent or legal guardian if you are under
            18 years of age. By using the Application, you confirm that you meet this
            requirement.
          </p>
        </section>

        <section id="permitted-use" className="legal-section">
          <h2>5. Permitted Use of the Application</h2>
          <p>
            We grant you a limited, non-exclusive, non-transferable, revocable license to
            install and use WakeUp for your personal, non-commercial use on compatible
            Android devices. You agree not to:
          </p>
          <ul>
            <li>
              Reverse engineer, decompile, disassemble, or attempt to extract the source
              code of the Application, except as permitted by applicable law.
            </li>
            <li>
              Modify, redistribute, sell, rent, or sublicense the Application or any part of
              it.
            </li>
            <li>
              Use the Application in any unlawful manner or in any way that could damage,
              disable, or impair its operation.
            </li>
          </ul>
        </section>

        <section id="alarm-functionality" className="legal-section">
          <h2>6. Alarm Functionality</h2>
          <p>
            WakeUp relies on your Android device&apos;s operating system, hardware, battery
            settings, and granted permissions to schedule and trigger alarms. While we work
            to make alarm scheduling as reliable as possible, alarm delivery can be affected
            by factors outside our control, including:
          </p>
          <ul>
            <li>The device being powered off or having a depleted battery.</li>
            <li>
              Manufacturer-specific battery optimization, &ldquo;Doze&rdquo; restrictions,
              or background process killers.
            </li>
            <li>
              Revoked or denied system permissions (such as Exact Alarms or Notifications).
            </li>
            <li>Muted media/alarm volume or connected audio accessories.</li>
          </ul>
          <p>
            For critical appointments, flights, medical needs, or time-sensitive obligations,
            we recommend maintaining a secondary backup alarm.
          </p>
        </section>

        <section id="wakeup-missions" className="legal-section">
          <h2>7. WakeUp Missions</h2>
          <p>
            WakeUp Missions are interactive challenges (such as Math, Number Puzzle, Step,
            and Shake missions) designed to help ensure you are awake before dismissing an
            alarm.
          </p>
          <p>
            When using physical movement missions such as <strong>Step</strong> or{' '}
            <strong>Shake</strong>, please be aware of your surroundings, handle your device
            safely, and stop if you experience discomfort. You are responsible for using
            WakeUp Missions safely.
          </p>
        </section>

        <section id="free-features" className="legal-section">
          <h2>8. Free Features</h2>
          <p>
            WakeUp provides core alarm and productivity features free of charge, including
            creating and managing multiple alarms, setting alarms for specific dates or
            recurring schedules, customizing alarm sounds and snooze behavior, using
            standard WakeUp Missions, and personalizing app appearance and local profile
            settings.
          </p>
          <p>
            The exact set of features included in the free version may be adjusted or
            expanded in future updates.
          </p>
        </section>

        <section id="wakeup-max-subscription" className="legal-section">
          <h2>9. WakeUp Max Subscription</h2>
          <p>
            <strong>WakeUp Max</strong> is the planned premium tier for WakeUp, intended to
            offer additional features and enhancements beyond the free version.
          </p>
          <div className="info-box">
            <span className="info-box-title">Current Availability Notice</span>
            Live paid billing for WakeUp Max is not yet operational in the current version
            of the Application. Any WakeUp Max screens or references currently visible in
            the app are for preview or upcoming release preparation, and no real charges are
            processed until official store billing is enabled.
          </div>
          <p>
            Confirmed pricing, billing cycles, and the complete list of WakeUp Max features
            will be clearly displayed inside the Application and on Google Play when live
            billing is introduced.
          </p>
        </section>

        <section id="subscription-payment-terms" className="legal-section">
          <h2>10. Subscription and Payment Terms</h2>
          <p>
            When WakeUp Max subscriptions become available for purchase, all payments,
            renewals, and billing will be processed through Google Play Billing under your
            Google Play account&apos;s payment terms.
          </p>
          <ul>
            <li>
              Pricing, billing cycles (e.g., monthly or annual), and any applicable free
              trials will be clearly displayed at the point of purchase before you confirm.
            </li>
            <li>
              Unless canceled before the end of the current billing period, subscriptions
              typically renew automatically under Google Play&apos;s subscription rules.
            </li>
            <li>
              Applicable taxes may be added based on your billing region and Google Play
              policies.
            </li>
          </ul>
        </section>

        <section id="cancellation-refunds" className="legal-section">
          <h2>11. Cancellation and Refunds</h2>
          <p>
            Once live subscriptions are active, you will be able to manage or cancel your
            subscription at any time through your Google Play Store account settings
            (Google Play Store &gt; Payments &amp; subscriptions &gt; Subscriptions).
          </p>
          <p>
            Because payments will be processed by Google Play, refund eligibility and
            requests are governed by Google Play&apos;s refund policies and applicable Indian
            consumer protection laws. WakeUp does not make separate refund guarantees outside
            of what is provided by the app store or required by applicable law.
          </p>
        </section>

        <section id="user-responsibilities" className="legal-section">
          <h2>12. User Responsibilities</h2>
          <p>You are responsible for:</p>
          <ul>
            <li>
              Granting and maintaining the necessary Android permissions (such as Exact
              Alarms and Notifications) so alarms can function properly.
            </li>
            <li>
              Configuring your device&apos;s battery optimization settings if your device
              manufacturer restricts background alarm apps.
            </li>
            <li>
              Verifying your alarm time, AM/PM setting, repeat days, and volume level before
              relying on an alarm.
            </li>
            <li>
              Backing up any important personal data on your device, as WakeUp currently
              stores alarms and settings locally without cloud synchronization.
            </li>
          </ul>
        </section>

        <section id="device-compatibility" className="legal-section">
          <h2>13. Device Compatibility</h2>
          <p>
            WakeUp is built for Android devices running supported Android operating system
            versions as listed on the Google Play Store. Certain features—such as Step or
            Shake WakeUp Missions—require compatible device hardware sensors (such as an
            accelerometer or step counter). We do not guarantee compatibility with all
            Android devices, custom ROMs, or modified operating systems.
          </p>
        </section>

        <section id="service-availability" className="legal-section">
          <h2>14. Service Availability</h2>
          <p>
            We may update, modify, or discontinue parts of the Application or this Legal
            &amp; Support website from time to time to improve performance, address bugs, or
            comply with platform requirements. We are not liable for any temporary
            unavailability of this website or future online features.
          </p>
        </section>

        <section id="intellectual-property" className="legal-section">
          <h2>15. Intellectual Property</h2>
          <p>
            The WakeUp name, logo, user interface design, graphics, text, and software code
            are the property of the WakeUp Team or its licensors and are protected by
            applicable intellectual property laws. Nothing in these Terms grants you
            ownership of any WakeUp intellectual property.
          </p>
        </section>

        <section id="limitation-of-liability" className="legal-section">
          <h2>16. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, the WakeUp Team shall not be
            liable for any indirect, incidental, special, consequential, or punitive
            damages—including missed appointments, lost wages, or missed events resulting
            from a delayed, missed, or silenced alarm—arising out of or related to your use
            of or inability to use WakeUp.
          </p>
          <p>
            Nothing in these Terms limits or excludes any liability that cannot be limited
            or excluded under applicable Indian law.
          </p>
        </section>

        <section id="disclaimer" className="legal-section">
          <h2>17. Disclaimer</h2>
          <p>
            WakeUp is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
            basis without warranties of any kind, whether express, implied, or statutory,
            including implied warranties of merchantability, fitness for a particular
            purpose, or uninterrupted operation.
          </p>
        </section>

        <section id="changes-to-terms" className="legal-section">
          <h2>18. Changes to Terms</h2>
          <p>
            We may revise these Terms from time to time. When we make material changes, we
            will update the &ldquo;Last Updated&rdquo; date at the top of this page. Your
            continued use of WakeUp after updated Terms are posted constitutes your
            acceptance of the revised Terms.
          </p>
        </section>

        <section id="contact-information" className="legal-section">
          <h2>19. Contact Information</h2>
          <p>
            These Terms are governed by the laws of India, and any disputes arising out of or
            in connection with these Terms shall be subject to the jurisdiction of the courts
            in New Delhi, India. If you have any questions about these Terms &amp;
            Conditions, please contact us:
          </p>
          <div className="info-box">
            <strong>WakeUp Support Team</strong>
            <br />
            Email:{' '}
            <a href="mailto:wakeup.app.team@gmail.com">wakeup.app.team@gmail.com</a>
            <br />
            Operator: WakeUp Team
            <br />
            Location: Delhi, India
            <br />
            Governing Law: Laws of India (New Delhi jurisdiction)
          </div>
        </section>
      </LegalLayout>
    </div>
  );
}
