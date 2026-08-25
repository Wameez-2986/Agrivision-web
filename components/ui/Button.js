import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  download,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-forest-900 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-center";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 rounded-sm gap-1.5",
    md: "text-sm px-5 py-2.5 rounded-sm gap-2",
    lg: "text-base px-6 py-3.5 rounded-sm gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-forest-900 hover:bg-forest-800 text-wheat-100 border border-forest-800 shadow-sm active:bg-forest-950",
    secondary:
      "bg-wheat-500 hover:bg-wheat-400 text-forest-950 font-semibold border border-wheat-600 shadow-sm active:bg-wheat-600",
    outline:
      "border border-forest-900/40 text-forest-900 hover:border-forest-900 hover:bg-forest-900/[0.04] active:bg-forest-900/[0.08]",
    ghost:
      "text-forest-900 hover:text-agri-700 hover:bg-forest-900/[0.05] border border-transparent",
    wheatOutline:
      "border border-wheat-500/60 text-wheat-100 hover:border-wheat-400 hover:bg-wheat-500/10",
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.endsWith(".apk");
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClasses}
          download={download}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
