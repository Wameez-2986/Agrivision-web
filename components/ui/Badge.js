export default function Badge({
  children,
  variant = "agri",
  className = "",
  size = "md",
}) {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-[11px]",
    md: "px-2.5 py-1 text-xs",
  };

  const variantStyles = {
    agri: "bg-agri-100 text-agri-700 border border-agri-600/20 font-medium",
    forest: "bg-forest-900 text-wheat-100 border border-forest-800 font-medium",
    wheat: "bg-wheat-100 text-wheat-700 border border-wheat-500/30 font-medium",
    soil: "bg-soil-100 text-soil-800 border border-soil-600/20 font-medium",
    outline: "bg-transparent text-charcoal-700 border border-charcoal-700/20 font-medium",
  };

  return (
    <span
      className={`inline-flex items-center tracking-wide uppercase rounded-sm ${sizeStyles[size] || sizeStyles.md} ${variantStyles[variant] || variantStyles.agri} ${className}`}
    >
      {children}
    </span>
  );
}
