export const powerBIRepository = "https://github.com/deva-penumaka/gleaminary-powerbi";

export const reportPages = [
  {
    title: "Executive overview",
    description: "Compare the selected week’s error and bias with the five-week trend. Decide whether a shortfall warrants a closer look or reflects a recurring pattern.",
    filename: "overview.png",
    width: 1392,
    height: 783,
    alt: "Gradient boosting beats the four-week average on WAPE in all five weeks. The largest underforecast occurs the week of June 19, with −9.60% bias.",
  },
  {
    title: "Forecast performance",
    description: "Compare all four models against the four-week average. Check days one through seven before choosing a method for a particular order lead time.",
    filename: "performance.png",
    width: 1392,
    height: 783,
    alt: "The four-model comparison shows 35.55% WAPE for gradient boosting and 39.01% for the four-week average. The seven-day chart shows the lowest error on day four.",
  },
  {
    title: "Stockout intelligence",
    description: "Compare outage hours with forecast errors by store or product. Check whether limited shelf availability could explain a sales drop before cutting an order.",
    filename: "stockouts.png",
    width: 1408,
    height: 792,
    alt: "Stockouts affected 720,716 of 1,750,000 observations. WAPE reached 42.46% for outages of four hours or longer.",
  },
  {
    title: "Store and product rankings",
    description: "Rank stores and products by absolute error, then drill into cities and categories. Use bias and stockout hours to prioritize local reviews.",
    filename: "stores-and-products.png",
    width: 1408,
    height: 792,
    alt: "Product 4 and Store 263 lead their respective absolute error rankings. Adjacent charts break down stockout hours by category and city.",
  },
  {
    title: "Demand planning exceptions",
    description: "Inspect daily overforecasts and underforecasts. The illustrative high-priority flag marks absolute bias of 10% or more for a planner to investigate.",
    filename: "exceptions.png",
    width: 1408,
    height: 792,
    alt: "The daily error chart shows the largest underforecast on June 10. The report flags 8 high-priority days, 10 for review and 17 as routine.",
  },
];

export const dimensions = [
  { name: "DimDate", key: "DateKey", detail: "97 historical dates", sales: true },
  { name: "DimProduct", key: "ProductKey", detail: "865 products", sales: true },
  { name: "DimStore", key: "StoreKey", detail: "898 stores", sales: true },
  { name: "DimAvailability", key: "AvailabilityKey", detail: "3 outage groups", sales: true },
  { name: "DimModel", key: "ModelKey", detail: "4 forecasting models", sales: false },
];

export const warehouse = {
  sales: 4_850_000,
  forecasts: 7_000_000,
};
