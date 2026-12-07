import './Card.css';

const VALID_PADDING = new Set(['sm', 'md', 'lg']);

/**
 * Reusable surface container with consistent padding, border, radius, and shadow.
 */
function Card({
  title,
  subtitle,
  headerAction,
  footer,
  padding = 'md',
  hoverable = false,
  className = '',
  children,
  ...props
}) {
  const resolvedPadding = VALID_PADDING.has(padding) ? padding : 'md';
  const hasHeader = Boolean(title || subtitle || headerAction);

  const classes = [
    'dm-card',
    `dm-card--pad-${resolvedPadding}`,
    hoverable ? 'dm-card--hoverable' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={classes} {...props}>
      {hasHeader && (
        <header className="dm-card__header">
          <div className="dm-card__heading">
            {title && <h3 className="dm-card__title">{title}</h3>}
            {subtitle && <p className="dm-card__subtitle">{subtitle}</p>}
          </div>
          {headerAction && (
            <div className="dm-card__action">{headerAction}</div>
          )}
        </header>
      )}

      <div className="dm-card__body">{children}</div>

      {footer && <footer className="dm-card__footer">{footer}</footer>}
    </section>
  );
}

export default Card;
