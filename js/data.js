/**
 * TRAVELNEST — Travel Catalog & Seed Data
 * Contains all 12 required destinations, curated tour packages in KES,
 * customer testimonials, and initial demonstration records for LocalStorage.
 */

export const HERO_IMAGE = "/src/assets/images/hero_travelnest_safari_1795790478658.jpg";

export const DESTINATIONS = [
  {
    id: "maasai-mara",
    name: "Maasai Mara",
    location: "Narok County, Kenya",
    region: "Kenya",
    category: "Safari & Wildlife",
    estimatedPriceKes: 48500,
    featured: true,
    image: "/src/assets/images/dest_maasai_mara_1795790479135.jpg",
    description:
      "Expansive savannah plains renowned for the Great Wildebeest Migration, Big Five sightings, and Maasai cultural heritage."
  },
  {
    id: "diani-beach",
    name: "Diani Beach",
    location: "Kwale County, Kenya",
    region: "Kenya",
    category: "Beach & Island",
    estimatedPriceKes: 38000,
    featured: true,
    image: "/src/assets/images/dest_diani_beach_1795790479726.jpg",
    description:
      "Powdery white coral sands and turquoise Indian Ocean waters framed by coastal palms and vibrant marine coral reefs."
  },
  {
    id: "amboseli",
    name: "Amboseli",
    location: "Kajiado County, Kenya",
    region: "Kenya",
    category: "Safari & Wildlife",
    estimatedPriceKes: 41000,
    featured: true,
    image: "/src/assets/images/dest_amboseli_1795790480874.jpg",
    description:
      "Iconic free-ranging elephant herds crossing open savannah wetlands against dramatic views of snow-capped Mount Kilimanjaro."
  },
  {
    id: "lake-nakuru",
    name: "Lake Nakuru",
    location: "Nakuru County, Kenya",
    region: "Kenya",
    category: "Safari & Wildlife",
    estimatedPriceKes: 26500,
    featured: false,
    image: "/src/assets/images/dest_lake_nakuru_1795790480568.jpg",
    description:
      "Rift Valley soda lake sanctuary famous for flamingo shorelines, Rothschild giraffes, and black and white rhino conservation."
  },
  {
    id: "mount-kenya",
    name: "Mount Kenya",
    location: "Central Highlands, Kenya",
    region: "Kenya",
    category: "Mountains & Lakes",
    estimatedPriceKes: 52000,
    featured: false,
    image: "/src/assets/images/dest_mount_kenya_1795790480312.jpg",
    description:
      "Africa's second-highest peak offering alpine moorland trails, glacial tarns, bamboo forests, and guided Point Lenana treks."
  },
  {
    id: "watamu",
    name: "Watamu",
    location: "Kilifi County, Kenya",
    region: "Kenya",
    category: "Beach & Island",
    estimatedPriceKes: 36500,
    featured: false,
    image: "/src/assets/images/dest_watamu_1795790482272.jpg",
    description:
      "Protected marine park lagoons, tranquil coral sandbars, traditional wooden dhow sails, and Mida Creek boardwalks."
  },
  {
    id: "naivasha",
    name: "Naivasha",
    location: "Nakuru County, Kenya",
    region: "Kenya",
    category: "Mountains & Lakes",
    estimatedPriceKes: 22000,
    featured: false,
    image: "/src/assets/images/dest_naivasha_1795790481767.jpg",
    description:
      "Freshwater Rift Valley escape known for scenic boat rides, Crescent Island walking safaris, and Hell's Gate gorges."
  },
  {
    id: "dubai",
    name: "Dubai",
    location: "United Arab Emirates",
    region: "International",
    category: "International Cities",
    estimatedPriceKes: 145000,
    featured: true,
    image: "/src/assets/images/dest_dubai_1795790482209.jpg",
    description:
      "Architectural skyline marvels, golden desert dune safaris, Marina dhow cruises, and world-class family entertainment."
  },
  {
    id: "paris",
    name: "Paris",
    location: "Île-de-France, France",
    region: "International",
    category: "International Cities",
    estimatedPriceKes: 215000,
    featured: false,
    image: "/src/assets/images/dest_paris_1795790483081.jpg",
    description:
      "Timeless Haussmann boulevards, Seine river cruises, iconic art museums, and neighborhood patisseries in the City of Light."
  },
  {
    id: "maldives",
    name: "Maldives",
    location: "Malé Atoll, Indian Ocean",
    region: "International",
    category: "Beach & Island",
    estimatedPriceKes: 248000,
    featured: true,
    image: "/src/assets/images/dest_maldives_1795790483096.jpg",
    description:
      "Secluded overwater villas, bioluminescent lagoons, private coral reef snorkeling, and tranquil tropical sunsets."
  },
  {
    id: "zanzibar",
    name: "Zanzibar",
    location: "Zanzibar Archipelago, Tanzania",
    region: "International",
    category: "Beach & Island",
    estimatedPriceKes: 78000,
    featured: true,
    image: "/src/assets/images/dest_zanzibar_1795790482913.jpg",
    description:
      "Historic Stone Town alleys, fragrant spice plantations, turquoise Nungwi beaches, and sunset Swahili dhow excursions."
  },
  {
    id: "cape-town",
    name: "Cape Town",
    location: "Western Cape, South Africa",
    region: "International",
    category: "International Cities",
    estimatedPriceKes: 132000,
    featured: false,
    image: "/src/assets/images/dest_cape_town_1795790527701.jpg",
    description:
      "Table Mountain cableway panoramas, Cape Peninsula coastal drives, penguin colonies, and vibrant waterfront dining."
  }
];

export const PACKAGES = [
  {
    id: "pkg-mara-classic",
    name: "Mara Great Savannah Expedition",
    destinationId: "maasai-mara",
    destinationName: "Maasai Mara",
    category: "Safari",
    days: 4,
    nights: 3,
    activities: "Sunrise & sunset 4x4 game drives, Mara River viewpoint, guided Maasai village visit",
    accommodation: "Mara River Tented Camp (Full Board)",
    priceKes: 48500,
    popular: true
  },
  {
    id: "pkg-diani-retreat",
    name: "Diani Coastal Sun & Reef Escape",
    destinationId: "diani-beach",
    destinationName: "Diani Beach",
    category: "Beach",
    days: 5,
    nights: 4,
    activities: "Kisite Marine Park snorkeling, glass-bottom reef tour, Wasini dhow lunch",
    accommodation: "Diani Coral Boutique Resort (Half Board)",
    priceKes: 44000,
    popular: true
  },
  {
    id: "pkg-amboseli-kilimanjaro",
    name: "Amboseli Elephants & Kilimanjaro Trail",
    destinationId: "amboseli",
    destinationName: "Amboseli",
    category: "Safari",
    days: 3,
    nights: 2,
    activities: "Observation Hill panoramas, elephant research track, swamp birding drives",
    accommodation: "Ol Tukai View Safari Lodge (Full Board)",
    priceKes: 41000,
    popular: false
  },
  {
    id: "pkg-rift-valley-twin",
    name: "Nakuru & Naivasha Rift Valley Explorer",
    destinationId: "lake-nakuru",
    destinationName: "Lake Nakuru",
    category: "Safari",
    days: 3,
    nights: 2,
    activities: "Flamingo shoreline game drive, rhino sanctuary tour, Lake Naivasha boat cruise",
    accommodation: "Rift Crest Eco Lodge (Full Board)",
    priceKes: 31500,
    popular: false
  },
  {
    id: "pkg-mt-kenya-summit",
    name: "Mount Kenya Sirimon Alpine Trek",
    destinationId: "mount-kenya",
    destinationName: "Mount Kenya",
    category: "Adventure",
    days: 5,
    nights: 4,
    activities: "Guided Point Lenana sunrise ascent, Shipton's Camp trek, moorland flora walk",
    accommodation: "Mountain Huts & Base Eco-Lodge (All Meals)",
    priceKes: 56000,
    popular: true
  },
  {
    id: "pkg-watamu-lagoon",
    name: "Watamu Lagoon & Mida Creek Retreat",
    destinationId: "watamu",
    destinationName: "Watamu",
    category: "Beach",
    days: 4,
    nights: 3,
    activities: "Coral garden snorkeling, Mida Creek kayak sunset, Gede Ruins heritage tour",
    accommodation: "Watamu Bay Oceanfront Villas (Half Board)",
    priceKes: 39500,
    popular: false
  },
  {
    id: "pkg-naivasha-weekend",
    name: "Naivasha Gorge & Crescent Island Break",
    destinationId: "naivasha",
    destinationName: "Naivasha",
    category: "Adventure",
    days: 2,
    nights: 1,
    activities: "Hell's Gate cycling safari, Crescent Island wildlife walk, sunset boat ride",
    accommodation: "Naivasha Lakeside Cottages (Full Board)",
    priceKes: 22000,
    popular: false
  },
  {
    id: "pkg-zanzibar-spice",
    name: "Zanzibar Stone Town & Nungwi Bliss",
    destinationId: "zanzibar",
    destinationName: "Zanzibar",
    category: "Beach",
    days: 5,
    nights: 4,
    activities: "Stone Town heritage walk, spice farm tasting, Prison Island & sunset dhow cruise",
    accommodation: "Nungwi Sands Ocean Resort (Half Board)",
    priceKes: 86000,
    popular: true
  },
  {
    id: "pkg-dubai-skyline",
    name: "Dubai Skyline & Desert Safari Week",
    destinationId: "dubai",
    destinationName: "Dubai",
    category: "International",
    days: 5,
    nights: 4,
    activities: "Burj Khalifa At The Top, Marina dinner cruise, red dune desert BBQ safari",
    accommodation: "Downtown Marina 4-Star Hotel (Bed & Breakfast)",
    priceKes: 152000,
    popular: true
  },
  {
    id: "pkg-cape-town-peninsula",
    name: "Cape Town Table Mountain & Coast",
    destinationId: "cape-town",
    destinationName: "Cape Town",
    category: "International",
    days: 6,
    nights: 5,
    activities: "Table Mountain cableway, Cape Point tour, Boulders Beach penguins, Robben Island",
    accommodation: "V&A Waterfront Boutique Hotel (Bed & Breakfast)",
    priceKes: 138000,
    popular: false
  },
  {
    id: "pkg-maldives-atoll",
    name: "Maldives Overwater Lagoon Sanctuary",
    destinationId: "maldives",
    destinationName: "Maldives",
    category: "Beach",
    days: 6,
    nights: 5,
    activities: "Seaplane transfer, house reef snorkeling, sunset dolphin cruise, island spa",
    accommodation: "Malé Atoll Overwater Villa (All-Inclusive)",
    priceKes: 258000,
    popular: false
  },
  {
    id: "pkg-paris-signature",
    name: "Paris Art, Seine & Boulevards Tour",
    destinationId: "paris",
    destinationName: "Paris",
    category: "International",
    days: 6,
    nights: 5,
    activities: "Eiffel Tower summit pass, Louvre entry, Montmartre walk, evening Seine cruise",
    accommodation: "Left Bank Boutique Hotel (Bed & Breakfast)",
    priceKes: 224000,
    popular: true
  }
];

export const TESTIMONIALS = [
  {
    name: "Faith Wanjiku",
    role: "Marketing Lead, Nairobi",
    trip: "Maasai Mara · 4-Day Expedition",
    quote:
      "We wanted a stress-free family safari with transparent costs. TravelNest organized our Land Cruiser, camp stay, and park fees cleanly in KES with zero surprises."
  },
  {
    name: "David Ochieng",
    role: "Civil Engineer, Kisumu",
    trip: "Zanzibar · 5-Day Spice & Coast",
    quote:
      "From airport transfers in Stone Town to our Nungwi beachfront hotel, every voucher and guide arrived right on schedule."
  },
  {
    name: "Amina Hassan",
    role: "Small Business Owner, Mombasa",
    trip: "Dubai · 5-Day Skyline Tour",
    quote:
      "Booking for four travelers was effortless. Having an instant total price estimate and dedicated Nairobi concierge support gave our group complete confidence."
  }
];
