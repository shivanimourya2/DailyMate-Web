import { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  CalendarClock,
  CheckCircle2,
  Clock,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAuth } from '../context/useAuth';
import './LandingPage.css';

const FEATURES = [
  {
    icon: BellRing,
    title: 'Smart Reminders',
    description:
      'Capture tasks with due dates and priority levels so important follow-ups never slip through the cracks.',
  },
  {
    icon: Target,
    title: 'Priority Focus',
    description:
      'Organize what matters most with clear low, medium, and high priority labels designed for quick scanning.',
  },
  {
    icon: CalendarClock,
    title: 'Clear Timeline',
    description:
      'See upcoming, pending, and overdue commitments ordered cleanly by due date for calm daily planning.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Secure',
    description:
      'Every account is protected with authenticated access so your personal reminders stay strictly yours.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Create your DailyMate account',
    description:
      'Sign up in seconds with your name, email, and password to open your personal productivity space.',
  },
  {
    step: '2',
    title: 'Capture daily reminders',
    description:
      'Add tasks with due dates, notes, and priority tags so every commitment has a clear place.',
  },
  {
    step: '3',
    title: 'Track and complete with ease',
    description:
      'Review pending or overdue items at a glance and mark tasks done as you move through your day.',
  },
];

const BENEFITS = [
  {
    icon: Sparkles,
    title: 'Less Mental Clutter',
    description:
      'Offload recurring thoughts and deadlines into one reliable workspace instead of scattered sticky notes.',
  },
  {
    icon: Clock,
    title: 'Built for Daily Momentum',
    description:
      'Fast, distraction-free light interface keeps your attention on finishing today’s top priorities.',
  },
  {
    icon: Layers,
    title: 'Simple by Design',
    description:
      'No bloated menus or steep learning curves—just clean structure that works across desktop and mobile.',
  },
];

function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="dm-landing">
      <header className="dm-nav">
        <div className="dm-nav__inner">
          <BrandMark to="/" />

          <nav className="dm-nav__links" aria-label="Main navigation">
            <a className="dm-nav__link" href="#features">
              Features
            </a>
            <a className="dm-nav__link" href="#how-it-works">
              How It Works
            </a>
            <a className="dm-nav__link" href="#benefits">
              Benefits
            </a>
          </nav>

          <div className="dm-nav__actions">
            {isAuthenticated ? (
              <Button variant="primary" onClick={() => navigate('/dashboard')}>
                Dashboard
              </Button>
            ) : (
              <>
                <Button variant="outline" onClick={() => navigate('/login')}>
                  Login
                </Button>
                <Button variant="primary" onClick={() => navigate('/register')}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="dm-nav__menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div
          className={`dm-nav__mobile ${
            mobileMenuOpen ? 'dm-nav__mobile--open' : ''
          }`}
        >
          <a className="dm-nav__link" href="#features" onClick={closeMenu}>
            Features
          </a>
          <a className="dm-nav__link" href="#how-it-works" onClick={closeMenu}>
            How It Works
          </a>
          <a className="dm-nav__link" href="#benefits" onClick={closeMenu}>
            Benefits
          </a>

          <div className="dm-nav__mobile-actions">
            {isAuthenticated ? (
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  closeMenu();
                  navigate('/dashboard');
                }}
              >
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    closeMenu();
                    navigate('/login');
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    closeMenu();
                    navigate('/register');
                  }}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="dm-hero">
          <div className="dm-hero__inner">
            <div className="dm-hero__copy">
              <span className="dm-hero__badge">
                <Sparkles size={14} aria-hidden="true" />
                Calm, Focused Daily Productivity
              </span>

              <h1 className="dm-hero__title">
                Stay ahead of every task and reminder, effortlessly.
              </h1>

              <p className="dm-hero__description">
                DailyMate gives you a clean, organized workspace to capture
                reminders, set priorities, and stay on top of your day without
                distractions.
              </p>

              <div className="dm-hero__cta">
                {isAuthenticated ? (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => navigate('/dashboard')}
                  >
                    Open Dashboard
                  </Button>
                ) : (
                  <>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => navigate('/register')}
                    >
                      Get Started
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => navigate('/login')}
                    >
                      Login
                    </Button>
                  </>
                )}
              </div>

              <div className="dm-hero__highlights">
                <span className="dm-hero__highlight">
                  <CheckCircle2
                    size={16}
                    className="dm-hero__highlight-icon"
                    aria-hidden="true"
                  />
                  Priority-driven reminders
                </span>
                <span className="dm-hero__highlight">
                  <CheckCircle2
                    size={16}
                    className="dm-hero__highlight-icon"
                    aria-hidden="true"
                  />
                  Private personal workspace
                </span>
              </div>
            </div>

            <Card
              title="Today in DailyMate"
              subtitle="Sample daily reminder snapshot"
              hoverable
            >
              <div className="dm-hero__preview-list">
                <div className="dm-hero__preview-item">
                  <div className="dm-hero__preview-left">
                    <Clock size={17} color="var(--color-primary)" aria-hidden="true" />
                    <div>
                      <div className="dm-hero__preview-title">
                        Finalize sprint priorities
                      </div>
                      <div className="dm-hero__preview-meta">Due today · 10:30 AM</div>
                    </div>
                  </div>
                  <span className="dm-priority-tag dm-priority-tag--high">
                    High
                  </span>
                </div>

                <div className="dm-hero__preview-item">
                  <div className="dm-hero__preview-left">
                    <CalendarClock
                      size={17}
                      color="var(--color-primary)"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="dm-hero__preview-title">
                        Review weekly project notes
                      </div>
                      <div className="dm-hero__preview-meta">Due today · 3:00 PM</div>
                    </div>
                  </div>
                  <span className="dm-priority-tag dm-priority-tag--medium">
                    Medium
                  </span>
                </div>

                <div className="dm-hero__preview-item">
                  <div className="dm-hero__preview-left">
                    <CheckCircle2
                      size={17}
                      color="var(--color-success)"
                      aria-hidden="true"
                    />
                    <div>
                      <div className="dm-hero__preview-title">
                        Morning standup summary
                      </div>
                      <div className="dm-hero__preview-meta">Completed · 9:15 AM</div>
                    </div>
                  </div>
                  <span className="dm-priority-tag dm-priority-tag--done">
                    Done
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section id="features" className="dm-section">
          <div className="dm-section__head">
            <span className="dm-section__eyebrow">Features</span>
            <h2 className="dm-section__title">
              Everything you need for a structured day
            </h2>
            <p className="dm-section__subtitle">
              Designed to keep planning lightweight while giving your reminders
              clear priority and visibility.
            </p>
          </div>

          <div className="dm-features-grid">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} hoverable>
                  <div className="dm-icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="dm-card-copy-title">{feature.title}</h3>
                  <p className="dm-card-copy-text">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="how-it-works" className="dm-steps-band">
          <div className="dm-section">
            <div className="dm-section__head">
              <span className="dm-section__eyebrow">How It Works</span>
              <h2 className="dm-section__title">
                From sign-up to organized in three simple steps
              </h2>
              <p className="dm-section__subtitle">
                Start quickly without complex setup or overwhelming workflows.
              </p>
            </div>

            <div className="dm-steps-grid">
              {HOW_IT_WORKS.map((item) => (
                <Card key={item.step} hoverable>
                  <div className="dm-step-number" aria-hidden="true">
                    {item.step}
                  </div>
                  <h3 className="dm-card-copy-title">{item.title}</h3>
                  <p className="dm-card-copy-text">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="benefits" className="dm-section">
          <div className="dm-section__head">
            <span className="dm-section__eyebrow">Benefits</span>
            <h2 className="dm-section__title">
              Built to bring calm clarity to busy schedules
            </h2>
            <p className="dm-section__subtitle">
              Keep your focus on meaningful work with a workspace that stays out
              of your way.
            </p>
          </div>

          <div className="dm-benefits-grid">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} hoverable>
                  <div className="dm-icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="dm-card-copy-title">{benefit.title}</h3>
                  <p className="dm-card-copy-text">{benefit.description}</p>
                </Card>
              );
            })}
          </div>

          <div className="dm-cta-banner">
            <div>
              <h3 className="dm-card-copy-title" style={{ fontSize: 'var(--font-size-xl)' }}>
                Ready to organize your day with DailyMate?
              </h3>
              <p className="dm-card-copy-text">
                Create a free account or log in to access your workspace.
              </p>
            </div>
            <div className="dm-hero__cta">
              {isAuthenticated ? (
                <Button variant="primary" onClick={() => navigate('/dashboard')}>
                  Go to Dashboard
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={() => navigate('/login')}>
                    Login
                  </Button>
                  <Button variant="primary" onClick={() => navigate('/register')}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      Get Started
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </Button>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="dm-footer">
        <div className="dm-footer__inner">
          <BrandMark to="/" />

          <div className="dm-footer__links">
            <a className="dm-nav__link" href="#features">
              Features
            </a>
            <a className="dm-nav__link" href="#how-it-works">
              How It Works
            </a>
            <Link className="dm-nav__link" to="/login">
              Login
            </Link>
            <Link className="dm-nav__link" to="/register">
              Register
            </Link>
          </div>

          <p className="dm-footer__copy">
            &copy; {new Date().getFullYear()} DailyMate. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
