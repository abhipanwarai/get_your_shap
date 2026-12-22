// Single source of truth for selling "Lose Fat in 6 Months"
// US / Global visitors default to USD ($3.99 on Gumroad).
// Visitors located in India automatically switch to INR (₹399 on SuperProfile).
// Manual toggle and URL parameter (?region=usd or ?region=inr) override auto-detection.

window.PRODUCT_CONFIG = {
  title: "Lose Fat in 6 Months",
  subtitle: "The Complete 26-Week Transformation Guide",
  coachName: "Your Coach",
  brandTagline: "Eat smart • Train right • Sleep well • Stay consistent",

  // Default region (shown to Meta Ads crawlers, SEO, US, and global visitors)
  defaultRegion: "usd",
  autoDetectLocation: true,

  // Active fallback values (populated dynamically on load by app.js)
  price: 3.99,
  currency: "USD",
  currencySymbol: "$",
  priceFormatted: "$3.99",
  billingNote: "One-time payment. Instant PDF download.",
  checkoutUrl: "https://factabhi.gumroad.com/l/lose_fat_6_months",
  checkoutProviderName: "Gumroad",

  regions: {
    usd: {
      code: "usd",
      label: "US / Global ($3.99)",
      price: 3.99,
      currency: "USD",
      currencySymbol: "$",
      priceFormatted: "$3.99",
      checkoutUrl: "https://factabhi.gumroad.com/l/lose_fat_6_months",
      checkoutProviderName: "Gumroad"
    },
    inr: {
      code: "inr",
      label: "India (₹399)",
      price: 399,
      currency: "INR",
      currencySymbol: "₹",
      priceFormatted: "₹399",
      checkoutUrl: "https://superprofile.bio/vp/get_your_shap_now",
      checkoutProviderName: "SuperProfile"
    }
  },

  supportEmail: "",

  specs: {
    pages: 78,
    weeks: 26,
    chapters: 18,
    mealDays: 14,
    workoutPaths: 2,
    appendices: 10,
    format: "PDF (Printable + Phone-Ready)",
    version: "Complete Edition"
  }
};
