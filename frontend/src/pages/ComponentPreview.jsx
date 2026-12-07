import { useState } from 'react';
import {
  CheckCircle2,
  CheckSquare,
  Mail,
  Search,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import './ComponentPreview.css';

const COLOR_SWATCHES = [
  { name: 'Primary', hex: '#2563EB' },
  { name: 'Background', hex: '#F8FAFC' },
  { name: 'Surface', hex: '#FFFFFF' },
  { name: 'Success', hex: '#16A34A' },
  { name: 'Danger', hex: '#DC2626' },
  { name: 'Border', hex: '#E2E8F0' },
];

/**
 * DailyMate UI foundation and reusable component preview page.
 */
function ComponentPreview() {
  const [taskTitle, setTaskTitle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickNote, setQuickNote] = useState('');
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);

  const handleToggleLoading = () => {
    setIsLoadingDemo((prev) => !prev);
  };

  return (
    <div className="dm-preview">
      <header className="dm-preview__header">
        <div className="dm-preview__header-inner">
          <div className="dm-preview__brand">
            <div className="dm-preview__logo" aria-hidden="true">
              <CheckSquare size={22} />
            </div>
            <div>
              <h1 className="dm-preview__brand-title">DailyMate</h1>
              <p className="dm-preview__brand-sub">
                Modern Productivity Workspace
              </p>
            </div>
          </div>

          <span className="dm-preview__badge">
            <Sparkles size={14} aria-hidden="true" />
            Component Preview
          </span>
        </div>
      </header>

      <main className="dm-preview__main">
        <section className="dm-preview__welcome" aria-labelledby="welcome-heading">
          <div className="dm-preview__welcome-copy">
            <span className="dm-preview__eyebrow">Welcome to DailyMate</span>
            <h2 id="welcome-heading" className="dm-preview__welcome-title">
              Plan your day with clarity and calm.
            </h2>
            <p className="dm-preview__welcome-text">
              This preview showcases the core DailyMate design tokens and
              reusable UI primitives — Buttons, Inputs, and Cards — built on a
              clean, responsive light theme.
            </p>
          </div>

          <div className="dm-preview__welcome-actions">
            <Button variant="primary" size="lg">
              Primary Action
            </Button>
            <Button variant="outline" size="lg">
              Secondary View
            </Button>
          </div>
        </section>

        <section className="dm-preview__section" aria-labelledby="buttons-heading">
          <div className="dm-preview__section-header">
            <h2 id="buttons-heading" className="dm-preview__section-title">
              Buttons
            </h2>
            <p className="dm-preview__section-desc">
              Four core variants with interactive disabled and loading states.
            </p>
          </div>

          <Card>
            <div className="dm-preview__button-groups">
              <div>
                <p className="dm-preview__group-label">Variants</p>
                <div className="dm-preview__row">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="danger">Danger</Button>
                </div>
              </div>

              <div>
                <p className="dm-preview__group-label">Disabled &amp; Loading States</p>
                <div className="dm-preview__row">
                  <Button variant="primary" disabled>
                    Disabled Primary
                  </Button>
                  <Button variant="outline" disabled>
                    Disabled Outline
                  </Button>
                  <Button variant="primary" loading>
                    Saving Changes
                  </Button>
                  <Button
                    variant="secondary"
                    loading={isLoadingDemo}
                    onClick={handleToggleLoading}
                  >
                    {isLoadingDemo ? 'Loading...' : 'Toggle Loading'}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </section>

        <section className="dm-preview__section" aria-labelledby="inputs-heading">
          <div className="dm-preview__section-header">
            <h2 id="inputs-heading" className="dm-preview__section-title">
              Inputs
            </h2>
            <p className="dm-preview__section-desc">
              Accessible form controls with labels, optional icons, validation
              errors, and disabled states.
            </p>
          </div>

          <Card>
            <div className="dm-preview__input-grid">
              <Input
                label="Task Title"
                placeholder="e.g., Prepare sprint review notes"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                helperText="Keep task titles concise and actionable."
              />

              <Input
                label="Search Workspace"
                placeholder="Search tasks, tags, or notes..."
                icon={Search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <Input
                label="Notification Email"
                type="email"
                placeholder="you@dailymate.app"
                icon={<Mail size={17} />}
                error="Please enter a valid email address."
              />

              <Input
                label="Workspace Plan"
                value="DailyMate Personal (Read-only)"
                disabled
                readOnly
              />
            </div>
          </Card>
        </section>

        <section className="dm-preview__section" aria-labelledby="cards-heading">
          <div className="dm-preview__section-header">
            <h2 id="cards-heading" className="dm-preview__section-title">
              Cards
            </h2>
            <p className="dm-preview__section-desc">
              Consistent surfaces with unified padding, borders, rounded
              corners, and subtle elevation.
            </p>
          </div>

          <div className="dm-preview__card-grid">
            <Card
              title="Today's Focus"
              subtitle="Sample checklist layout"
              headerAction={<span className="dm-preview__pill">On Track</span>}
              hoverable
              footer={
                <div className="dm-preview__card-footer-row">
                  <span className="dm-preview__muted">3 of 3 items</span>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              }
            >
              <ul className="dm-preview__checklist">
                <li className="dm-preview__checklist-item">
                  <CheckCircle2
                    size={16}
                    className="dm-preview__icon-success"
                    aria-hidden="true"
                  />
                  <span>Design tokens &amp; global styles</span>
                </li>
                <li className="dm-preview__checklist-item">
                  <CheckCircle2
                    size={16}
                    className="dm-preview__icon-success"
                    aria-hidden="true"
                  />
                  <span>Reusable Button, Input &amp; Card</span>
                </li>
                <li className="dm-preview__checklist-item">
                  <CheckCircle2
                    size={16}
                    className="dm-preview__icon-success"
                    aria-hidden="true"
                  />
                  <span>Responsive component preview</span>
                </li>
              </ul>
            </Card>

            <Card
              title="Quick Capture"
              subtitle="Composed card + input + button"
              hoverable
              footer={
                <div className="dm-preview__card-footer-row">
                  <span className="dm-preview__muted">UI preview only</span>
                  <Button variant="primary" size="sm">
                    Add Note
                  </Button>
                </div>
              }
            >
              <Input
                label="Quick Note"
                placeholder="Jot down a thought..."
                value={quickNote}
                onChange={(e) => setQuickNote(e.target.value)}
              />
            </Card>

            <Card
              title="Design Palette"
              subtitle="Core DailyMate theme tokens"
              hoverable
              footer={
                <div className="dm-preview__card-footer-row">
                  <span className="dm-preview__muted">Light theme active</span>
                  <Button variant="secondary" size="sm">
                    Tokens Ready
                  </Button>
                </div>
              }
            >
              <div className="dm-preview__swatches">
                {COLOR_SWATCHES.map((swatch) => (
                  <div key={swatch.name} className="dm-preview__swatch">
                    <span
                      className="dm-preview__swatch-dot"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span>
                      {swatch.name} ({swatch.hex})
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ComponentPreview;
