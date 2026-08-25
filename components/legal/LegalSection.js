export default function LegalSection({
  number,
  title,
  children,
  className = "",
}) {
  return (
    <section className={`pt-6 first:pt-0 border-t border-border-subtle/70 first:border-t-0 ${className}`}>
      <div className="flex items-baseline gap-2 mb-3">
        {number && (
          <span className="text-xs font-mono font-bold text-soil-700">
            {number}.
          </span>
        )}
        <h2 className="text-xl sm:text-2xl font-serif font-bold text-forest-950">
          {title}
        </h2>
      </div>

      <div className="space-y-4 text-charcoal-700 leading-relaxed font-light">
        {children}
      </div>
    </section>
  );
}
