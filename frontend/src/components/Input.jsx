import { createElement, isValidElement, useId } from 'react';
import './Input.css';

/**
 * Reusable text input with optional label, icon, helper text, error state,
 * and disabled styling.
 */
function Input({
  id,
  label,
  type = 'text',
  placeholder,
  error,
  helperText,
  disabled = false,
  icon,
  rightElement,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const messageId = `${inputId}-message`;
  const hasError = Boolean(error);

  const renderIcon = () => {
    if (!icon) return null;
    if (isValidElement(icon)) return icon;
    if (typeof icon === 'function' || typeof icon === 'object') {
      return createElement(icon, { size: 17, 'aria-hidden': true });
    }
    return icon;
  };

  const renderedIcon = renderIcon();

  const inputClasses = [
    'dm-field__input',
    renderedIcon ? 'dm-field__input--with-icon' : '',
    rightElement ? 'dm-field__input--with-right' : '',
    hasError ? 'dm-field__input--error' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={['dm-field', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="dm-field__label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <div className="dm-field__control">
        {renderedIcon && (
          <span className="dm-field__icon" aria-hidden="true">
            {renderedIcon}
          </span>
        )}
        <input
          id={inputId}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError || helperText ? messageId : undefined}
          {...props}
        />
        {rightElement && (
          <div className="dm-field__right">{rightElement}</div>
        )}
      </div>

      {hasError ? (
        <span id={messageId} className="dm-field__error" role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span id={messageId} className="dm-field__helper">
          {helperText}
        </span>
      ) : null}
    </div>
  );
}

export default Input;
