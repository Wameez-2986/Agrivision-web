import PageContainer from "@/components/layout/PageContainer";
import SectionHeading from "@/components/ui/SectionHeading";
import { INSTALLATION_STEPS } from "@/data/download";

export default function InstallationGuide() {
  return (
    <section id="installation-guide" className="py-20 md:py-28 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer size="narrow">
        <SectionHeading
          eyebrow="Step-by-Step Instructions"
          title="How to install AgriVision on Android."
          description="Installing an APK package directly is simple. Follow these five verified steps to install the app safely on your smartphone."
          align="center"
          className="mb-16"
        />

        <div className="flex flex-col gap-5">
          {INSTALLATION_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-cream-50 border border-border-subtle p-6 rounded-sm flex items-start gap-5 shadow-2xs"
            >
              <div className="w-10 h-10 rounded-full bg-forest-900 text-wheat-200 flex-shrink-0 flex items-center justify-center font-mono font-bold text-sm shadow-2xs">
                {item.step}
              </div>

              <div className="flex flex-col">
                <h3 className="text-lg font-serif font-bold text-forest-950 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Standard Android Security Note */}
        <div className="mt-8 p-5 bg-white border border-border-subtle rounded-sm text-xs text-charcoal-700 leading-relaxed">
          <strong className="text-forest-950 font-serif block mb-1">
            Android Security Note:
          </strong>
          Android devices protect users by requesting confirmation before installing applications from web browsers or file managers. AgriVision is distributed directly as an official standalone APK package.
        </div>
      </PageContainer>
    </section>
  );
}
