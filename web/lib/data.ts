export const SITE = {
  name: "Auto Glow Mobile Carwash & Detail",
  phone: "(346) 208-2790", tel: "+13462082790", email: "autoglowmobilewash@gmail.com",
  hours: "Open 7 days, 9 AM to 5 PM", rating: "4.8", reviews: 27,
  domain: "https://www.autoglowmobilecarwashdetail.com",
};

export type Service = { n: string; name: string; price: string; unit?: string; quote?: boolean; slug: string; img: string; short: string; long: string };
export const SERVICES: Service[] = [
  { n: "01", name: "Basic Wash", price: "$125", unit: "Car · SUV · Truck", slug: "mobile-car-wash", img: "tire-cleaned-sm.jpg",
    short: "Foam pre-wash, hand wash, hand dry, wheels, tire shine, windows, polymer sealant, light interior clean.",
    long: "Foam pre-wash and hand wash with pH-neutral soap, hand dry, rims and tires brushed, wheel wells pressure washed, tire shine, windows, spray-on polymer sealant, plus a light interior clean." },
  { n: "02", name: "Full Detail", price: "$199", unit: "Inside + out", slug: "full-detail", img: "interior-seat-after-sm.jpg",
    short: "Shampoo and steam interior, UV protectant, snow foam hand wash and body wax.",
    long: "Interior deep clean with shampoo of seats, carpet, mats and trunk, steam cleaning of vents, buttons and tight spaces, UV protectant on trim, then a snow foam hand wash and body wax." },
  { n: "03", name: "Paint Correction", price: "Quote by photo", quote: true, slug: "paint-correction", img: "paint-correction-sm.jpg",
    short: "Clay bar prep and machine polish for swirl marks and light scratches.",
    long: "Clay bar prep and machine polishing to reduce swirl marks and light scratches." },
  { n: "04", name: "Ceramic Coating", price: "Quote by photo", quote: true, slug: "ceramic-coating", img: "washed-sport-car-teal-sm.jpg",
    short: "Paint prepped, then coated for a glossy finish that is easier to keep clean.",
    long: "Paint washed and prepped, then a ceramic coating applied for a glossy, easier-to-clean finish." },
  { n: "05", name: "Headlight Restoration", price: "Ask for a price", quote: true, slug: "headlight-restoration", img: "washed-sport-car-6-sm.jpg",
    short: "Cloudy or yellowed lenses cleaned and polished.", long: "Cloudy or yellowed headlight lenses cleaned and polished." },
  { n: "06", name: "Engine Bay Cleaning", price: "Ask for a price", quote: true, slug: "engine-bay-cleaning", img: "engine-bay-after-sm.jpg",
    short: "Dirt and grime cleaned out of the engine bay.", long: "Dirt and grime cleaned out of the engine bay." },
];
// Items sold inside another package (shown on the services page only).
export const INCLUDED = [
  { name: "Interior Detailing", price: "Part of the $199 Full Detail", slug: "interior-detailing", text: "Seats, carpet, mats and trunk shampooed; cup holders, vents, buttons and door panels steam cleaned; plastic trim protected." },
  { name: "Car Steam Cleaning", price: "Part of the $199 Full Detail", slug: "interior-detailing", text: "Steam cleaning of seats, cup holders, vents, buttons, door panels and tight spaces." },
  { name: "Car Waxing", price: "Part of the $199 Full Detail", slug: "full-detail", text: "Body wax applied by hand after the wash for shine and an extra layer on the clear coat." },
  { name: "Clay Bar Treatment", price: "Part of paint correction", slug: "paint-correction", text: "Bonded dirt lifted from the paint before polish, wax or coating." },
];

export const AREA_GROUPS: { title: string; items: string[] }[] = [
  { title: "Northwest Houston", items: ["Garden Oaks & Oak Forest", "Houston Heights", "Spring Branch", "Jersey Village", "Memorial Villages", "Rice Military", "Energy Corridor"] },
  { title: "Inside the Loop & southwest", items: ["River Oaks & Upper Kirby", "West University & Bellaire", "Galleria", "Montrose", "Meyerland", "Midtown", "Downtown"] },
  { title: "North & northwest suburbs", items: ["Cypress", "Tomball", "Spring", "Klein", "The Woodlands", "Magnolia", "Pinehurst", "Porter"] },
  { title: "Fort Bend & Katy", items: ["Sugar Land", "Katy", "Richmond", "Rosenberg", "Cinco Ranch"] },
];
// Names that have their own page.
export const AREA_PAGES: Record<string, string> = {
  "Garden Oaks & Oak Forest": "garden-oaks-oak-forest-tx", "Houston Heights": "heights-tx", "Memorial Villages": "memorial-villages-tx",
  "Rice Military": "rice-military-tx", "Spring Branch": "spring-branch-tx", "Jersey Village": "jersey-village-tx",
  "River Oaks & Upper Kirby": "river-oaks-upper-kirby-tx", "West University & Bellaire": "west-university-bellaire-tx",
  "Cypress": "cypress-tx", "Rosenberg": "rosenberg-tx", "Richmond": "richmond-tx", "Sugar Land": "sugar-land-tx", "Katy": "katy-tx",
};
export const AREA_SLUGS = Object.values(AREA_PAGES);

export type Pair = { title: string; before: string; after: string; alt: string };
export const PAIRS: Pair[] = [
  { title: "Wheels and tires", before: "tire-before-sm.jpg", after: "tire-cleaned-sm.jpg", alt: "wheel and tire" },
  { title: "Seat shampoo", before: "interior-seat-before-sm.jpg", after: "interior-seat-after-sm.jpg", alt: "seat" },
  { title: "Trunk carpet", before: "trunk-before-sm.jpg", after: "trunk-after-sm.jpg", alt: "trunk carpet" },
  { title: "Engine bay", before: "hood-before-sm.jpg", after: "hood-after-sm.jpg", alt: "engine bay" },
];
export const GALLERY: { src: string; alt: string }[] = [
  { src: "washed-sport-car-teal-sm.jpg", alt: "Teal McLaren with a fresh gloss after detailing" },
  { src: "washed-gwagon-sm.jpg", alt: "Light blue Mercedes G-Class after a detail" },
  { src: "luxury-sedan-sm.jpg", alt: "Black Rolls-Royce after a mobile detail" },
  { src: "washed-truck-2-sm.jpg", alt: "Black Ford Raptor after a hand wash" },
  { src: "washed-sedan-6-sm.jpg", alt: "Purple Nissan GT-R after a full detail" },
  { src: "washed-sport-car-6-sm.jpg", alt: "Green Lamborghini after a mobile wash and detail" },
  { src: "washed-classic-sm.jpg", alt: "Classic car after a hand wash" },
  { src: "washed-jeep2-sm.jpg", alt: "Jeep after a mobile wash" },
];
export const STEPS = [
  ["Book", "Call, text or send a booking request with your car and ZIP."],
  ["We confirm", "We confirm a time that works for you, at home or at work."],
  ["We arrive equipped", "The van brings its own water and power. No hookups needed."],
  ["Done", "You come back to a clean car."],
];
export const FAQ = [
  ["How much does mobile car detailing cost in Houston?", "The Basic Wash is $125 and the Full Detail is $199. It's one price for cars, SUVs and trucks. Paint correction and ceramic coating are quoted from a couple of photos."],
  ["Do you need water or power at my place?", "No. The van comes fully equipped with its own water and power, so no hookups are needed."],
  ["Can you clean my car at work?", "Yes. We come to homes and workplaces. Tell us the address and where the car is parked when you book, and let us know if the property has rules about washing."],
  ["What days are you open?", "Open 7 days, 9 AM to 5 PM."],
  ["How do I book?", "Call or text (346) 208-2790, or send a booking request online. Your time is confirmed once we accept it."],
];
export const WHY = "At Auto Glow, we believe professional car care should be as convenient as it is exceptional. We bring our fully equipped mobile detailing service directly to your home or office, eliminating the need for drop-offs or unnecessary waiting. With professional-grade products, attention to detail, and a commitment to quality workmanship, we make it easier to keep your vehicle looking its best. From routine hand washes and complete interior and exterior detailing to professional paint correction and ceramic coatings, Auto Glow delivers a higher standard of vehicle care throughout Greater Houston.";
export const img = (f: string) => `/img/${f}`;
