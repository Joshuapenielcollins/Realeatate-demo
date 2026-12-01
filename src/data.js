/* Marlowe Estates — all site content (placeholder listings, people and contact details).
   Every page reads from this file, so edit copy here. */

export const BRAND = {
  name: "Marlowe",
  suffix: "Estates",
  wordmark: "MARLOWE",
  phone: "(305) 555-0148",
  phoneHref: "tel:+13055550148",
  email: "hello@marloweestates.com",
  address: ["880 Brickell Key Dr, Suite 1802", "Miami, FL 33131"],
  hours: "Brickell Key office, open daily 9 to 7",
};

export const NAV = [
  { to: "/properties", label: "Properties" },
  { to: "/neighbourhoods", label: "Neighbourhoods" },
  { to: "/about", label: "About" },
  { to: "/mortgage", label: "Mortgage" },
  { to: "/contact", label: "Contact" },
];

export const AGENTS = {
  amara: { name: "Amara Ellis", role: "Senior Partner, Miami", initials: "AE", phone: "(305) 555-0161", color: "#1F6F5C" },
  julian: { name: "Julian Reyes", role: "Partner, Palm Beach", initials: "JR", phone: "(561) 555-0127", color: "#0D0D0D" },
  nora: { name: "Nora Whitfield", role: "Partner, Austin", initials: "NW", phone: "(512) 555-0183", color: "#6B7C93" },
  theo: { name: "Theo Lang", role: "Partner, Malibu", initials: "TL", phone: "(310) 555-0109", color: "#1F6F5C" },
  sofia: { name: "Sofia Brandt", role: "Partner, Aspen", initials: "SB", phone: "(970) 555-0152", color: "#0D0D0D" },
  daniel: { name: "Daniel Okafor", role: "Managing Broker", initials: "DO", phone: "(305) 555-0148", color: "#6B7C93" },
};

export const CITIES = [
  {
    id: "Miami", state: "Florida", img: "/assets/city-miami.jpg", count: 146, median: "$4.8M",
    blurb: "Bayfront estates in Coconut Grove, sky homes in Brickell, beach houses on Key Biscayne.",
    areas: ["Coconut Grove", "Brickell", "Miami Beach", "Key Biscayne"],
    text: "From the shaded streets of Coconut Grove to the towers of Brickell, Miami offers waterfront living with a city on the doorstep. Most of our Miami homes are within fifteen minutes of the airport.",
  },
  {
    id: "Palm Beach", state: "Florida", img: "/assets/city-palm-beach.jpg", count: 88, median: "$9.6M",
    blurb: "Intracoastal estates with private docks.",
    areas: ["El Bravo Way", "North End", "Estate Section"],
    text: "Quiet, established and close to the water. Palm Beach is where many of our clients settle after years of looking elsewhere.",
  },
  {
    id: "Malibu", state: "California", img: "/assets/city-malibu.jpg", count: 64, median: "$7.2M",
    blurb: "Bluff top homes over the Pacific.",
    areas: ["Point Dume", "Carbon Beach", "Malibu Colony"],
    text: "Twenty-one miles of coastline. We focus on Point Dume and the western beaches, where homes rarely come to market.",
  },
  {
    id: "Austin", state: "Texas", img: "/assets/city-austin.jpg", count: 72, median: "$2.9M",
    blurb: "Hill Country modern in Westlake and Barton Creek. No state income tax.",
    areas: ["Westlake Hills", "Barton Creek", "Lake Austin"],
    text: "Contemporary homes set into the hills west of downtown, with lake access and some of the best public schools in Texas.",
  },
  {
    id: "Aspen", state: "Colorado", img: "/assets/city-aspen.jpg", count: 42, median: "$11.4M",
    blurb: "Ski in homes and seasonal leases.",
    areas: ["Red Mountain", "West End", "Starwood"],
    text: "Year-round mountain living, from Red Mountain retreats to homes a short walk from the gondola.",
  },
];

export const CATEGORIES = [
  { img: "/assets/cat-1.jpg", alt: "White villa with pool", count: "118 homes", title: "Luxury Villas", sub: "Pools, guest houses, privacy", type: "villa" },
  { img: "/assets/cat-2.jpg", alt: "Penthouse living room with ocean view", count: "64 homes", title: "Penthouses", sub: "Top floors, private lifts", type: "penthouse" },
  { img: "/assets/cat-3.jpg", alt: "Waterfront villa with private dock", count: "72 homes", title: "Waterfront", sub: "Dockage and open water", wf: true },
  { img: "/assets/cat-4.jpg", alt: "White modern home", count: "57 homes", title: "Modern Homes", sub: "Glass, stone, clean lines", type: "modern" },
  { img: "/assets/cat-5.jpg", alt: "Private hillside estate", count: "43 homes", title: "Private Estates", sub: "Two acres and up", type: "estate" },
  { img: "/assets/cat-6.jpg", alt: "Family home with garden", count: "58 homes", title: "Family Homes", sub: "A rated school zones" },
];

export const HOMES = [
  {
    id: "grove", name: "The Grove Pavilion", short: "Grove Pavilion", ty: "Luxury Villa", t: "villa", mode: "buy",
    loc: "Coconut Grove, Miami", city: "Miami", beds: 5, baths: 6, sqft: "6,420", lot: "0.6 acres", year: 2019,
    price: 6850000, tag: "New", img: "/assets/home-grove.jpg", wf: true, agent: "amara",
    gallery: ["/assets/home-grove.jpg", "/assets/story-2.jpg", "/assets/cat-1.jpg"],
    summary: "A bayfront villa with a 60-foot pool, guest house and mature tropical gardens.",
    text: "Set behind a gated drive in one of Coconut Grove's quietest pockets, The Grove Pavilion was completed in 2019 and has had one owner. Living spaces open fully to a limestone terrace and pool, and the primary suite has its own balcony over the gardens. A two-bedroom guest house sits at the rear of the lot.",
    features: ["60-foot heated pool", "Two-bedroom guest house", "Gated drive, three-car garage", "Impact glass throughout", "Five minutes to Coconut Grove village"],
  },
  {
    id: "cortesa", name: "Villa Cortesa", short: "Villa Cortesa", ty: "Private Estate", t: "estate", mode: "buy",
    loc: "El Bravo Way, Palm Beach", city: "Palm Beach", beds: 6, baths: 8, sqft: "9,800", lot: "1.1 acres", year: 2008,
    price: 12400000, tag: "Waterfront", img: "/assets/home-cortesa.jpg", wf: true, agent: "julian",
    gallery: ["/assets/home-cortesa.jpg", "/assets/calc.jpg", "/assets/cat-3.jpg"],
    summary: "Mediterranean estate on the Intracoastal with 120 feet of frontage and a private dock.",
    text: "Villa Cortesa sits on more than an acre with 120 feet of Intracoastal frontage. The house was extensively renovated in 2021, keeping its original stonework and adding a new kitchen, wine room and a fully equipped gym. The dock takes a yacht up to 80 feet.",
    features: ["Private dock for an 80-foot yacht", "Wine room for 1,200 bottles", "Renovated in 2021", "Staff quarters", "Generator and full home automation"],
  },
  {
    id: "lantern", name: "Westlake Lantern House", short: "Lantern House", ty: "Modern Home", t: "modern", mode: "buy",
    loc: "Westlake Hills, Austin", city: "Austin", beds: 4, baths: 5, sqft: "5,100", lot: "0.9 acres", year: 2021,
    price: 3950000, tag: "3D tour", img: "/assets/home-lantern.jpg", wf: false, agent: "nora",
    gallery: ["/assets/home-lantern.jpg", "/assets/cat-4.jpg", "/assets/story-2.jpg"],
    summary: "Glass and limestone home in the hills, with long views over the city.",
    text: "Designed by a local studio and finished in 2021, the Lantern House is built around a central courtyard. Floor-to-ceiling glass faces west for sunset views over downtown Austin. It sits within the Eanes school district.",
    features: ["Eanes school district", "Central courtyard", "Solar panels and battery storage", "Home office with separate entrance", "Saltwater pool"],
  },
  {
    id: "dume", name: "Point Dume Cliff House", short: "Cliff House", ty: "Luxury Villa", t: "villa", mode: "rent",
    loc: "Point Dume, Malibu", city: "Malibu", beds: 5, baths: 5, sqft: "4,800", lot: "1.4 acres", year: 2015,
    price: 38000, tag: "Ocean view", img: "/assets/home-dume.jpg", wf: true, agent: "theo",
    gallery: ["/assets/home-dume.jpg", "/assets/cat-2.jpg", "/assets/story-1.jpg"],
    summary: "Bluff-top home with private beach stairs, available for seasonal or annual lease.",
    text: "On a quiet lane at the tip of Point Dume, this house looks straight out over the Pacific. Private stairs lead down to the beach. Available fully furnished from three months, with weekly housekeeping and pool service included.",
    features: ["Private beach access", "Fully furnished", "Weekly housekeeping included", "Minimum lease three months", "Two-car garage and EV charger"],
  },
  {
    id: "lodge", name: "Red Mountain Lodge", short: "Red Mountain Lodge", ty: "Private Estate", t: "estate", mode: "rent",
    loc: "Red Mountain, Aspen", city: "Aspen", beds: 6, baths: 7, sqft: "7,200", lot: "2.3 acres", year: 2004,
    price: 65000, tag: "Ski season", img: "/assets/home-lodge.jpg", wf: false, agent: "sofia",
    gallery: ["/assets/home-lodge.jpg", "/assets/story-3.jpg", "/assets/calc.jpg"],
    summary: "Timber and stone lodge above town, leased by the month through ski season.",
    text: "Red Mountain Lodge sits on more than two acres above Aspen, ten minutes from the gondola. It has a heated drive, ski room with boot warmers and an outdoor pool used year-round. Leased by the month from December to April.",
    features: ["Ten minutes to the gondola", "Ski room with boot warmers", "Heated drive", "Year-round outdoor pool", "Monthly leases, December to April"],
  },
  {
    id: "sky", name: "Brickell Sky Suite 52", short: "Sky Suite 52", ty: "Penthouse", t: "penthouse", mode: "buy",
    loc: "Brickell, Miami", city: "Miami", beds: 4, baths: 5, sqft: "5,600", lot: "52nd floor", year: 2020,
    price: 8200000, tag: "Private lift", img: "/assets/home-sky.jpg", wf: true, agent: "amara",
    gallery: ["/assets/home-sky.jpg", "/assets/cat-2.jpg", "/assets/story-2.jpg"],
    summary: "Full-floor penthouse with a private lift and views across Biscayne Bay.",
    text: "Suite 52 takes up the full top residential floor of its tower, with a private lift opening into the entry gallery. Every room faces the water. Residents share a spa, two pools and a 24-hour concierge.",
    features: ["Full floor, private lift", "Bay and ocean views from every room", "Three parking spaces", "Spa, pools and concierge", "Move-in ready"],
  },
  {
    id: "collins", name: "Collins Avenue Penthouse", short: "Collins Penthouse", ty: "Penthouse", t: "penthouse", mode: "rent",
    loc: "South Beach, Miami", city: "Miami", beds: 3, baths: 4, sqft: "3,900", lot: "38th floor", year: 2017,
    price: 42000, tag: "Furnished", img: "/assets/home-collins.jpg", wf: true, agent: "amara",
    gallery: ["/assets/home-collins.jpg", "/assets/calc.jpg", "/assets/cat-2.jpg"],
    summary: "Furnished oceanfront penthouse, available for six or twelve-month leases.",
    text: "A furnished penthouse right on the beach, with a wraparound terrace and plunge pool. The building has direct beach access and beach service, and the restaurants of South Beach are a short walk away.",
    features: ["Wraparound terrace with plunge pool", "Direct beach access", "Fully furnished", "Six or twelve-month leases", "Valet parking"],
  },
  {
    id: "courtyard", name: "Barton Creek Courtyard", short: "Barton Courtyard", ty: "Modern Home", t: "modern", mode: "buy",
    loc: "Barton Creek, Austin", city: "Austin", beds: 4, baths: 4, sqft: "4,300", lot: "0.7 acres", year: 2022,
    price: 2750000, tag: "New", img: "/assets/home-courtyard.jpg", wf: false, agent: "nora",
    gallery: ["/assets/home-courtyard.jpg", "/assets/cat-4.jpg", "/assets/calc.jpg"],
    summary: "Single-level modern home arranged around a planted courtyard and pool.",
    text: "Built in 2022, this single-level home wraps around a courtyard with a lap pool and native planting. It backs onto greenbelt, so there are no neighbours behind. Barton Creek club membership is available.",
    features: ["Single level", "Backs onto protected greenbelt", "Lap pool", "Club membership available", "Built 2022"],
  },
];

export const STORIES = [
  { q: "“Marlowe found us a bayfront home in Coconut Grove that never reached the portals. We toured on a Tuesday and had keys in 31 days.”", n: "Priya and Luca M.", s: "Bought in Coconut Grove, Miami", i: "PM", c: "#1F6F5C", img: "/assets/story-1.jpg", alt: "Beach house with palms" },
  { q: "“We leased in Malibu for a season while our build finished. Our agent handled everything, down to the pool service and a spare surfboard.”", n: "Grant L.", s: "Leased on Point Dume, Malibu", i: "GL", c: "#0D0D0D", img: "/assets/story-2.jpg", alt: "Bright living room" },
  { q: "“Selling our Aspen place felt effortless. Three private showings, two offers, and a buyer who loved the house as much as we did.”", n: "Helena B.", s: "Sold on Red Mountain, Aspen", i: "HB", c: "#6B7C93", img: "/assets/story-3.jpg", alt: "Golden aspen forest" },
];

export const OFFICES = [
  { city: "Miami (head office)", addr: "880 Brickell Key Drive, Suite 1802", phone: "(305) 555-0148" },
  { city: "Palm Beach", addr: "240 Worth Avenue", phone: "(561) 555-0127" },
  { city: "Austin", addr: "3201 Bee Caves Road", phone: "(512) 555-0183" },
  { city: "Malibu", addr: "23410 Civic Center Way", phone: "(310) 555-0109" },
  { city: "Aspen", addr: "415 East Hyman Avenue", phone: "(970) 555-0152" },
];

export const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
export const homeById = (id) => HOMES.find((h) => h.id === id);
export const telHref = (p) => "tel:+1" + p.replace(/\D/g, "");
