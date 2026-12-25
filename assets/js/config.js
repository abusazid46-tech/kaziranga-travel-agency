/**
 * Centralized Business Configuration — Kaziranga Travel Agency
 * Edit this file to update business details, safari ranges, pricing,
 * social media links, Google Maps embed URL, Analytics ID, or verified reviews.
 */
window.KTA_CONFIG = {
  businessName: "Kaziranga Travel Agency",
  logoTop: "Kaziranga",
  logoBottom: "Travel Agency",
  tagline: "Explore • Experience • Enjoy",
  domain: "https://kazirangatravelagency.com",
  location: "Kaziranga, Assam, India",
  locationShort: "Kaziranga, Assam",
  phoneDisplay: "+91 7896331298",
  phoneHref: "+917896331298",
  whatsappNumber: "917896331298",
  email: "info@kazirangatravelagency.com",
  developedBy: "Jajabor AI",

  // Add real URLs only when active. Empty values keep icons inert/disabled.
  social: {
    facebook: "",
    instagram: "",
    youtube: ""
  },

  // Optional verified Google Maps embed URL (leave empty to display general Kaziranga info card)
  googleMapsEmbedUrl: "",

  // Optional Google Analytics 4 Measurement ID (e.g., "G-XXXXXXXXXX")
  googleAnalyticsId: "",

  // Default WhatsApp chat message for general enquiries & floating button
  defaultWhatsAppMessage:
    "Hello Kaziranga Travel Agency, I would like to know more about Jeep Safari booking.",

  // Safari Ranges — set `price` to a string (e.g. "₹3,500 per Jeep") to display it,
  // or keep `null` to display "Contact Us for Latest Safari Price".
  ranges: [
    {
      id: "central",
      name: "Central Range – Kohora",
      shortName: "Central Range",
      zone: "Kohora",
      image: "assets/images/range-kohora.jpg",
      imageAlt: "Tourists travelling in a green open-top safari jeep through Kaziranga grasslands in Central Range Kohora",
      shortDesc: "Explore beautiful grasslands, wetlands and diverse wildlife in the heart of Kaziranga.",
      longDesc:
        "Located near the main Kohora tourist hub, the Central Range is a classic introduction to Kaziranga's rich mosaic of tall elephant grass, tranquil wetlands and forested stretches. It offers convenient access and rewarding wildlife habitats.",
      highlights: [
        "Iconic grasslands and wetlands",
        "Convenient Kohora entry point",
        "Ideal for first-time visitors",
        "Morning and afternoon slots"
      ],
      price: null,
      pageUrl: "safari-ranges.html#central"
    },
    {
      id: "western",
      name: "Western Range – Bagori",
      shortName: "Western Range",
      zone: "Bagori",
      image: "assets/images/range-bagori.jpg",
      imageAlt: "One-horned rhinoceros in an open grassland landscape at Western Range Bagori in Kaziranga",
      shortDesc: "Experience scenic grasslands and exciting wildlife viewing opportunities.",
      longDesc:
        "Known for its expansive short-grass plains and scenic marshes, the Western Range around Bagori provides sweeping visibility across Kaziranga's landscape. Visitors love its wide-open photography frames and tranquil atmosphere.",
      highlights: [
        "Wide open grassland views",
        "Great for wildlife photography",
        "Scenic marshland horizons",
        "Private Jeep Safari option"
      ],
      price: null,
      pageUrl: "safari-ranges.html#western"
    },
    {
      id: "eastern",
      name: "Eastern Range – Agaratoli",
      shortName: "Eastern Range",
      zone: "Agaratoli",
      image: "assets/images/range-agaratoli.jpg",
      imageAlt: "Wetlands, migratory birds and scenic wildlife landscapes in Eastern Range Agaratoli Kaziranga",
      shortDesc: "Discover picturesque wetlands, diverse birdlife and natural forest surroundings.",
      longDesc:
        "Famous among birdwatchers and nature enthusiasts, the Eastern Range at Agaratoli features picturesque beels (wetlands), peaceful forest trails and seasonal flocks of migratory waterfowl against a calm wilderness backdrop.",
      highlights: [
        "Serene wetlands and beels",
        "Rich resident and migratory birdlife",
        "Less crowded tranquil routes",
        "Scenic morning light"
      ],
      price: null,
      pageUrl: "safari-ranges.html#eastern"
    },
    {
      id: "burapahar",
      name: "Burapahar Range – Ghorakati",
      shortName: "Burapahar Range",
      zone: "Ghorakati",
      image: "assets/images/range-burapahar.jpg",
      imageAlt: "Safari jeep travelling through a dense green forest in Burapahar Range Ghorakati Kaziranga",
      shortDesc: "Explore peaceful forest landscapes and the rich biodiversity of Kaziranga.",
      longDesc:
        "Set against lush undulating woodland near Ghorakati, Burapahar offers a quieter, deeply atmospheric forest safari experience distinct from the open floodplains. It showcases dense canopy flora and rich regional biodiversity.",
      highlights: [
        "Dense green forest canopy",
        "Peaceful, offbeat safari drive",
        "Hilly woodland landscape",
        "Diverse flora and fauna"
      ],
      price: null,
      pageUrl: "safari-ranges.html#burapahar"
    }
  ],

  // Wildlife highlights (factual, no guaranteed sightings)
  wildlife: [
    {
      name: "One-Horned Rhinoceros",
      image: "assets/images/range-bagori.jpg",
      alt: "Greater one-horned rhinoceros in Kaziranga National Park grassland",
      desc: "Kaziranga is celebrated worldwide as a stronghold of the Indian greater one-horned rhinoceros, thriving across its alluvial grasslands and marshes."
    },
    {
      name: "Royal Bengal Tiger",
      image: "assets/images/wildlife-tiger.jpg",
      alt: "Royal Bengal tiger walking through tall grass in Kaziranga",
      desc: "The park supports a healthy tiger population within its dense tall-grass habitats. Sightings depend entirely on natural movement and chance."
    },
    {
      name: "Asian Elephant",
      image: "assets/images/wildlife-elephant.jpg",
      alt: "Herd of wild Asian elephants across Kaziranga grasslands",
      desc: "Wild Asian elephant herds roam Kaziranga's floodplains and woodland corridors, playing a vital ecological role in shaping the landscape."
    },
    {
      name: "Wild Water Buffalo",
      image: "assets/images/wildlife-buffalo.jpg",
      alt: "Wild Asian water buffalo standing in marshy wetland in Kaziranga",
      desc: "Recognizable by their impressive curved horns, wild water buffaloes are frequently associated with Kaziranga's shallow wetlands and grazing plains."
    },
    {
      name: "Swamp Deer",
      image: "assets/images/wildlife-deer.jpg",
      alt: "Eastern swamp deer in golden grasslands of Kaziranga National Park",
      desc: "Also known as barasingha, the graceful eastern swamp deer gathers in open grasslands and marshy pockets across the park's central and western zones."
    },
    {
      name: "Migratory Birds",
      image: "assets/images/wildlife-birds.jpg",
      alt: "Migratory birds and waterfowl in Kaziranga wetlands",
      desc: "Kaziranga's wetlands host hundreds of resident and migratory bird species, making it a cherished destination for birdwatchers, especially in winter."
    }
  ],

  // Gallery photos
  gallery: [
    {
      src: "assets/images/hero-rhino.jpg",
      alt: "Magnificent one-horned rhinoceros in lush green grasslands of Kaziranga",
      caption: "One-Horned Rhinoceros in Kaziranga Grasslands"
    },
    {
      src: "assets/images/range-kohora.jpg",
      alt: "Open-top green Jeep Safari vehicle in Central Range Kohora",
      caption: "Open-Top Jeep Safari at Central Range – Kohora"
    },
    {
      src: "assets/images/range-bagori.jpg",
      alt: "One-horned rhinoceros grazing at Western Range Bagori",
      caption: "Scenic Grasslands of Western Range – Bagori"
    },
    {
      src: "assets/images/range-agaratoli.jpg",
      alt: "Tranquil wetlands and migratory birds at Eastern Range Agaratoli",
      caption: "Wetlands & Birdlife at Eastern Range – Agaratoli"
    },
    {
      src: "assets/images/range-burapahar.jpg",
      alt: "Jeep safari driving through dense green forest at Burapahar Range",
      caption: "Forest Trail in Burapahar Range – Ghorakati"
    },
    {
      src: "assets/images/wildlife-tiger.jpg",
      alt: "Royal Bengal tiger walking through tall elephant grass",
      caption: "Royal Bengal Tiger Habitat"
    },
    {
      src: "assets/images/wildlife-elephant.jpg",
      alt: "Wild Asian elephant herd in morning mist at Kaziranga",
      caption: "Wild Asian Elephants at Dawn"
    },
    {
      src: "assets/images/wildlife-buffalo.jpg",
      alt: "Wild water buffalo standing in Kaziranga wetland",
      caption: "Wild Water Buffalo in Marshland"
    },
    {
      src: "assets/images/wildlife-deer.jpg",
      alt: "Swamp deer in golden grasslands of Kaziranga",
      caption: "Eastern Swamp Deer (Barasingha)"
    },
    {
      src: "assets/images/wildlife-birds.jpg",
      alt: "Migratory birds perched by Kaziranga wetlands",
      caption: "Migratory Birds over Kaziranga Wetlands"
    },
    {
      src: "assets/images/about-kaziranga.jpg",
      alt: "Kaziranga National Park UNESCO World Heritage Site entrance sign",
      caption: "Kaziranga National Park – UNESCO World Heritage Site"
    },
    {
      src: "assets/images/cta-banner.jpg",
      alt: "Sunrise silhouette over Kaziranga National Park grasslands",
      caption: "Golden Sunrise over Kaziranga"
    }
  ],

  /**
   * Customer Reviews — leave empty until genuine business-supplied reviews are added.
   * Format when adding real reviews:
   * { name: "Full Name", location: "City", rating: 5, text: "Genuine review text.", avatar: "" }
   */
  reviews: [],

  // FAQs (accurate, transparent, no invented official rules/prices/timings)
  faqs: [
    {
      q: "How can I book a Jeep Safari in Kaziranga?",
      a: "Simply choose your preferred safari range, date, and time slot using the booking widget or booking button on our website. Complete the short form and submit your request directly via WhatsApp (+91 7896331298). Our team will check availability and guide you through the confirmation procedure."
    },
    {
      q: "Which safari range should I choose?",
      a: "Kaziranga has four Jeep Safari ranges: Central Range (Kohora) for classic grasslands and convenient access, Western Range (Bagori) for wide open views, Eastern Range (Agaratoli) for wetlands and birdlife, and Burapahar Range (Ghorakati) for peaceful forested terrain. If you are unsure, select 'Help Me Choose' and our team will advise you."
    },
    {
      q: "What is the Jeep Safari price?",
      a: "Safari charges can vary by range, season, and official permit or vehicle fee revisions. Please click 'Get Latest Price on WhatsApp' or message us on +91 7896331298 for current pricing and availability."
    },
    {
      q: "What are the available safari timings?",
      a: "Jeep Safaris operate in Morning and Afternoon slots. Exact entry and exit timings are regulated by the forest department and can change with seasonal daylight hours. Our team will share the exact reporting time when confirming your booking."
    },
    {
      q: "How many people can travel in one jeep?",
      a: "Capacity per safari jeep is determined by official park guidelines and vehicle seating regulations. Please share the number of adults and children in your booking request so we can recommend the right number of jeeps."
    },
    {
      q: "Is advance booking required?",
      a: "We recommend sending your booking request in advance, especially during weekends, holidays, and peak travel months, as permits and vehicles are subject to daily availability."
    },
    {
      q: "What documents are required for safari booking?",
      a: "Valid government-issued photo identification is generally required for official park entry permits. Our team will confirm the exact ID and permit requirements for your group when processing your request on WhatsApp."
    },
    {
      q: "Is the booking confirmed immediately after sending a WhatsApp message?",
      a: "No. Sending a WhatsApp message submits a booking request only. Your safari is confirmed only after our team verifies availability, official park permits, and confirms the booking procedure with you directly on WhatsApp."
    },
    {
      q: "What is the best season to visit Kaziranga?",
      a: "Kaziranga typically opens to visitors during the dry months and closes during the heavy monsoon season. Official opening and closing dates are announced each year by the forest department. Contact us on WhatsApp to check whether your planned travel dates fall within the open season."
    },
    {
      q: "What happens if the safari is cancelled?",
      a: "Cancellation, rescheduling, and refund conditions depend on official park permit rules, weather closures, and how early you inform us. Please review our Cancellation Policy page and confirm applicable terms with our team at the time of booking."
    },
    {
      q: "Are children allowed on Jeep Safari?",
      a: "Yes, families with children often enjoy Jeep Safaris. Please mention the number of children and their ages in your WhatsApp request so our team can share seating, safety, and applicable permit guidance."
    }
  ]
};
