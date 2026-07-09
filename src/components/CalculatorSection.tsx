"use client";

import { useState } from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

function Slider({
  className = "",
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      className={`relative flex w-full touch-none select-none items-center ${className}`}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-[6px] w-full grow overflow-hidden rounded-full bg-[#1E1E1E]">
        <SliderPrimitive.Range className="absolute h-full bg-[#FF5656]" />
      </SliderPrimitive.Track>

      <SliderPrimitive.Thumb className="block h-5 w-5 rounded-full border-[3px] border-white bg-[#FF5656] transition-all hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#FF5656]/20" />
    </SliderPrimitive.Root>
  );
}

export default function CalculatorSection() {
  const [serviceType, setServiceType] = useState<
    "design" | "development" | "both"
  >("both");

  const [pages, setPages] = useState(5);

  const [needContent, setNeedContent] = useState(false);
  const [needSEO, setNeedSEO] = useState(false);

  const [timeline, setTimeline] = useState<
    "regular" | "fast" | "rush"
  >("regular");

  const calculatePrice = () => {
    let base = 0;
    let perPage = 0;

    switch (serviceType) {
      case "design":
        base = 399;
        perPage = 100;
        break;

      case "development":
        base = 199;
        perPage = 100;
        break;

      case "both":
        base = 499;
        perPage = 200;
        break;
    }

    let total = Math.max(base, base + (pages - 1) * perPage);

    if (needContent) total += pages * 50;
    if (needSEO) total += pages * 50;

    if (timeline === "rush") total += pages * 100;
    if (timeline === "fast") total += pages * 25;

    return total;
  };

  const calculateAgencyCost = () => {
    const perPage = serviceType === "both" ? 1000 : 400;

    return 8000 + (pages - 1) * perPage;
  };

  const calculateFreelancerCost = () => {
    const perPage = serviceType === "both" ? 500 : 200;

    return 3000 + (pages - 1) * perPage;
  };

  return (
    <section
      id="calculator-section"
      className="bg-background py-16 md:py-28 px-4 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs font-mono mb-5">
            Try project estimation calculator
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight max-w-4xl mx-auto">
            Get premium website within your budget
          </h2>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden border border-white/10">
          {/* LEFT */}
          <div className="bg-[#0D0D0D] p-8 lg:p-12 divide-y divide-[#1E1E1E]">
            {/* Service */}
            <div className="pb-10">
              <h3 className="text-xl font-medium mb-8">
                What kind of service do you need?
              </h3>

              <div className="space-y-5">
                {[
                  {
                    label: "Only Design",
                    value: "design",
                  },
                  {
                    label: "Only Development",
                    value: "development",
                  },
                  {
                    label: "Design + Development",
                    value: "both",
                  },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() =>
                      setServiceType(
                        item.value as
                          | "design"
                          | "development"
                          | "both"
                      )
                    }
                    className="flex items-center gap-4"
                  >
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        serviceType === item.value
                          ? "border-[#FF5656]"
                          : "border-white/30"
                      }`}
                    >
                      {serviceType === item.value && (
                        <div className="w-2 h-2 rounded-full bg-[#FF5656]" />
                      )}
                    </div>

                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Pages */}
            <div className="py-10">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-medium">
                  Number of Pages
                </h3>

                <span className="text-[#FF5656] text-lg font-semibold">
                  {pages}
                </span>
              </div>

              <Slider
                value={[pages]}
                onValueChange={(value) => setPages(value[0])}
                min={1}
                max={30}
                step={1}
              />

              <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                <span>1</span>
                <span>30</span>
              </div>
            </div>

            {/* Addons */}
            <div className="py-10">
              <h3 className="text-xl font-medium mb-8">
                Add-ons
              </h3>

              <div className="space-y-6">
                {/* Content */}
                <button
                  onClick={() => setNeedContent(!needContent)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        needContent
                          ? "border-[#FF5656] bg-[#FF5656]"
                          : "border-white/30"
                      }`}
                    >
                      {needContent && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>

                    <span>
                      I will need help with content
                    </span>
                  </div>

                  <span className="text-[#FF5656]">
                    +$50/pages
                  </span>
                </button>

                {/* SEO */}
                <button
                  onClick={() => setNeedSEO(!needSEO)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        needSEO
                          ? "border-[#FF5656] bg-[#FF5656]"
                          : "border-white/30"
                      }`}
                    >
                      {needSEO && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-3 h-3 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={3}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>

                    <span>
                      I want to optimize my website for SEO
                    </span>
                  </div>

                  <span className="text-[#FF5656]">
                    +$50/pages
                  </span>
                </button>
              </div>
            </div>

            {/* Timeline */}
            <div className="pt-10">
              <h3 className="text-xl font-medium mb-8">
                How fast do you need this?
              </h3>

              <div className="space-y-5">
                {[
                  {
                    label: "Within 7 Days",
                    value: "rush",
                    price: "+$100/pages",
                  },
                  {
                    label: "Within 14 Days",
                    value: "fast",
                    price: "+$25/pages",
                  },
                  {
                    label:
                      "Regular Speed (Based on discussion)",
                    value: "regular",
                    price: "",
                  },
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() =>
                      setTimeline(
                        item.value as
                          | "regular"
                          | "fast"
                          | "rush"
                      )
                    }
                    className="w-full flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          timeline === item.value
                            ? "border-[#FF5656]"
                            : "border-white/30"
                        }`}
                      >
                        {timeline === item.value && (
                          <div className="w-2 h-2 rounded-full bg-[#FF5656]" />
                        )}
                      </div>

                      <span>{item.label}</span>
                    </div>

                    {item.price && (
                      <span className="text-[#FF5656]">
                        {item.price}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="p-8 lg:p-12 border-l border-white/10 min-h-[717.98px]">
            <h3 className="text-3xl font-medium mb-4">
              Estimated Cost
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-10 max-w-md">
              Compare pricing and see how much time,
              money, and stress you can save by working
              with Webfluin Studio.
            </p>

            <div className="space-y-6">
              {/* Agency */}
              <div className="rounded-2xl p-6 space-y-3 bg-muted/50 border border-white/5">
                <p className="text-sm text-muted-foreground">
                  Typical Agency charges minimum
                </p>

                <h4 className="text-4xl font-bold">
                  $
                  {calculateAgencyCost().toLocaleString()}
                </h4>

                <p className="text-sm text-muted-foreground">
                  + Too much extra time & additional cost
                </p>
              </div>

              {/* Freelancer */}
              <div className="rounded-2xl p-6 space-y-3 bg-muted/50 border border-white/5">
                <p className="text-sm text-muted-foreground">
                  Regular Freelancer charges minimum
                </p>

                <h4 className="text-4xl font-bold">
                  $
                  {calculateFreelancerCost().toLocaleString()}
                </h4>

                <p className="text-sm text-muted-foreground">
                  + Too much headache & back-and-forth
                </p>
              </div>

              {/* Your Price */}
              <div className="rounded-2xl p-8 space-y-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-2xl">
                <p className="text-sm opacity-90">
                  With Webfluin Studio
                </p>

                <h4 className="text-5xl font-bold tracking-tight">
                  $
                  {calculatePrice().toLocaleString()}
                </h4>

                <p className="text-sm opacity-90">
                  Save your money, time & headache
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}