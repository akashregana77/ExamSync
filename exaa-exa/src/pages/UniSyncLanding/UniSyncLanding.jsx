import { Link } from 'react-router-dom';
import { UniSyncMark, UsHeader, UsFooter } from './UsChrome';
import { PLAY_STORE_URL, INSTAGRAM_URL, APP_NAME, useUsPage } from './usSite';
import './UniSyncLanding.css';

const FEATURES = [
  {
    tag: 'Portfolio',
    title: 'A portfolio that builds itself',
    body: 'Turn your projects, skills and resume into a clean profile you can share with recruiters in one link.',
    tone: 'yellow',
  },
  {
    tag: 'Projects',
    title: 'Ship it. Show it.',
    body: 'Post what you are building, get feedback from peers on campus and discover projects worth joining.',
    tone: 'violet',
  },
  {
    tag: 'Interviews',
    title: 'Practice before it counts',
    body: 'Run mock interview sessions, review your answers and walk into placements with less guesswork.',
    tone: 'mint',
  },
  {
    tag: 'Collab',
    title: 'Find your team',
    body: 'Connect with classmates who have the skills you need for hackathons, clubs and final-year projects.',
    tone: 'coral',
  },
];

function PlayIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814L13.793 12 3.61 22.186a2.023 2.023 0 0 1-.61-.92V2.734c.148-.372.368-.696.609-.92zm11.3 11.3l2.365 2.365-12.06 6.945 9.695-9.31zm0-2.228L5.214 1.571l12.06 6.945-2.365 2.37zm1.118 1.114l3.642 2.099a1.503 1.503 0 0 1 0 2.602l-3.642 2.099-2.585-2.585 2.585-2.215z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function UniSyncLanding() {
  useUsPage(APP_NAME);

  return (
    <div className="us-page">
      <UsHeader />

      <main>
        {/* ── Hero ── */}
        <section className="us-hero">
          <div className="us-wrap us-hero__grid">
            <div className="us-hero__copy">
              <p className="us-eyebrow"><span className="us-dot" /> Now on Google Play</p>
              <h1 className="us-display">
                Your whole campus, <em>in&nbsp;sync.</em>
              </h1>
              <p className="us-lede">
                <strong>{APP_NAME}</strong> is a free student app that helps college students build
                a portfolio, share projects, practice interviews with AI and prepare for exams — all in one place.
              </p>
              <div className="us-hero__actions">
                <a className="us-btn us-btn--primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                  <PlayIcon />
                  <span>
                    <small>Get it on</small>
                    Google Play
                  </span>
                </a>
                <a className="us-btn us-btn--ghost" href="#features">
                  See what&apos;s inside <Arrow />
                </a>
              </div>
            </div>

            {/* Pure-CSS phone mockup (no images → instant paint) */}
            <div className="us-phone-stage" aria-hidden="true">
              <div className="us-sticker us-sticker--a">placements ready</div>
              <div className="us-sticker us-sticker--b">+ new project</div>
              <div className="us-phone">
                <div className="us-phone__notch" />
                <div className="us-phone__screen">
                  <div className="us-app-top">
                    <UniSyncMark size={22} />
                    <span className="us-app-avatar" />
                  </div>
                  <p className="us-app-hi">Hey, builder 👋</p>
                  <div className="us-app-card us-app-card--yellow">
                    <span className="us-app-chip">Portfolio</span>
                    <strong>3 projects live</strong>
                    <div className="us-app-bar"><i style={{ width: '72%' }} /></div>
                  </div>
                  <div className="us-app-row">
                    <div className="us-app-card us-app-card--violet">
                      <span className="us-app-chip">Mock</span>
                      <strong>Interview</strong>
                    </div>
                    <div className="us-app-card us-app-card--mint">
                      <span className="us-app-chip">Exams</span>
                      <strong>Unit 3</strong>
                    </div>
                  </div>
                  <div className="us-app-list">
                    <span /><span /><span />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="us-marquee" aria-hidden="true">
            <div className="us-marquee__track">
              {Array.from({ length: 2 }).map((_, i) => (
                <span key={i}>
                  Portfolios ✦ Projects ✦ Mock Interviews ✦ Collaboration ✦ ExamSync ✦ Resumes ✦&nbsp;
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Purpose & data use (required for Google OAuth verification) ── */}
        <section className="us-section" id="about">
          <div className="us-wrap">
            <div className="us-section__head">
              <p className="us-kicker">About the app</p>
              <h2 className="us-h2">What {APP_NAME} is for</h2>
            </div>
            <p className="us-lede">
              {APP_NAME} is an AI-powered companion for college students. It helps you turn your
              projects, skills and resume into a shareable portfolio, practice mock interviews with AI
              feedback, find teammates on campus, and prepare for exams with branch-wise notes and
              important questions (ExamSync).
            </p>
            <p className="us-lede">
              <strong>How we use your Google account:</strong> you can sign in with Google. We only use
              your name, email address and profile photo to create your account and personalise the app.
              We do not sell this data or use it for advertising. See our{' '}
              <Link to="/privacypolicy">Privacy Policy</Link> for details, including how to delete your account.
            </p>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="us-section" id="features">
          <div className="us-wrap">
            <div className="us-section__head">
              <p className="us-kicker">01 — What&apos;s inside</p>
              <h2 className="us-h2">Everything between your first semester and your first offer.</h2>
            </div>
            <div className="us-features">
              {FEATURES.map((f, i) => (
                <article key={f.tag} className={`us-feature us-feature--${f.tone}`}>
                  <div className="us-feature__top">
                    <span className="us-feature__tag">{f.tag}</span>
                    <span className="us-feature__num">0{i + 1}</span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── ExamSync ── */}
        <section className="us-section us-examsync" id="examsync">
          <div className="us-wrap us-examsync__grid">
            <div>
              <p className="us-kicker us-kicker--light">02 — Built in</p>
              <h2 className="us-h2 us-h2--light">
                Meet <em>ExamSync</em>, exam prep that lives inside UniSync.
              </h2>
              <p className="us-examsync__text">
                Subject-wise syllabus, unit roadmaps, notes and important questions curated for
                your branch — so revision night is about studying, not searching.
              </p>
              <ul className="us-ticks">
                <li>Organised by branch, subject and unit</li>
                <li>Notes and PDFs you can open on the go</li>
                <li>Important questions with clear answers</li>
              </ul>
              <Link to="/examsync" className="us-btn us-btn--yellow">
                Explore ExamSync <Arrow />
              </Link>
            </div>
            <div className="us-steps">
              {[
                ['Pick your branch', 'Your subjects show up instantly.'],
                ['Follow the roadmap', 'Unit by unit, in the right order.'],
                ['Revise smarter', 'Focus on the questions that matter.'],
              ].map(([t, d], i) => (
                <div className="us-step" key={t}>
                  <span className="us-step__n">{i + 1}</span>
                  <div>
                    <strong>{t}</strong>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="us-section">
          <div className="us-wrap">
            <div className="us-cta">
              <h2 className="us-h2">Ready to get in sync?</h2>
              <p>Free on Android. Sign in with Google and you&apos;re set in seconds.</p>
              <div className="us-hero__actions us-hero__actions--center">
                <a className="us-btn us-btn--primary" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                  <PlayIcon />
                  <span>
                    <small>Get it on</small>
                    Google Play
                  </span>
                </a>
                <a className="us-btn us-btn--ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Follow @unisyncofficial <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <UsFooter />
    </div>
  );
}
