import React from 'react';
import './common.css';

/**
 * Reusable Button component with multiple variants.
 * Can render as <button> or <a> depending on whether `href` is provided.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} [props.variant='primary'] - Visual variant: primary|secondary|gradient|outline|danger|ghost
 * @param {string} [props.size] - Size modifier: 'sm' for small
 * @param {function} [props.onClick] - Click handler
 * @param {string} [props.href] - URL (renders as anchor)
 * @param {string} [props.target] - Anchor target attribute
 * @param {string} [props.className] - Additional CSS classes
 * @param {string} [props.type='button'] - Button type
 * @param {boolean} [props.disabled] - Disabled state
 * @param {string} [props.icon] - Emoji/icon to display
 */
const Button = ({
  children,
  variant = 'primary',
  size,
  onClick,
  href,
  target,
  className = '',
  type = 'button',
  disabled = false,
  icon,
  ...rest
}) => {
  const classes = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Render as anchor if href is provided
  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={classes}
        {...rest}
      >
        {icon && <span className="btn-icon-label">{icon}</span>}
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      {...rest}
    >
      {icon && <span className="btn-icon-label">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
