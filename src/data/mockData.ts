import type { Product, CollectionItem, OccasionName, CollectionName } from "../types";

export const COLLECTIONS_LIST: CollectionName[] = [
  "Personalized Gifts",
  "Engraved Glassware & Drinkware",
  "Hand-Painted Collection",
  "Mirrors & Accessories",
  "Wedding & Celebration Gifts",
  "Gift Sets & Hampers",
];

export const OCCASIONS_LIST: {
  name: OccasionName;
  tag: string;
  description: string;
  image: string;
}[] = [
  {
    name: "Birthday",
    tag: "Celebration & Joy",
    description:
      "Bespoke glassware, playful hand-painted motifs, and keepsakes crafted to mark their new chapter with effortless elegance.",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Wedding",
    tag: "Forever Memories",
    description:
      "Etched champagne coupes, heirloom vow mirrors, and personalized hampers designed to celebrate two lives gracefully intertwining.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Engagement",
    tag: "The Beginning",
    description:
      "Monogrammed toast flutes, romantic botanical motifs, and bespoke presentation boxes for the happiest announcement.",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Anniversary",
    tag: "Year by Year",
    description:
      "Meaningful milestone dates inscribed into fine crystal and framed artisanal keepsakes that honour the passage of love.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Bridesmaid",
    tag: "The Bridal Party",
    description:
      "Curated vanity mirrors, personalized cocktail glasses, and linen-wrapped hampers to say thank you for standing by your side.",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Friendship",
    tag: "Little Reminders",
    description:
      "An unexpected token of affection, an inside joke etched into glass, or an artisan keepsake to celebrate kindred spirits.",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Christmas",
    tag: "Warmth & Giving",
    description:
      "Festive table accents, gilded festive glassware, and luxurious gift hampers dressed in silk velvet and seasonal botanicals.",
    image:
      "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Just Because",
    tag: "A Thoughtful Thought",
    description:
      "No calendar date needed. Simply a tangible whisper that someone is on your mind and held dearly in your thoughts.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
  },
];

export const COLLECTIONS_DATA: CollectionItem[] = [
  {
    id: "personalized-gifts",
    title: "Personalized Gifts",
    subtitle: "Names, dates & intimate notes in delicate typography",
    tag: "Bespoke Keepsakes",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    description:
      "From heirloom trinket boxes to customized leather and marble keepsakes, each item carries a story singular to the recipient.",
    featuredCount: 12,
  },
  {
    id: "engraved-glassware",
    title: "Engraved Glassware & Drinkware",
    subtitle: "Hand-etched crystal coupes, flutes & carafes",
    tag: "Signature Atelier",
    image: "/images/atelier-still-life.png",
    aspectRatio: "landscape",
    description:
      "Delicate fine-point diamond burin and laser engraving on lead-free European crystal. Every curve catching candlelight and celebration.",
    featuredCount: 16,
  },
  {
    id: "hand-painted-collection",
    title: "Hand-Painted Collection",
    subtitle: "One-of-a-kind brushwork, botanicals & custom palettes",
    tag: "Artisan Brushwork",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "tall",
    description:
      "Freehand painted floral sprigs, celestial illustrations, and delicate lettering rendered in cure-baked enamel pigment.",
    featuredCount: 9,
  },
  {
    id: "mirrors-accessories",
    title: "Mirrors & Accessories",
    subtitle: "Gilded vanity trays, calligraphed pocket mirrors & accents",
    tag: "Reflections & Grace",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "portrait",
    description:
      "Antique brass rims and high-clarity beveled mirrors inscribed with uplifting words and wedding day vows.",
    featuredCount: 8,
  },
  {
    id: "wedding-celebration",
    title: "Wedding & Celebration Gifts",
    subtitle: "Bridal party tokens, ring dishes & commemorative sets",
    tag: "Ceremony & Vows",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "landscape",
    description:
      "Thoughtfully curated for the big walk down the aisle, bridesmaid invitations, and milestone anniversary tables.",
    featuredCount: 14,
  },
  {
    id: "gift-sets-hampers",
    title: "Gift Sets & Hampers",
    subtitle: "Artisan combinations wrapped in raw silk & wax seals",
    tag: "The Complete Gesture",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85",
    aspectRatio: "square",
    description:
      "Layered unboxing rituals: keepsake birchwood or embossed boxes nestled in crinkled parchment and hand-pressed wax emblems.",
    featuredCount: 10,
  },
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 101,
    name: "The Monogrammed Vintage Coupe Set",
    tagline: "Pair of crystal coupes hand-engraved with bespoke initials & laurels",
    category: "Engraved Glassware & Drinkware",
    priceEstimate: "CAD $78.00 (Sample concept)",
    image: "/images/atelier-still-life.png",
    secondaryImage:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
    description:
      "An homage to classic Parisian cocktail hour. Two lead-free crystal champagne coupes with ultra-fine rims, each delicately etched with intertwining letters or wedding dates.",
    craftDetails: [
      "Hand-etched in our Oakville atelier",
      "Ultra-thin lip lead-free European crystal",
      "Dishwasher safe (gentle glass cycle)",
      "Presented in a cream foiled keepsake box with velvet bow",
    ],
    personalizationType: "engraved",
    personalizationPlaceholder: "e.g., C & M · 10.14.25 or monogram initials",
    occasions: ["Wedding", "Anniversary", "Engagement", "Birthday"],
    badge: "Atelier Signature",
    isFeatured: true,
    material: "Lead-free European Crystal, Silk Velvet Ribbon",
  },
  {
    id: 102,
    name: "Wildflower Botanical Keepsake Tray",
    tagline: "Hand-painted pressed glass vanity tray with 24k gold leaf rim",
    category: "Hand-Painted Collection",
    priceEstimate: "CAD $64.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
    secondaryImage:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85",
    description:
      "Each vanity tray is an original miniature artwork. Hand-painted with delicate sweet peas, chamomile, and olive sprigs using artisanal glass enamels, then heat-cured for lasting beauty.",
    craftDetails: [
      "Original freehand botanical illustration",
      "Beveled glass base with solid brass edging",
      "Personalized with hand-lettered calligraphy along the rim",
      "Felt-backed underside to protect tabletop finishes",
    ],
    personalizationType: "hand-painted",
    personalizationPlaceholder: "e.g., For Mama with all my love or Clara",
    occasions: ["Birthday", "Bridesmaid", "Friendship", "Just Because"],
    badge: "Original Artwork",
    isFeatured: true,
    material: "Glass, Brass Rim, Pigment Enamel",
  },
  {
    id: 103,
    name: "The Heirloom Calligraphed Compact Mirror",
    tagline: "Pocket vanity mirror with custom engraved affirmation or vows",
    category: "Mirrors & Accessories",
    priceEstimate: "CAD $42.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85",
    secondaryImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    description:
      "A tactile, weighted treasure made to live in a bride’s clutch or everyday tote. Polished rose gold or antique gold casing opens to dual normal and magnifying mirrors.",
    craftDetails: [
      "Dual optical glass mirrors (1x and 2x magnification)",
      "Precision laser-etched cursive script on reverse",
      "Spring snap closure with velvet dust pouch",
      "Includes personalized embossed gift card",
    ],
    personalizationType: "engraved",
    personalizationPlaceholder: "e.g., You look like poetry or Maid of Honour 2026",
    occasions: ["Bridesmaid", "Wedding", "Birthday", "Friendship"],
    badge: "Pocket Keepsake",
    isFeatured: true,
    material: "Polished Brass & Rose Alloy, Dual Beveled Mirror",
  },
  {
    id: 104,
    name: "The Atelier Celebration Hamper",
    tagline: "Curated gift set featuring engraved flutes, organic tea & soy candle",
    category: "Gift Sets & Hampers",
    priceEstimate: "CAD $145.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85",
    secondaryImage:
      "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1200&q=85",
    description:
      "An all-encompassing unboxing experience. Layered with tactile tissue, dried garden botanicals, hand-poured candle in amber glass, and your custom engraved drinkware.",
    craftDetails: [
      "Natural raw birchwood slide-top crate with monogram brand",
      "Hand-poured Ontario soy candle (wild fig & cedar)",
      "Two personalized engraved celebration glasses",
      "Sealed with hand-pressed wax stamp in berry or antique gold",
    ],
    personalizationType: "custom",
    personalizationPlaceholder: "e.g., The Mitchells · Est. 2026",
    occasions: ["Wedding", "Engagement", "Christmas", "Anniversary"],
    badge: "Bespoke Curated",
    isFeatured: true,
    material: "Birchwood Crate, Soy Wax, Crystal, Pressed Wax",
  },
  {
    id: 105,
    name: "Custom Calligraphy Linen Keepsake Album",
    tagline: "Embossed archival cotton album with ribbon tie and foil lettering",
    category: "Personalized Gifts",
    priceEstimate: "CAD $88.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=85",
    secondaryImage:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85",
    description:
      "Woven Belgian bookcloth cover with custom warm metallic foil debossing. Heavyweight acid-free deckle-edge pages ready for letters, photographs, and preserved petals.",
    craftDetails: [
      "Hand-bound with durable smyth-sewn stitching",
      "Matte gold or blind-embossed typography on linen cover",
      "Raw silk ribbon closure with frayed edge",
      "60 pages of 250gsm heavyweight textured paper",
    ],
    personalizationType: "foil",
    personalizationPlaceholder: "e.g., Our First Five Years · Elena & Noah",
    occasions: ["Wedding", "Anniversary", "Birthday", "Just Because"],
    badge: "Artisanal Bookcloth",
    isFeatured: false,
    material: "Belgian Linen, Heavyweight Archival Rag, Silk Ribbon",
  },
  {
    id: 106,
    name: "The Bridal Party Champagne Flute Trio",
    tagline: "Tapered crystal flutes with delicate handwritten script engraving",
    category: "Wedding & Celebration Gifts",
    priceEstimate: "CAD $96.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    secondaryImage: "/images/atelier-still-life.png",
    description:
      "Celebrate the ones who hold your bouquet and keep you laughing. Set of three crystal flutes engraved with personalized names in modern cursive calligraphy.",
    craftDetails: [
      "Laser rotary engraved with velvety frost finish",
      "Slender pulled stem with balanced crystal base",
      "Individually boxed with personalized bridal tag",
      "Custom bundle sizing available upon request",
    ],
    personalizationType: "engraved",
    personalizationPlaceholder: "e.g., Sophie (Maid of Honour), Maya, Chloe",
    occasions: ["Wedding", "Bridesmaid", "Engagement"],
    badge: "Bridal Favorite",
    isFeatured: false,
    material: "European Lead-Free Crystal, Grosgrain Ribbon",
  },
  {
    id: 107,
    name: "Gilded Olive Branch Glass Carafe",
    tagline: "Hand-painted botanical water pitcher with 22k gold accents",
    category: "Hand-Painted Collection",
    priceEstimate: "CAD $72.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85",
    secondaryImage:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
    description:
      "Brings sunlit Mediterranean charm to breakfast trays and dinner tables alike. Hand-painted with deep olive greenery and finished with brushstrokes of liquid gold luster.",
    craftDetails: [
      "Mouth-blown borosilicate glass (hot & cold suitable)",
      "Food-safe cured ceramic enamel painting",
      "Personalized with monogram crest or family name",
      "1.2L capacity with smooth dripless pour spout",
    ],
    personalizationType: "hand-painted",
    personalizationPlaceholder: "e.g., The Harrison Table · Est. 2021",
    occasions: ["Anniversary", "Wedding", "Birthday", "Christmas"],
    badge: "Hand-Painted",
    isFeatured: false,
    material: "Borosilicate Glass, Food-Safe Enamels, Gold Luster",
  },
  {
    id: 108,
    name: "The Petite Personalized Ring Trinket Dish",
    tagline: "Handmade ceramic dish with 24k gold luster script and scalloped edge",
    category: "Personalized Gifts",
    priceEstimate: "CAD $36.00 (Sample concept)",
    image:
      "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1200&q=85",
    secondaryImage:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85",
    description:
      "A charming bedside landing place for treasured rings and earrings. Hand-pinched stoneware clay with natural organic rim and delicate lettered initials.",
    craftDetails: [
      "Hand-shaped stoneware clay fired twice at 1220°C",
      "True 24k overglaze gold luster rim and initials",
      "Smooth satin glaze finish in warm eggshell cream",
      "Packaged in organic cotton drawstring pouch",
    ],
    personalizationType: "foil",
    personalizationPlaceholder: "e.g., A & S or Initial + Date",
    occasions: ["Engagement", "Wedding", "Bridesmaid", "Birthday"],
    badge: "Handmade Ceramic",
    isFeatured: false,
    material: "Stoneware Clay, 24k Gold Luster, Satin Glaze",
  },
];

export const EDITORIAL_CHAPTERS = [
  {
    number: "01",
    chapter: "THE CRAFT OF DETAIL",
    title: "The art of fine diamond glass engraving",
    subtitle: "Where modern typography meets heritage glass artistry.",
    description:
      "In our Oakville studio, every monogram begins with careful vector typography tailored to each customer’s rhythm. Lines curve around crystal stems with tactile precision that invites touch.",
    image: "/images/atelier-still-life.png",
    stat: "Artisanal",
    statLabel: "hand-guided rotary engraving",
  },
  {
    number: "02",
    chapter: "THE TACTILE PRESENTATION",
    title: "Unboxing is where the memory takes root",
    subtitle: "Tactile paper, hand-dyed silk ribbons, and warm wax seals.",
    description:
      "We believe the anticipation of opening a gift is as meaningful as what lies within. Every WNA commission is nestled in crinkled parchment paper, wrapped in keepsake boxes, and sealed with custom wax emblems.",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85",
    stat: "Keepsake",
    statLabel: "hand-finished gift presentation",
  },
  {
    number: "03",
    chapter: "THE BESPOKE PALETTE",
    title: "Botanicals cured by heat and patience",
    subtitle: "Freehand florals painted with pigment enamels.",
    description:
      "From delicate hydrangeas to olive leaves and celestial constellations, our hand-painted collection brings bespoke color to tabletop glassware. No two pieces share an identical brushstroke.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85",
    stat: "Unique",
    statLabel: "individually hand-painted creations",
  },
];

export const GIFT_FINDER_QUESTIONS = [
  {
    id: "recipient",
    step: 1,
    question: "Who are you shopping for?",
    hint: "Every relationship carries its own unspoken language.",
    options: [
      {
        label: "A Partner or Spouse",
        icon: "♡",
        subtitle: "Romantic, intimate & milestone-focused",
      },
      {
        label: "A Cherished Friend",
        icon: "✳",
        subtitle: "Joyful, personal & inside-joke friendly",
      },
      { label: "Family & Parents", icon: "⌂", subtitle: "Sentimental, heirloom & heart-forward" },
      { label: "The Wedding Party", icon: "✧", subtitle: "Bridal party tokens & celebratory sets" },
    ],
  },
  {
    id: "occasion",
    step: 2,
    question: "What’s the special occasion?",
    hint: "Marking a milestone or creating a sweet everyday surprise.",
    options: [
      { label: "Wedding or Engagement", icon: "💍", subtitle: "Toasts, vows & new beginnings" },
      {
        label: "Birthday Celebration",
        icon: "🎂",
        subtitle: "A personal tribute to their journey",
      },
      { label: "Anniversary Milestone", icon: "🕊", subtitle: "Honouring years of shared memories" },
      {
        label: "Just Because / Thinking of You",
        icon: "✉",
        subtitle: "Spontaneous kindness that means the most",
      },
    ],
  },
  {
    id: "aesthetic",
    step: 3,
    question: "What aesthetic feels most like them?",
    hint: "Choose the mood that sparks instant recognition.",
    options: [
      {
        label: "Delicate Engraved Glassware",
        icon: "🥂",
        subtitle: "Sparkling crystal, elegant script & candlelight",
      },
      {
        label: "Hand-Painted Botanicals",
        icon: "🌿",
        subtitle: "Artisan brushwork, organic florals & warmth",
      },
      {
        label: "Keepsake Mirrors & Vanity Accents",
        icon: "🪞",
        subtitle: "Gilded finishes, daily affirmations & grace",
      },
      {
        label: "The Complete Luxury Hamper",
        icon: "🎁",
        subtitle: "Layered unboxing, soy candle & ribbon details",
      },
    ],
  },
  {
    id: "budget",
    step: 4,
    question: "What budget range do you have in mind?",
    hint: "Sample estimates to help guide your inspiration.",
    options: [
      { label: "Under $50 CAD", icon: "✦", subtitle: "Trinket dishes & compact pocket mirrors" },
      {
        label: "$50 – $90 CAD",
        icon: "✦✦",
        subtitle: "Custom glassware pairs & hand-painted trays",
      },
      {
        label: "$90 – $140 CAD",
        icon: "✦✦✦",
        subtitle: "Bridal sets, decanters & keepsake albums",
      },
      { label: "$140+ CAD", icon: "✦✦✦✦", subtitle: "Signature luxury curated gift hampers" },
    ],
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 1,
    image: "/images/atelier-still-life.png",
    caption:
      "Candlelight bouncing off fresh engravings on vintage coupes. Ready for an October wedding toast.",
    tag: "#wnacreativeco",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    caption: "Soft rose linen and raw silk ribbons. Packaging day at the Oakville studio.",
    tag: "#thoughtfulgifting",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",
    caption: "Painting delicate chamomile petals one brushstroke at a time. No two ever identical.",
    tag: "#handpaintedglass",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
    caption:
      "The tactile ritual of a hand-pressed warm wax seal. Gilded berry wax for the holiday edition.",
    tag: "#unboxingexperience",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    caption: "“You look like poetry.” Custom pocket mirror heading to a maid of honour in Toronto.",
    tag: "#bespokemirror",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    caption:
      "Golden morning light filtering through our Oakville workbench. A fresh batch of champagne flutes.",
    tag: "#ateliernotes",
  },
];
