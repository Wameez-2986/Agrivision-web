import Image from "next/image";
import Badge from "@/components/ui/Badge";

export default function FeatureGrid({ features = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {features.map((item) => (
        <div
          key={item.id}
          className="bg-cream-50 border border-border-subtle p-6 sm:p-8 rounded-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <Badge variant="forest" size="sm">
                {item.badge}
              </Badge>
              <span className="text-xs font-mono text-soil-700">
                MODULE {item.moduleNumber}
              </span>
            </div>

            <h4 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 mb-1">
              {item.title}
            </h4>

            {item.tagline && (
              <p className="text-xs font-medium text-soil-700 mb-3">
                {item.tagline}
              </p>
            )}

            <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed mb-4 font-light">
              {item.desc}
            </p>

            {item.image && (
              <div className="relative aspect-[16/9] rounded-xs overflow-hidden border border-border-subtle my-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            )}

            {item.details && (
              <ul className="space-y-2 pt-3 border-t border-border-subtle/70 text-xs text-charcoal-700">
                {item.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="text-agri-600 font-bold">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 pt-3 border-t border-border-subtle/60 text-[11px] text-soil-700 font-mono">
            AgriVision Android Module
          </div>
        </div>
      ))}
    </div>
  );
}
