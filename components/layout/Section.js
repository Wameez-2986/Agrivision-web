export default function Section({
  children,
  id,
  className = "",
  spacing = "md",
  background = "default",
  border = "none",
  as: Component = "section",
  ...props
}) {
  const spacingClasses = {
    none: "py-0",
    sm: "py-10 sm:py-14",
    md: "py-14 sm:py-20 lg:py-24",
    lg: "py-20 sm:py-28 lg:py-32",
  };

  const backgroundClasses = {
    default: "bg-cream-50 text-charcoal-900",
    muted: "bg-cream-100/60 text-charcoal-900",
    white: "bg-white text-charcoal-900",
    forest: "bg-forest-950 text-cream-50",
    forestMuted: "bg-forest-900 text-cream-50",
  };

  const borderClasses = {
    none: "",
    top: "border-t border-border-subtle",
    bottom: "border-b border-border-subtle",
    both: "border-y border-border-subtle",
    forestTop: "border-t border-forest-900",
    forestBottom: "border-b border-forest-900",
    forestBoth: "border-y border-forest-900",
  };

  return (
    <Component
      id={id}
      className={`relative w-full ${spacingClasses[spacing] || spacingClasses.md} ${backgroundClasses[background] || backgroundClasses.default} ${borderClasses[border] || borderClasses.none} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
