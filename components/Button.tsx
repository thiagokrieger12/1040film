import Link from "next/link";

type ButtonVariant = "solid" | "outlined" | "white";

interface ButtonProps {
  href?: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  external?: boolean;
}

export default function Button({
  href,
  variant = "solid",
  children,
  className = "",
  onClick,
  external,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    solid: "bg-accent text-white hover:bg-accent-dark",
    outlined:
      "border-2 border-white text-white hover:bg-white/10",
    white:
      "bg-white text-navy hover:bg-gray-100",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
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
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
