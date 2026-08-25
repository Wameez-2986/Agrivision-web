import Image from "next/image";
import Badge from "@/components/ui/Badge";

export default function FeatureSection({
  badge,
  badgeVariant = "agri",
  moduleNumber,
  title,
  shortDesc,
  fullDesc,
  capabilities = [],
  points = [],
  image,
  imageCaption,
  imageReverse = false,
  className = "",
}) {
  const items = capabilities.length > 0 ? capabilities : points;

  return (
    <div
      className={`bg-cream-100/70 border border-border-subtle rounded-sm p-6 sm:p-10 lg:p-12 ${className}`}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
          imageReverse ? "lg:flex-row-reverse" : ""
        }`}
      >
        {/* Text Column */}
        <div
          className={`flex flex-col items-start ${
            image ? "lg:col-span-6" : "lg:col-span-12 max-w-3xl"
          } ${imageReverse ? "order-1 lg:order-2" : "order-1"}`}
        >
          <div className="flex items-center gap-3 mb-4">
            <Badge variant={badgeVariant}>{badge}</Badge>
            {moduleNumber && (
              <span className="text-xs font-mono text-soil-700">
                MODULE {moduleNumber}
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-forest-950 mb-3">
            {title}
          </h3>

          {shortDesc && (
            <p className="text-sm font-medium text-soil-700 mb-3">
              {shortDesc}
            </p>
          )}

          <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed mb-6 font-light">
            {fullDesc}
          </p>

          {items.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full pt-4 border-t border-border-subtle text-xs text-charcoal-800">
              {items.map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-agri-600 font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Optional Image Column */}
        {image && (
          <div
            className={`lg:col-span-6 ${
              imageReverse ? "order-2 lg:order-1" : "order-2"
            }`}
          >
            <div className="bg-white border border-border-strong/60 p-2.5 sm:p-3 rounded-sm shadow-xs">
              <div className="relative aspect-[4/3] rounded-xs overflow-hidden">
                <Image
                  src={image}
                  alt={imageCaption || title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {imageCaption && (
                <div className="mt-2.5 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                  <span>AGRIVISION INTERFACE</span>
                  <span className="text-soil-700 font-sans font-medium">
                    {imageCaption}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
