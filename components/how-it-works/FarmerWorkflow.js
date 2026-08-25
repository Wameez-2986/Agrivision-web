import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";

export default function FarmerWorkflow() {
  const steps = [
    {
      num: "01",
      title: "Create an account",
      desc: "Install the AgriVision Android APK, open the application, and register with your mobile phone number. Select Farmer mode to access the producer dashboard.",
    },
    {
      num: "02",
      title: "List your products",
      desc: "Navigate to the Marketplace section and tap Create Listing. Enter your crop variety name, upload photos if desired, and specify harvest readiness.",
    },
    {
      num: "03",
      title: "Set price and quantity",
      desc: "Reference current regional APMC mandi rates inside the app, then define your available volume (in quintals) and set your target farmgate price per unit.",
    },
    {
      num: "04",
      title: "Let buyers discover your products",
      desc: "Your produce listing is instantly published to the regional marketplace, making it visible to verified institutional buyers, wholesalers, and processors.",
    },
    {
      num: "05",
      title: "Connect directly with buyers",
      desc: "Receive direct incoming phone calls from interested buyers. Agree on inspection, payment, and pickup details with zero middleman deductions.",
    },
  ];

  return (
    <section id="farmer-workflow" className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer>
        <SectionHeading
          eyebrow="Farmer Experience Pathway"
          title="From harvest listing to direct buyer connection."
          description="A clear 5-step operational workflow that gives cultivators full ownership over pricing, volume, and trade relationships."
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Steps Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-cream-50 border border-border-subtle p-6 rounded-sm flex items-start gap-5 relative"
              >
                <div className="w-11 h-11 rounded-full bg-forest-900 text-wheat-200 flex-shrink-0 flex items-center justify-center font-mono font-bold text-sm shadow-2xs">
                  {step.num}
                </div>

                <div className="flex flex-col">
                  <h3 className="text-xl font-serif font-bold text-forest-950 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Side Showcase Column */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="bg-white border border-border-strong/60 p-3 rounded-sm shadow-xs">
              <div className="relative aspect-[4/5] rounded-xs overflow-hidden">
                <Image
                  src="/images/farmer_crop.jpg"
                  alt="Farmer inspecting crop produce in rural India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-[11px] font-mono text-charcoal-500 flex justify-between px-1">
                <span>FARMER WORKFLOW</span>
                <span className="text-soil-700 font-sans font-medium">Step 01 - 05</span>
              </div>
            </div>

            <div className="mt-6 p-5 bg-cream-50 border border-border-subtle rounded-sm">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="agri" size="sm">Producer Guarantee</Badge>
              </div>
              <p className="text-xs text-charcoal-700 leading-relaxed">
                You maintain 100% control over the price you set. AgriVision charges no commission and does not withhold contact information.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
