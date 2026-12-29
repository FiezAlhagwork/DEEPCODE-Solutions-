import type { FeatureItem, PricingPlan, ServiceItem } from "../types/Home";

// Only structure lives here — every string comes from messages/<locale>.json,
// keyed by `key` under the matching namespace.

export const pricingPlans: PricingPlan[] = [
  { key: "startup", price: 199, currency: "USD" },
  { key: "professional", price: 399, currency: "USD", featured: true },
  { key: "complete", price: 379, currency: "USD" },
];

export const featureItems: FeatureItem[] = [
  {
    key: "impact",
    icon: "M3 17l6-6 4 4 8-9M15 6h6v6",
  },
  {
    key: "quality",
    icon: "M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5",
  },
  {
    key: "innovation",
    icon: "M9 18h6M10 21.500h4M12 2.500a6.500 6.500 0 0 0-4 11.600c.7.600 1 1.200 1 1.900h6c0-.7.300-1.300 1-1.900a6.500 6.500 0 0 0-4-11.600z",
  },
];

export const serviceItems: ServiceItem[] = [
  {
    key: "web",
    code: `<Site>
  <Hero title="brand"/>
  <Gallery cols={3}/>
  <Contact/>
</Site>

speed: "fast"`,
  },
  {
    key: "webApps",
    code: `const app = createApp({
  users: true,
  reports: "live",
  scale: "auto",
})

app.get("/orders")
app.listen()`,
  },
  {
    key: "mobile",
    code: `Screen(
  header: Profile(),
  body: Orders(),
  push: true,
)

build ios
build android`,
  },
  {
    key: "graphic",
    code: `<svg viewBox="0 0 64 64">
  <path d="M12 40
    C12 8 52 8 52 30"
    stroke="#7814b7"/>
</svg>

brand.colors(3)`,
  },
  {
    key: "uiux",
    code: `flow: [
  "open",
  "choose",
  "confirm",
]

button.size = 48
text.contrast = "AA"`,
  },
  {
    key: "hosting",
    code: `$ deploy --prod

ssl:     enabled
backup:  daily
monitor: on

$ status
online`,
  },
];
