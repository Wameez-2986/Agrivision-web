import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function FarmerPerspective() {
  const capabilities = [
    {
      title: "List Harvest Products",
      desc: "Publish crop listings with photos, crop variety name, harvest readiness date, and packaging details.",
    },
    {
      title: "Set Price & Quantity",
      desc: "Specify exact volumes available (in quintals or kilograms) and establish minimum price expectations.",
    },
    {
      title: "Inspect Live Mandi Rates",
      desc: "Benchmark produce valuations against official APMC wholesale mandi feeds across nearby districts.",
    },
    {
      title: "AI Disease Detection",
      desc: "Photograph affected plant leaves to receive instant visual diagnosis indicators and preventative field steps.",
    },
    {
      title: "Discover Subsidy Schemes",
      desc: "Access verified summaries of central and state governmental schemes for machinery, seeds, and irrigation.",
    },
    {
      title: "Localized Weather Forecasts",
      desc: "Check hyper-local rainfall probabilities and temperature patterns before planning sowing or harvest days.",
    },
    {
      title: "Agricultural News Circulars",
      desc: "Stay updated with official bulletins, pest advisories, and procurement policies from trusted departments.",
    },
    {
      title: "Manage Active Inventory",
      desc: "Update stock status, adjust pricing based on market fluctuations, and archive sold harvest lots.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-cream-50 border-b border-border-subtle">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text and Features Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <Badge variant="forest" className="mb-4">Farmer Perspective</Badge>
            <SectionHeading
              title="A complete field companion for Indian cultivators."
              description="AgriVision puts essential agronomic tools, market intelligence, and sales capabilities into a straightforward Android app built for practical field use."
              className="mb-8"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {capabilities.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-4 bg-cream-100/60 border border-border-subtle rounded-sm"
                >
                  <span className="text-[10px] font-mono text-agri-700 block mb-1">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm font-serif font-bold text-forest-950 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-charcoal-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Photography Column */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
              <div className="relative aspect-[4/5] rounded-xs overflow-hidden">
                <Image
                  src="/images/farmer_crop.jpg"
                  alt="Farmer holding healthy crop in rural India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                <span>FARMER EXPERIENCE</span>
                <span className="text-soil-700 font-sans font-medium">Cultivator Autonomy</span>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
