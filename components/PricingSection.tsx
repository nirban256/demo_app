"use client";

import {
  PRICING_PLANS,
  type BillingMode,
  type PricingTier,
} from "@/lib/cardboard-data";

interface PricingSectionProps {
  billing: BillingMode;
  onBillingChange: (mode: BillingMode) => void;
  onSelectPlan: (tier: PricingTier) => void;
  isStandalonePage?: boolean;
  onBackHome?: () => void;
}

export default function PricingSection({
  billing,
  onBillingChange,
  onSelectPlan,
  isStandalonePage = false,
  onBackHome,
}: PricingSectionProps) {
  const isAnnual = billing === "annual";

  return (
    <section
      id={!isStandalonePage ? "pricing" : undefined}
      className={
        isStandalonePage
          ? "py-14 lg:py-20 px-6"
          : "py-16 lg:py-24 px-6"
      }
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <div className="text-center flex flex-col items-center gap-3">
          {isStandalonePage && onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors mb-2 cursor-pointer"
            >
              ← Back to Home
            </button>
          )}

          {isStandalonePage ? (
            <h1 className="font-display text-[36px] leading-[42px] lg:text-[64px] lg:leading-[70px] tracking-[-1px] font-medium text-light-on-surface dark:text-dark-on-surface text-balance">
              Pricing for every stage of editing
            </h1>
          ) : (
            <h2 className="font-headline text-[30px] leading-[36px] lg:text-[44px] lg:leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Pricing for every stage of editing
            </h2>
          )}

          <p className="font-body text-[18px] leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {isStandalonePage
              ? "Every plan includes the full editing suite. Launch pricing up to 78% off your first month."
              : "Every plan includes the full editing suite."}
          </p>

          {/* Billing Toggle */}
          <div className="mt-2 inline-flex items-center p-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low">
            <button
              type="button"
              onClick={() => onBillingChange("monthly")}
              className={`px-4 py-1.5 rounded-full font-label text-[12px] leading-[16px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                !isAnnual
                  ? "bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface"
                  : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => onBillingChange("annual")}
              className={`px-4 py-1.5 rounded-full font-label text-[12px] leading-[16px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isAnnual
                  ? "bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface"
                  : "text-light-on-surface-variant dark:text-dark-on-surface-variant"
              }`}
            >
              Annual · Save up to 61%
            </button>
          </div>
        </div>

        {/* 4-Tier Pricing Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`card-lift rounded-lg p-6 flex flex-col justify-between gap-6 ${
                plan.recommended
                  ? "border-2 border-accent bg-light-surface-container-lowest dark:bg-dark-surface-container"
                  : "border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low"
              }`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-[20px] leading-[28px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {plan.name}
                  </h3>
                  {plan.recommended && (
                    <span className="font-label text-[12px] leading-[16px] font-semibold text-light-primary dark:text-dark-primary">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="font-headline text-[44px] leading-[50px] tracking-[-0.75px] font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="font-label text-[12px] leading-[16px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {isAnnual ? "/month billed yearly" : "/first month"}
                  </span>
                </div>

                <ul className="flex flex-col gap-2 font-body text-[15px] leading-[23px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={`w-full text-center py-2.5 px-4 rounded-full font-label text-[14px] leading-[20px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  plan.recommended
                    ? "bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface hover:scale-[1.01]"
                    : "border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
                }`}
              >
                Get started
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
