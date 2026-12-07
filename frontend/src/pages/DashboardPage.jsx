import { CheckCircle2, LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAuth } from '../context/useAuth';
import './DashboardPage.css';

function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="dm-dashboard">
      <header className="dm-dashboard__nav">
        <div className="dm-dashboard__nav-inner">
          <BrandMark to="/dashboard" subtitle="Workspace" />

          <div className="dm-dashboard__user-actions">
            <span className="dm-dashboard__user-pill">
              <User size={15} aria-hidden="true" />
              <span>{user?.name || 'DailyMate User'}</span>
            </span>

            <Button variant="outline" size="sm" onClick={handleLogout}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <LogOut size={15} aria-hidden="true" />
                Log Out
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main className="dm-dashboard__main">
        <Card
          className="dm-dashboard__welcome-card"
          padding="lg"
          footer={
            <div className="dm-dashboard__meta">
              <span>Signed in as {user?.email}</span>
              <Button variant="secondary" size="sm" onClick={handleLogout}>
                Sign Out
              </Button>
            </div>
          }
        >
          <span className="dm-dashboard__status">
            <CheckCircle2 size={14} aria-hidden="true" />
            Authenticated Session
          </span>

          <h1 className="dm-dashboard__title">
            Welcome{user?.name ? `, ${user.name}` : ''}!
          </h1>

          <p className="dm-dashboard__copy">
            You are signed in to DailyMate. This protected dashboard placeholder
            confirms your account authentication flow is active and ready for
            upcoming reminder management features.
          </p>
        </Card>
      </main>
    </div>
  );
}

export default DashboardPage;
