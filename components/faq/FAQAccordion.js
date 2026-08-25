"use client";

import { useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import Badge from "@/components/ui/Badge";
import { FAQ_DATA } from "@/data/faq";

export default function FAQAccordion() {
  // Default open the first question of the first category
  const [openIds, setOpenIds] = useState(["what-is-agrivision"]);

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-16 md:py-24 bg-cream-100/60 border-b border-border-subtle">
      <PageContainer size="narrow">
        <div className="flex flex-col gap-12">
          {FAQ_DATA.map((categoryGroup) => (
            <div key={categoryGroup.category} className="flex flex-col gap-4">
              <div className="flex items-center gap-2 pb-2 border-b border-border-subtle">
                <Badge variant="soil" size="sm">
                  {categoryGroup.category}
                </Badge>
              </div>

              <div className="flex flex-col gap-3">
                {categoryGroup.items.map((item) => {
                  const isOpen = openIds.includes(item.id);
                  const contentId = `faq-content-${item.id}`;
                  const headerId = `faq-header-${item.id}`;

                  return (
                    <div
                      key={item.id}
                      className="bg-cream-50 border border-border-subtle rounded-sm transition-colors overflow-hidden"
                    >
                      <h3>
                        <button
                          id={headerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={contentId}
                          onClick={() => toggleItem(item.id)}
                          className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-cream-200/40 focus-visible:outline-2 focus-visible:outline-forest-900 transition-colors"
                        >
                          <span className="font-serif text-lg sm:text-xl font-medium text-forest-950">
                            {item.question}
                          </span>

                          <span
                            className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center border border-border-subtle bg-white text-forest-900 text-sm font-mono transition-transform duration-200 ${
                              isOpen ? "rotate-45 bg-cream-200" : ""
                            }`}
                            aria-hidden="true"
                          >
                            +
                          </span>
                        </button>
                      </h3>

                      {isOpen && (
                        <div
                          id={contentId}
                          role="region"
                          aria-labelledby={headerId}
                          className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-charcoal-700 leading-relaxed font-light border-t border-border-subtle/50"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
