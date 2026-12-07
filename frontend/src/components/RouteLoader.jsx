import { Loader2 } from 'lucide-react';

function RouteLoader() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        color: 'var(--color-text-secondary)',
      }}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="dm-btn__spinner" size={28} color="var(--color-primary)" />
      <span style={{ fontSize: 'var(--font-size-sm)' }}>
        Checking your DailyMate session...
      </span>
    </div>
  );
}

export default RouteLoader;
