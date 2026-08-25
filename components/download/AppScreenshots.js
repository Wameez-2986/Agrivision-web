import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import { SCREENSHOTS_CATALOG } from "@/data/download";

export default function AppScreenshots() {
  return (
    <section className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Application Interface Gallery"
          title="See the AgriVision mobile experience."
          description="Explore the screens across both Farmer and Buyer operational modes. Built with high-contrast text and responsive layout for bright sunlight usability."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SCREENSHOTS_CATALOG.map((item) => (
            <div
              key={item.id}
              className="bg-cream-100/60 border border-border-subtle p-6 rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge
                    variant={
                      item.category === "Farmer Mode"
                        ? "agri"
                        : item.category === "Buyer Mode"
                        ? "wheat"
                        : "soil"
                    }
                    size="sm"
                  >
                    {item.category}
                  </Badge>
                  <span className="text-[10px] font-mono text-charcoal-400 uppercase">
                    {item.id}
                  </span>
                </div>

                {/* Smartphone Screen Placeholder Silhouette */}
                <div className="w-full aspect-[9/16] rounded-[20px] border-2 border-forest-950/80 bg-forest-950 p-2 shadow-xs mb-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="w-12 h-2.5 bg-forest-900 rounded-full mx-auto mb-1.5 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-forest-800"></div>
                  </div>

                  <div className="flex-1 rounded-[14px] bg-cream-50 border border-border-subtle p-3 flex flex-col items-center justify-center text-center">
                    <div className="relative w-8 h-8 mb-2">
                      <Image
                        src="/brand/agrivision-logo.png"
                        alt="AgriVision"
                        fill
                        sizes="32px"
                        className="object-contain"
                      />
                    </div>
                    <span className="font-serif font-bold text-xs text-forest-950">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-soil-700 font-mono mt-1">
                      public/screenshots/{item.filename}
                    </span>
                  </div>

                  <div className="w-14 h-0.5 bg-forest-800 rounded-full mx-auto mt-1.5"></div>
                </div>

                <h3 className="text-lg font-serif font-bold text-forest-950 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle/70 text-[10px] font-mono text-soil-700">
                Placement: public/screenshots/{item.filename}
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
