import "./Card.css";

export default function Card({
  children,
  as: Component = "div",
  variant = "default",
  padding = "md",
  hoverable = false,
  className = "",
  ...props
}) {
  const classes = [
    "mk-card",
    `mk-card--${variant}`,
    `mk-card--padding-${padding}`,
    hoverable && "mk-card--hoverable",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component {...props} className={classes}>
      {children}
    </Component>
  );
}

export function CardHeader({ children, className = "", ...props }) {
  return (
    <div {...props} className={`mk-card__header ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = "", ...props }) {
  return (
    <div {...props} className={`mk-card__body ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = "", ...props }) {
  return (
    <div {...props} className={`mk-card__footer ${className}`}>
      {children}
    </div>
  );
}
