import "./Badge.css";

export default function Badge({
  children,
  variant = "default",
  size = "md",
  dot = false,
  icon,
  className = "",
  ...props
}) {
  const classes = [
    "mk-badge",
    `mk-badge--${variant}`,
    `mk-badge--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span {...props} className={classes}>
      {dot && <span className="mk-badge__dot" aria-hidden="true" />}

      {icon && (
        <span className="mk-badge__icon" aria-hidden="true">
          {icon}
        </span>
      )}

      <span className="mk-badge__label">{children}</span>
    </span>
  );
}
