export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}) {
  const isDark = theme === "dark";
  const alignmentClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignmentClass} ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-2 mb-3">
          {align === "center" && (
            <span
              className={`h-px w-6 ${isDark ? "bg-wheat-400/40" : "bg-agri-600/40"}`}
            />
          )}
          <span
            className={`text-xs font-semibold tracking-wider uppercase ${
              isDark ? "text-wheat-300" : "text-agri-700"
            }`}
          >
            {eyebrow}
          </span>
          <span
            className={`h-px w-6 ${isDark ? "bg-wheat-400/40" : "bg-agri-600/40"}`}
          />
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] font-serif ${
          isDark ? "text-cream-50" : "text-forest-950"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-cream-200/80" : "text-charcoal-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
