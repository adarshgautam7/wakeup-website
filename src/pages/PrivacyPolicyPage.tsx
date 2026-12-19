import { ShieldCheck, Calendar } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { LegalLayout, type TocItem } from '../components/LegalLayout';

const PRIVACY_TOC: TocItem[] = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'information-we-collect', label: 'Information We Collect' },
  { id: 'information-we-do-not-collect', label: 'Information We Do Not Collect' },
  { id: 'how-we-use-information', label: 'How We Use Information' },
  { id: 'device-permissions', label: 'Device Permissions' },
  { id: 'alarm-data-local-storage', label: 'Alarm Data and Local Storage' },
  { id: 'profile-information', label: 'Profile Information' },
  { id: 'notifications-alarm-functionality', label: 'Notifications and Alarm Functionality' },
  { id: 'subscriptions-payments', label: 'Subscriptions and Payments' },
  { id: 'third-party-services', label: 'Third-Party Services' },
  { id: 'data-sharing', label: 'Data Sharing' },
  { id: 'data-security', label: 'Data Security' },
  { id: 'data-retention-deletion', label: 'Data Retention and Deletion' },
  { id: 'childrens-privacy', label: "Children's Privacy" },
  { id: 'changes-to-policy', label: 'Changes to This Privacy Policy' },
  { id: 'contact-us', label: 'Contact Us' },
];

export function PrivacyPolicyPage() {
  return (
    <div className="page-transition">
      <PageMeta
        title="Privacy Policy — WakeUp"
        description="Official Privacy Policy for WakeUp, the Android alarm and productivity application. Learn how WakeUp handles local storage, device permissions, and your privacy."
      />

      <PageHero
        eyebrow="Legal Documentation"
        title="Privacy Policy"
        description="This Privacy Policy explains how WakeUp handles data on your Android device, what permissions the application requests, and how your local preferences and alarm settings are managed."
        meta={
          <>
            <span className="hero-meta-item">
              <Calendar size={14} aria-hidden="true" />
              <span>Last Updated: December 19, 2026</span>
            </span>
            <span className="hero-meta-item">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Local-First Android Application</span>
            </span>
          </>
        }
      />

      <LegalLayout toc={PRIVACY_TOC}>
        <div className="legal-notice">
          <strong>Summary:</strong> WakeUp is designed as a local-first Android alarm and
          productivity application. The current version does not require an account, login,
          or cloud synchronization. Your alarms, profile preferences, and app settings are
          stored locally on your device.
        </div>

        <section id="introduction" className="legal-section">
          <h2>1. Introduction</h2>
          <p>
            Welcome to WakeUp (&ldquo;WakeUp,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;), an Android alarm and productivity application developed and
            operated by the WakeUp Team, based in Delhi, India. We are committed to
            respecting your privacy and being transparent about how the application operates
            on your device.
          </p>
          <p>
            This Privacy Policy describes the types of information processed when you use the
            WakeUp Android application and this official Legal &amp; Support website. By
            using WakeUp, you acknowledge the practices described in this policy.
          </p>
        </section>

        <section id="information-we-collect" className="legal-section">
          <h2>2. Information We Collect</h2>
          <p>
            WakeUp is built to function primarily offline on your Android device without
            requiring user registration. Depending on how you configure the application,
            information that you create or provide inside the app is stored locally on your
            device:
          </p>
          <ul>
            <li>
              <strong>Alarm Configurations:</strong> Alarm times, repeat schedules, specific
              calendar dates, labels, snooze intervals, selected ringtones or sounds, and
              selected WakeUp Mission settings.
            </li>
            <li>
              <strong>Local Profile Preferences:</strong> An optional display username and
              profile picture that you choose within the app settings.
            </li>
            <li>
              <strong>Application Preferences:</strong> Your chosen theme (Light Mode or
              Dark Mode), preferred app language, and general alarm behavior settings.
            </li>
            <li>
              <strong>Support Communications:</strong> If you contact us directly via email
              at{' '}
              <a href="mailto:wakeup.app.team@gmail.com">wakeup.app.team@gmail.com</a>, we
              receive your email address and any information or device details you choose to
              include in your message.
            </li>
          </ul>
          <p>
            If optional crash reporting or basic diagnostics are introduced in a future
            update, this Privacy Policy will be updated before or at the time of release to
            describe what is collected.
          </p>
        </section>

        <section id="information-we-do-not-collect" className="legal-section">
          <h2>3. Information We Do Not Collect</h2>
          <p>
            Based on the current architecture of the WakeUp Android application:
          </p>
          <ul>
            <li>
              <strong>No Account or Authentication Data:</strong> WakeUp does not include
              Login, Signup, or Google Authentication. We do not collect passwords,
              authentication tokens, or account credentials.
            </li>
            <li>
              <strong>No Cloud Synced Personal Profiles:</strong> Your alarms, profile
              picture, and username are not uploaded to a WakeUp cloud server or synced
              across devices.
            </li>
            <li>
              <strong>No Sale of Personal Data:</strong> We do not sell, rent, or trade user
              information to third parties.
            </li>
          </ul>
          <p>
            The current version of WakeUp does not include advertising SDKs or collect
            device identifiers for targeted advertising.
          </p>
        </section>

        <section id="how-we-use-information" className="legal-section">
          <h2>4. How We Use Information</h2>
          <p>
            Information stored on your device is used solely to deliver core application
            functionality:
          </p>
          <ul>
            <li>Scheduling, triggering, and managing your alarms reliably.</li>
            <li>
              Running WakeUp Missions (such as Math, Number Puzzle, Step, and Shake missions)
              when an alarm rings.
            </li>
            <li>
              Rescheduling active alarms automatically if your Android device restarts.
            </li>
            <li>
              Personalizing your in-app experience (theme, language, local username, and
              profile picture).
            </li>
            <li>
              Responding to support inquiries when you voluntarily email our support team.
            </li>
          </ul>
        </section>

        <section id="device-permissions" className="legal-section">
          <h2>5. Device Permissions</h2>
          <p>
            To function reliably as an Android alarm application, WakeUp may request
            specific Android system permissions. Each permission is used only for its
            intended feature:
          </p>
          <ul>
            <li>
              <strong>Alarms &amp; Reminders (Exact Alarms):</strong> Allows WakeUp to fire
              alarms at the exact scheduled time, even when the device is in low-power or
              Doze mode.
            </li>
            <li>
              <strong>Notifications &amp; Full-Screen Alerts:</strong> Allows WakeUp to
              display upcoming alarm notifications, active alarm controls, and full-screen
              alarm dismissal screens on your lock screen.
            </li>
            <li>
              <strong>Run at Startup / Boot Completed:</strong> Allows WakeUp to restore and
              reschedule your enabled alarms after your phone powers off and restarts.
            </li>
            <li>
              <strong>Motion / Activity Sensors (Step &amp; Shake Missions):</strong> Used
              locally on your device only while a Step or Shake WakeUp Mission is active to
              detect movement or steps needed to dismiss the alarm.
            </li>
            <li>
              <strong>Media / Photo Picker Access (Optional):</strong> Used only when you
              choose to select a custom profile picture or custom alarm sound from your
              device.
            </li>
            <li>
              <strong>Vibration &amp; Audio Control:</strong> Used to vibrate the device and
              play alarm audio when an alarm triggers.
            </li>
          </ul>
        </section>

        <section id="alarm-data-local-storage" className="legal-section">
          <h2>6. Alarm Data and Local Storage</h2>
          <p>
            All alarm schedules, mission selections, sound preferences, and app settings are
            stored locally in your Android device&apos;s private application storage. Because
            WakeUp does not maintain user accounts or cloud servers in its current version,
            your alarm data remains on your device and is not transmitted to us.
          </p>
          <p>
            Note that if you uninstall WakeUp or clear the application&apos;s data in Android
            System Settings, locally stored alarms and preferences will be permanently
            removed unless backed up by your device&apos;s own Android system backup.
          </p>
        </section>

        <section id="profile-information" className="legal-section">
          <h2>7. Profile Information</h2>
          <p>
            WakeUp allows you to customize a local profile inside the app, including a
            username and a profile picture. This profile information is purely local for
            personalization on your device. It is not linked to an online account, email
            address, or external identity provider, and it is not shared with other users or
            external servers.
          </p>
        </section>

        <section id="notifications-alarm-functionality" className="legal-section">
          <h2>8. Notifications and Alarm Functionality</h2>
          <p>
            WakeUp uses Android&apos;s local notification and alarm scheduling frameworks to
            alert you when an alarm is due or upcoming. These notifications are generated
            locally on your device.
          </p>
          <p>
            Certain Android device manufacturers apply aggressive battery optimization or
            background execution limits that can affect alarm delivery or notifications. You
            may be prompted to exclude WakeUp from battery optimizations so alarms continue
            to ring reliably.
          </p>
        </section>

        <section id="subscriptions-payments" className="legal-section">
          <h2>9. Subscriptions and Payments</h2>
          <p>
            WakeUp is designed to offer free core alarm functionality alongside an optional
            premium tier called <strong>WakeUp Max</strong>.
          </p>
          <div className="info-box">
            <span className="info-box-title">Current Billing Status</span>
            Real payment processing and live subscription billing are not yet active in the
            current version of WakeUp. When live subscriptions are introduced in a future
            update, purchases and subscription management will be handled through Google Play
            Billing, and WakeUp will not directly collect or store your credit card, UPI, or
            banking details.
          </div>
          <p>
            Once billing is enabled, Google Play (or the applicable app store) may provide us
            with non-financial purchase tokens or subscription entitlement status solely to
            unlock WakeUp Max features on your device.
          </p>
        </section>

        <section id="third-party-services" className="legal-section">
          <h2>10. Third-Party Services</h2>
          <p>
            The current WakeUp Android application does not integrate third-party login
            providers (such as Google Sign-In) or cloud sync services.
          </p>
          <p>
            When you open links from the WakeUp app to this Legal &amp; Support website, your
            device opens the page via your browser or Android Custom Tabs. This website is
            hosted on Vercel. Standard web server logs (such as IP address, browser type, and
            request timestamp) may be processed temporarily by our hosting infrastructure for
            security and reliability.
          </p>
          <p>
            If additional third-party services (such as Google Play Billing) are integrated
            in future updates, this section will be updated to reflect those integrations.
          </p>
        </section>

        <section id="data-sharing" className="legal-section">
          <h2>11. Data Sharing</h2>
          <p>
            Because WakeUp stores your alarms, settings, and local profile on your device
            without cloud accounts, we do not have access to your in-app data and do not share
            it with third parties.
          </p>
          <p>
            If you email our support team, we use your message solely to investigate and
            respond to your request. We may disclose information only if required to do so by
            applicable law or valid legal process.
          </p>
        </section>

        <section id="data-security" className="legal-section">
          <h2>12. Data Security</h2>
          <p>
            Your in-app data is protected by Android&apos;s built-in application sandboxing and
            the security controls of your device (such as screen lock and device encryption).
            This Legal &amp; Support website is served over HTTPS to protect your connection
            in transit.
          </p>
          <p>
            While we strive to follow sound security practices, no mobile device or internet
            transmission can be guaranteed 100% secure.
          </p>
        </section>

        <section id="data-retention-deletion" className="legal-section">
          <h2>13. Data Retention and Deletion</h2>
          <p>
            All alarm data, mission preferences, and local profile details remain on your
            device for as long as you keep them in the app. You have full control over your
            data and can delete it at any time by:
          </p>
          <ul>
            <li>Deleting individual alarms or editing your profile within the WakeUp app.</li>
            <li>
              Clearing the app&apos;s storage through your Android device&apos;s Settings &gt;
              Apps &gt; WakeUp &gt; Storage.
            </li>
            <li>Uninstalling the WakeUp application from your device.</li>
          </ul>
          <p>
            If you have emailed us for support, you may request deletion of your support
            correspondence by contacting{' '}
            <a href="mailto:wakeup.app.team@gmail.com">wakeup.app.team@gmail.com</a>.
          </p>
        </section>

        <section id="childrens-privacy" className="legal-section">
          <h2>14. Children&apos;s Privacy</h2>
          <p>
            WakeUp is a general-audience alarm and productivity utility and is not directed
            at children under 18 years of age. We do not knowingly collect personal
            information from children. If you are a parent or legal guardian and believe a
            child has shared personal information with us via support email, please contact
            us so we can promptly delete it.
          </p>
        </section>

        <section id="changes-to-policy" className="legal-section">
          <h2>15. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect new features (such
            as the introduction of live WakeUp Max billing or optional services) or legal
            requirements. Any updates will be posted on this page with an updated
            &ldquo;Last Updated&rdquo; date. We encourage you to review this page
            periodically.
          </p>
        </section>

        <section id="contact-us" className="legal-section">
          <h2>16. Contact Us</h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy or
            your privacy while using WakeUp, please contact us:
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
          </div>
        </section>
      </LegalLayout>
    </div>
  );
}
