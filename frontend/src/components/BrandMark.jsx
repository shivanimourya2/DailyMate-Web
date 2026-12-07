import { CheckSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

function BrandMark({ to = '/', subtitle }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        color: 'var(--color-text)',
        textDecoration: 'none',
      }}
    >
      <span
        style={{
          width: '38px',
          height: '38px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--color-primary)',
          color: '#ffffff',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)',
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        <CheckSquare size={20} />
      </span>
      <span style={{ display: 'flex', flexDirection: 'column' }}>
        <span
          style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          DailyMate
        </span>
        {subtitle && (
          <span
            style={{
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-text-secondary)',
            }}
          >
            {subtitle}
          </span>
        )}
      </span>
    </Link>
  );
}

export default BrandMark;
