import { Loader2 } from 'lucide-react';
import './Button.css';

const VALID_VARIANTS = new Set(['primary', 'secondary', 'outline', 'danger']);
const VALID_SIZES = new Set(['sm', 'md', 'lg']);

/**
 * Reusable button supporting primary, secondary, outline, and danger variants,
 * plus disabled and loading states.
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  loading = false,
  fullWidth = false,
  className = '',
  ...props
}) {
  const resolvedVariant = VALID_VARIANTS.has(variant) ? variant : 'primary';
  const resolvedSize = VALID_SIZES.has(size) ? size : 'md';
  const isDisabled = disabled || loading;

  const classes = [
    'dm-btn',
    `dm-btn--${resolvedVariant}`,
    `dm-btn--${resolvedSize}`,
    fullWidth ? 'dm-btn--full' : '',
    loading ? 'dm-btn--loading' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <Loader2 className="dm-btn__spinner" size={16} aria-hidden="true" />
      )}
      <span>{children}</span>
    </button>
  );
}

export default Button;
