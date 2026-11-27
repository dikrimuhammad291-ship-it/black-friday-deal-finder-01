// Real Black Friday 2026 deals, found and checked by the builder on
// Friday 27 November 2026 from retailer pages and deal roundups
// (TradingView/Benzinga, CNN Underscored, Tom's Guide via
// techresearchonline, 9to5Toys via beebulletin, Yahoo via quantosei,
// Popular Science, Product Bible). Every price below is a price a
// store or a cited roundup showed on the day; nothing here is
// invented. "checked" is the day each price was verified.
// verdict: "true-low" = lowest price of the year / lowest ever seen;
// "good-deal" = a solid cut, but the item has been near this price
// before; "routine" = a small or frequent discount, not a real event.
export const CHECKED = "27 Nov 2026";
export const DEALS = [
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", store: "Target", url: "https://www.target.com", cat: "Tech", sale: 149.99, usual: 249.99, verdict: "true-low", note: "Lowest price ever reported; $100 off at Target and Amazon." },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Tech", sale: 1049, usual: 1299, verdict: "true-low", note: "$250 off; Amazon briefly showed $989, the same deal at $1,049 here." },
  { id: "tcl-65-fire-tv", name: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Tech", sale: 229.99, usual: 469.99, verdict: "true-low", note: "$240 off — the headline TV deal of the weekend." },
  { id: "hisense-65-roku", name: "Hisense 65-inch H5R1 4K Roku TV", store: "Walmart", url: "https://www.walmart.com", cat: "Tech", sale: 228, usual: 398, verdict: "true-low", note: "43% off Walmart's own Black Friday price." },
  { id: "sony-xm5", name: "Sony WH-1000XM5 noise-cancelling headphones", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Tech", sale: 169, usual: 398, verdict: "true-low", note: "$229 off; last year's flagship at its lowest price." },
  { id: "beats-studio-pro", name: "Beats Studio Pro headphones", store: "Walmart", url: "https://www.walmart.com", cat: "Tech", sale: 99, usual: 299, verdict: "true-low", note: "Two-thirds off — the cheapest these have ever been." },
  { id: "bose-qc", name: "Bose QuietComfort Headphones", store: "Amazon", url: "https://www.amazon.com", cat: "Tech", sale: 169, usual: 359, verdict: "true-low", note: "About as low as this model gets, per Yahoo's editors." },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14-inch 2K OLED touchscreen laptop", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Tech", sale: 449.99, usual: 799.99, verdict: "true-low", note: "$350 off an OLED laptop under $450." },
  { id: "kindle-paperwhite", name: "Amazon Kindle Paperwhite", store: "Amazon", url: "https://www.amazon.com", cat: "Tech", sale: 129.99, usual: 199.99, verdict: "true-low", note: "$20 under its Prime Day price." },
  { id: "switch2-mkw", name: "Nintendo Switch 2 + Mario Kart World bundle", store: "Amazon", url: "https://www.amazon.com", cat: "Gaming", sale: 499.99, usual: 549.99, verdict: "routine", note: "Only $50 off and the first discount on the bundle — buy it if you want it now, not for the saving." },
  { id: "samsung-9100pro-2tb", name: "Samsung 9100 Pro 2TB SSD", store: "Amazon", url: "https://www.amazon.com", cat: "Tech", sale: 349.99, usual: 679.97, verdict: "true-low", note: "Nearly half price on a flagship drive." },
  { id: "apple-watch-s12", name: "Apple Watch Series 12, GPS 42mm", store: "Amazon", url: "https://www.amazon.com", cat: "Tech", sale: 329, usual: 399, verdict: "good-deal", note: "$70 off this year's watch — a fair early-cycle cut." },
  { id: "fire-tv-stick-4k", name: "Amazon Fire TV Stick 4K Plus", store: "Amazon", url: "https://www.amazon.com", cat: "Tech", sale: 29, usual: 69, verdict: "true-low", note: "58% off; Amazon's own stick at its usual Black Friday floor." },
  { id: "pixel-watch-5", name: "Google Pixel Watch 5, 41mm", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Tech", sale: 300, usual: 400, verdict: "good-deal", note: "$100 off — a real cut, though not a record low." },
  { id: "dell-xps-13", name: "Dell XPS 13 laptop", store: "Amazon", url: "https://www.amazon.com", cat: "Tech", sale: 899.99, usual: 1299.99, verdict: "true-low", note: "A 365-day low on Amazon for this model." },
  { id: "dyson-v9", name: "Dyson V9 Motorbar cordless vacuum", store: "Walmart", url: "https://www.walmart.com", cat: "Home", sale: 270, usual: 600, verdict: "true-low", note: "More than half off — the biggest Dyson cut of the sale." },
  { id: "shark-powerdetect", name: "Shark PowerDetect Speed cordless stick vacuum", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Home", sale: 199.99, usual: 499.99, verdict: "true-low", note: "$300 off, 60% — a genuine floor price." },
  { id: "ninja-airfryer-xl", name: "Ninja Air Fryer XL", store: "Amazon", url: "https://www.amazon.com", cat: "Home", sale: 89.99, usual: 179.99, verdict: "true-low", note: "Half price on the XL air fryer." },
  { id: "keurig-k-express", name: "Keurig K-Express coffee maker", store: "Amazon", url: "https://www.amazon.com", cat: "Home", sale: 59, usual: 89, verdict: "routine", note: "A third off, but this brewer goes on sale often — fine if you need one, not a rare price." },
  { id: "dyson-airwrap", name: "Dyson Airwrap multi-styler", store: "Amazon", url: "https://www.amazon.com", cat: "Home", sale: 499, usual: 650, verdict: "good-deal", note: "Lowest price of the year on a tool that rarely discounts." },
  { id: "shark-turboblade", name: "Shark TurboBlade Cool + Heat fan", store: "Best Buy", url: "https://www.bestbuy.com", cat: "Home", sale: 200, usual: 400, verdict: "true-low", note: "Half price and the year's best price, per CNN Underscored." },
  { id: "hoka-bondi-9", name: "Hoka Bondi 9 running shoes (men's)", store: "Hoka", url: "https://www.hoka.com", cat: "Fashion", sale: 140, usual: 174, verdict: "good-deal", note: "At least $34 off across colours; Hoka rarely goes much deeper." },
  { id: "nike-air-max-95", name: "Nike Air Max 95 Big Bubble women's shoes", store: "Nike", url: "https://www.nike.com", cat: "Fashion", sale: 113.97, usual: 190, verdict: "good-deal", note: "40% off a classic — a solid fashion cut." },
  { id: "lego-pokemon-ball", name: "LEGO Pokemon Iconic Trainer Moments Poke Ball (2,386 pcs)", store: "Amazon", url: "https://www.amazon.com", cat: "Toys", sale: 225, usual: 300, verdict: "good-deal", note: "25% off a new set that seldom discounts." },
  { id: "lego-trex", name: "LEGO Creator 3-in-1 T. rex", store: "Amazon", url: "https://www.amazon.com", cat: "Toys", sale: 41.99, usual: 59.99, verdict: "good-deal", note: "30% off a perennial favourite." },
  { id: "magna-tiles-100", name: "Magna-Tiles Classic 100-piece set", store: "Amazon", url: "https://www.amazon.com", cat: "Toys", sale: 83.99, usual: 119.99, verdict: "good-deal", note: "30% off the classroom staple." },
];
