import Link from "next/link";

type ButtonVariant = "primary" | "secondary-light" | "secondary-dark" | "white";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  external?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "btn primary",
  "secondary-light": "btn secondary light",
  "secondary-dark": "btn secondary dark",
  white: "btn white",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  external,
}: ButtonProps) {
  const classes = `${variantClasses[variant]} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes} type="button">
      {children}
    </button>
  );
}
