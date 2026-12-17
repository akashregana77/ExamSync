import { UsHeader, UsFooter } from '../UniSyncLanding/UsChrome';
import { useUsPage } from '../UniSyncLanding/usSite';
import '../UniSyncLanding/UniSyncLanding.css';
import './PrivacyPolicyPage.css';

const DELETE_EMAIL = 'varshithteja86@gmail.com';
const DELETE_MAILTO = `mailto:${DELETE_EMAIL}?subject=${encodeURIComponent('Delete UniSync Account')}`;

const TOC = [
  ['collect', 'Information We Collect'],
  ['use', 'How We Use Your Information'],
  ['security', 'Data Storage and Security'],
  ['third-party', 'Third-Party Services'],
  ['sharing', 'Data Sharing'],
  ['control', 'User Data Control'],
  ['children', "Children's Privacy"],
  ['changes', 'Changes to This Privacy Policy'],
  ['delete-account', 'Account Deletion – UniSync'],
  ['contact', 'Contact Us'],
];

export default function PrivacyPolicyPage() {
  useUsPage('Privacy Policy — UniSync - AI College Companion');

  return (
    <div className="us-page">
      <UsHeader />

      <main className="us-wrap pp">
        <header className="pp-hero">
          <p className="us-kicker">Legal</p>
          <h1 className="us-display pp-title">UniSync Privacy Policy</h1>
          <p className="pp-date"><strong>Effective Date:</strong> June 17, 2025</p>
          <a className="us-btn pp-delete-btn" href="#delete-account">Delete My UniSync Account</a>
        </header>

        <div className="pp-layout">
          <aside className="pp-toc" aria-label="Contents">
            <p className="pp-toc__title">Contents</p>
            <ol>
              {TOC.map(([id, label]) => (
                <li key={id}><a href={`#${id}`}>{label}</a></li>
              ))}
            </ol>
          </aside>

          <article className="pp-body">
            <p>
              This Privacy Policy explains how <strong>UniSync - AI College Companion</strong> (&quot;UniSync&quot;) (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;)
              collects, uses, and protects information when you use the UniSync mobile application.
              UniSync is a student-focused platform that provides tools such as project sharing,
              portfolio building, interview preparation, and collaboration features.
            </p>

            <h2 id="collect">1. Information We Collect</h2>
            <h3>Account Information</h3>
            <ul>
              <li>Email address (via Google Sign-In)</li>
              <li>Basic profile information such as name or profile photo</li>
            </ul>
            <h3>User Content</h3>
            <ul>
              <li>Resumes uploaded by the user</li>
              <li>Portfolio and project information</li>
              <li>Interview responses or practice session data</li>
              <li>Profile information voluntarily provided by the user</li>
            </ul>
            <h3>Technical and Usage Information</h3>
            <ul>
              <li>Device type and operating system version</li>
              <li>Application performance data</li>
              <li>Crash reports used for improving the app</li>
            </ul>

            <h2 id="use">2. How We Use Your Information</h2>
            <ul>
              <li>Authenticate users through Google Sign-In</li>
              <li>Provide core UniSync features such as portfolios and interviews</li>
              <li>Display personalized content and recommendations</li>
              <li>Improve app performance and reliability</li>
              <li>Maintain platform security and prevent misuse</li>
            </ul>

            <h2 id="security">3. Data Storage and Security</h2>
            <p>
              User data may be stored securely using cloud infrastructure and databases.
              All communication between the UniSync app and servers is encrypted using HTTPS.
              We take reasonable measures to protect information from unauthorized access.
            </p>

            <h2 id="third-party">4. Third-Party Services</h2>
            <p>UniSync may use trusted third-party services including:</p>
            <ul>
              <li>Firebase – authentication and notifications</li>
              <li>Cloud hosting providers for backend services</li>
              <li>Database services for storing application data</li>
            </ul>
            <p>These providers may process limited information according to their own privacy policies.</p>

            <h2 id="sharing">5. Data Sharing</h2>
            <p>We do not sell personal information. Data may only be shared:</p>
            <ul>
              <li>When required by law or legal process</li>
              <li>To protect the security of the platform</li>
              <li>With infrastructure providers necessary to operate the application</li>
            </ul>

            <h2 id="control">6. User Data Control</h2>
            <p>Users can:</p>
            <ul>
              <li>Update their profile information</li>
              <li>Delete uploaded content such as resumes or portfolio data</li>
              <li>Stop all data collection by uninstalling the application</li>
            </ul>

            <h2 id="children">7. Children&apos;s Privacy</h2>
            <p>
              UniSync is intended for users aged 13 and above.
              We do not knowingly collect personal information from children under 13.
            </p>

            <h2 id="changes">8. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time.
              Updates will be reflected on this page.
            </p>

            <section className="pp-delete" aria-labelledby="delete-account">
              <h2 id="delete-account">9. Account Deletion – UniSync</h2>
              <p>
                Users have the right to request deletion of their <strong>UniSync account</strong> and
                associated data at any time.
              </p>

              <h3>How to Request Account Deletion</h3>
              <p>Please send an email to:</p>
              <p>
                <strong>Email:</strong> <a href={DELETE_MAILTO}>{DELETE_EMAIL}</a><br />
                <strong>Subject:</strong> Delete UniSync Account
              </p>
              <p>Include the email address used to sign in to UniSync so we can identify your account.</p>
              <a className="us-btn pp-delete-btn" href={DELETE_MAILTO}>Email a deletion request</a>

              <h3>What Data Will Be Deleted</h3>
              <ul>
                <li>Your UniSync account profile</li>
                <li>Uploaded resumes and portfolio content</li>
                <li>Interview session data</li>
                <li>Associated user activity stored in our systems</li>
              </ul>

              <h3>Data Retention</h3>
              <p>
                Some limited information may be temporarily retained for legal, security, or
                fraud-prevention purposes. Such information is automatically removed within a
                reasonable retention period.
              </p>
              <p>Account deletion requests are typically processed within <strong>7 days</strong>.</p>
            </section>

            <h2 id="contact">10. Contact Us</h2>
            <p>If you have questions about this Privacy Policy or account deletion, contact us:</p>
            <p>
              <strong>Email:</strong> <a href={`mailto:${DELETE_EMAIL}`}>{DELETE_EMAIL}</a><br />
              <strong>Address:</strong> GMR Institute of Technology (GMRIT), Rajam, Andhra Pradesh, India
            </p>
          </article>
        </div>
      </main>

      <UsFooter />
    </div>
  );
}
