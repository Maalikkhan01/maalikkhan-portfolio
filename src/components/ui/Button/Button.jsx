import "./Button.css";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  type = "button",
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  onClick,
  target,
  rel,
  ...props
}) {
  const isDisabled = disabled || loading;

  const classes = [
    "mk-button",
    `mk-button--${variant}`,
    `mk-button--${size}`,
    fullWidth && "mk-button--full",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const safeRel =
    target === "_blank"
      ? [
          ...new Set([
            ...(rel || "").split(/\s+/).filter(Boolean),
            "noopener",
            "noreferrer",
          ]),
        ].join(" ")
      : rel;

  const content = (
    <>
      {loading ? (
        <span className="mk-button__spinner" aria-hidden="true" />
      ) : (
        leftIcon && (
          <span className="mk-button__icon" aria-hidden="true">
            {leftIcon}
          </span>
        )
      )}

      <span className="mk-button__label">{children}</span>

      {!loading && rightIcon && (
        <span className="mk-button__icon" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        {...props}
        className={classes}
        href={isDisabled ? undefined : href}
        target={isDisabled ? undefined : target}
        rel={safeRel}
        role={isDisabled ? "link" : undefined}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : props.tabIndex}
        onClick={isDisabled ? undefined : onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...props}
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
