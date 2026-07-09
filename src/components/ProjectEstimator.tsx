import { useMemo, useState } from "react";
import { Slider } from "@radix-ui/react-slider";
type ServiceType = "design" | "development" | "both";
type Timeline = "regular" | "fast" | "rush";
export default function ProjectEstimator() {
  const [serviceType, setServiceType] =
    useState<ServiceType>("both");

  const [pages, setPages] = useState(5);

  const [needContent, setNeedContent] = useState(false);
  const [needSEO, setNeedSEO] = useState(false);

  const [timeline, setTimeline] =
    useState<Timeline>("regular");

  const calculatePrice = () => {
    let base = 499;
    let perPage = 200;

    if (serviceType === "design") {
      base = 399;
      perPage = 100;
    }

    if (serviceType === "development") {
      base = 199;
      perPage = 100;
    }

    let total = Math.max(
      base,
      base + (pages - 1) * perPage
    );

    if (needContent) {
      total += pages * 50;
    }

    if (needSEO) {
      total += pages * 50;
    }

    if (timeline === "rush") {
      total += pages * 100;
    }

    if (timeline === "fast") {
      total += pages * 25;
    }

    return total;
  };

  const calculateAgencyCost = () => {
    const perPage =
      serviceType === "both" ? 1000 : 400;

    return 8000 + (pages - 1) * perPage;
  };

  const calculateFreelancerCost = () => {
    const perPage =
      serviceType === "both" ? 500 : 200;

    return 3000 + (pages - 1) * perPage;
  };

  const yourPrice = useMemo(
    () => calculatePrice(),
    [serviceType, pages, needContent, needSEO, timeline]
  );

  const agencyPrice = useMemo(
    () => calculateAgencyCost(),
    [serviceType, pages]
  );

  const freelancerPrice = useMemo(
    () => calculateFreelancerCost(),
    [serviceType, pages]
  );

  return (
    <section
      id="calculator-section"
      className="bg-background py-16 md:py-28 px-4 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-muted-foreground uppercase tracking-[0.3em] text-xs font-mono mb-4">
            Try project estimation calculator
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-normal leading-tight">
            Get premium website within your budget
          </h2>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden">
          {/* LEFT */}
          <div className="bg-[#0D0D0D] p-8 lg:p-12 divide-y divide-[#1E1E1E]">
            {/* Service Type */}
            <div className="pb-10">
              <h3 className="text-xl mb-6">
                What kind of service do you need?
              </h3>

              <div className="space-y-4">
                <RadioOption
                  active={serviceType === "design"}
                  label="Only Design"
                  onClick={() =>
                    setServiceType("design")
                  }
                />

                <RadioOption
                  active={serviceType === "development"}
                  label="Only Development"
                  onClick={() =>
                    setServiceType("development")
                  }
                />

                <RadioOption
                  active={serviceType === "both"}
                  label="Design + Development"
                  onClick={() =>
                    setServiceType("both")
                  }
                />
              </div>
            </div>

            {/* Pages */}
            <div className="py-10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl">
                  Number of Pages
                </h3>

                <span className="text-[#FF5656] text-xl">
                  {pages}
                </span>
              </div>

              <Slider
                value={[pages]}
                min={1}
                max={30}
                step={1}
                onValueChange={(value) =>
                setPages(value[0] ?? 1)
            }
              />

              <div className="flex justify-between mt-3 text-sm text-muted-foreground">
                <span>1</span>
                <span>30</span>
              </div>
            </div>

            {/* Addons */}
            <div className="py-10">
              <h3 className="text-xl mb-6">
                Add-ons
              </h3>

              <div className="space-y-5">
                <CheckboxOption
                  checked={needContent}
                  onClick={() =>
                    setNeedContent(!needContent)
                  }
                  label="I will need help with content"
                  price="+$50/pages"
                />

                <CheckboxOption
                  checked={needSEO}
                  onClick={() =>
                    setNeedSEO(!needSEO)
                  }
                  label="I want to optimize my website for SEO"
                  price="+$50/pages"
                />
              </div>
            </div>

            {/* Timeline */}
            <div className="pt-10">
              <h3 className="text-xl mb-6">
                How fast do you need this?
              </h3>

              <div className="space-y-5">
                <RadioTimeline
                  active={timeline === "rush"}
                  title="Within 7 Days"
                  price="+$100/pages"
                  onClick={() =>
                    setTimeline("rush")
                  }
                />

                <RadioTimeline
                  active={timeline === "fast"}
                  title="Within 14 Days"
                  price="+$25/pages"
                  onClick={() =>
                    setTimeline("fast")
                  }
                />

                <RadioTimeline
                  active={timeline === "regular"}
                  title="Regular Speed (Based on discussion)"
                  price="No extra cost"
                  onClick={() =>
                    setTimeline("regular")
                  }
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="p-8 lg:p-12 border border-white/10 rounded-r-2xl min-h-[717.98px]">
            <h3 className="text-3xl mb-4">
              Estimated Cost
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-10">
              Compare your pricing with agencies,
              freelancers, and Webfluin Studio.
            </p>

            <div className="space-y-6">
              {/* Agency */}
              <div className="bg-muted/50 rounded-2xl p-6 space-y-3">
                <p className="text-muted-foreground">
                  Typical Agency charges minimum
                </p>

                <h4 className="text-4xl font-bold">
                  $
                  {agencyPrice.toLocaleString()}
                </h4>

                <p className="text-sm text-muted-foreground">
                  + Too much extra time & additional
                  cost
                </p>
              </div>

              {/* Freelancer */}
              <div className="bg-muted/50 rounded-2xl p-6 space-y-3">
                <p className="text-muted-foreground">
                  Regular Freelancer charges minimum
                </p>

                <h4 className="text-4xl font-bold">
                  $
                  {freelancerPrice.toLocaleString()}
                </h4>

                <p className="text-sm text-muted-foreground">
                  + Too much headache & back-and-forth
                </p>
              </div>

              {/* Your Price */}
              <div className="bg-gradient-to-r from-pink-500 to-orange-500 text-white rounded-2xl p-6 space-y-3">
                <p>With Webfluin Studio</p>

                <h4 className="text-5xl font-bold">
                  ${yourPrice.toLocaleString()}
                </h4>

                <p className="text-sm text-white/80">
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

function RadioOption({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-4"
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          active
            ? "border-[#FF5656]"
            : "border-white/30"
        }`}
      >
        {active && (
          <div className="w-2 h-2 rounded-full bg-[#FF5656]" />
        )}
      </div>

      <span>{label}</span>
    </button>
  );
}

function CheckboxOption({
  checked,
  label,
  price,
  onClick,
}: {
  checked: boolean;
  label: string;
  price: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
            checked
              ? "border-[#FF5656] bg-[#FF5656]"
              : "border-white/30"
          }`}
        >
          {checked && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              className="w-3 h-3"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          )}
        </div>

        <span className="text-left">
          {label}
        </span>
      </div>

      <span className="text-[#FF5656] text-sm">
        {price}
      </span>
    </button>
  );
}

function RadioTimeline({
  active,
  title,
  price,
  onClick,
}: {
  active: boolean;
  title: string;
  price: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
            active
              ? "border-[#FF5656]"
              : "border-white/30"
          }`}
        >
          {active && (
            <div className="w-2 h-2 rounded-full bg-[#FF5656]" />
          )}
        </div>

        <span>{title}</span>
      </div>

      <span className="text-[#FF5656] text-sm">
        {price}
      </span>
    </button>
  );
}