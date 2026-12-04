export type RoomCategory = "Living" | "Dining" | "Bedroom";

export interface FinishOption {
  id: string;
  name: string;
  timberSpec: string;
  swatchHex: string;
  grainHex: string;
  price: number;
  image: string;
  detailImage: string;
}

export interface FurniturePiece {
  id: string;
  slug: string;
  title: string;
  collection: string;
  category: RoomCategory;
  tagline: string;
  description: string;
  dimensions: string;
  weight: string;
  joinery: string;
  leadTime: string;
  badge?: string;
  finishes: FinishOption[];
}

export interface HeroHotspot {
  id: string;
  productId: string;
  xPercent: number;
  yPercent: number;
  align: "left" | "center" | "right";
}

export interface CategoryTile {
  id: string;
  category: RoomCategory | "All";
  eyebrow: string;
  title: string;
  pieceCount: string;
  description: string;
  image: string;
  spanClass: string;
}

export interface CraftPillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  specLabel: string;
  specValue: string;
  description: string;
  image: string;
}

export const HERO_SCENE_IMAGE =
  "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=85";

export const HERO_HOTSPOTS: HeroHotspot[] = [
  {
    id: "hs-sofa",
    productId: "kanso-modular-sofa",
    xPercent: 48,
    yPercent: 60,
    align: "center",
  },
  {
    id: "hs-table",
    productId: "vara-plinth-table",
    xPercent: 38,
    yPercent: 78,
    align: "left",
  },
  {
    id: "hs-chair",
    productId: "soren-lounge-chair",
    xPercent: 76,
    yPercent: 68,
    align: "right",
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "cat-living",
    category: "Living",
    eyebrow: "01 · Sanctuary",
    title: "Living Rooms",
    pieceCount: "4 Architectural Pieces",
    description:
      "Low-slung modular silhouettes grounded on kiln-dried Burma teak plinths and tactile Belgian bouclé.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    spanClass: "lg:col-span-7 lg:row-span-2",
  },
  {
    id: "cat-dining",
    category: "Dining",
    eyebrow: "02 · Gathering",
    title: "Dining & Gather",
    pieceCount: "3 Architectural Pieces",
    description:
      "Hand-planed monolithic timber tables anchored by wedged through-tenon joinery and paper-cord seating.",
    image:
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80",
    spanClass: "lg:col-span-5 lg:row-span-1",
  },
  {
    id: "cat-bedroom",
    category: "Bedroom",
    eyebrow: "03 · Repose",
    title: "Quiet Bedrooms",
    pieceCount: "3 Architectural Pieces",
    description:
      "Floating finger-jointed bed platforms and dovetailed bedside chests finished in hand-rubbed linseed oil.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
    spanClass: "lg:col-span-5 lg:row-span-1",
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: "pillar-teak",
    index: "01",
    title: "Kiln-Dried Solid Burma Teak",
    subtitle: "8–10% Equilibrium Moisture · Hand-Rubbed Tung Oil",
    specLabel: "Joinery Standard",
    specValue: "Wedged Mortise & Tenon",
    description:
      "Every structural rail is milled from FSC-certified, slow-seasoned heartwood rather than veneer. Invisible brass expansion cleats allow the solid timber to breathe across Indian monsoons and dry winters without warping.",
    image:
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pillar-textiles",
    index: "02",
    title: "Belgian Bouclé & Aniline Hide",
    subtitle: "85,000 Martindale Cycles · Vegetable-Tanned Full Grain",
    specLabel: "Upholstery Weight",
    specValue: "680 GSM Undyed Wool",
    description:
      "Woven in Flanders from unbleached alpaca-wool loops and paired with full-grain aniline saddle hides that develop a warm amber patina over decades of daily contact.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "pillar-brass",
    index: "03",
    title: "Unlacquered Architectural Brass",
    subtitle: "Sand-Cast Pulls & Recessed Shadow Reveals",
    specLabel: "Hardware Finish",
    specValue: "Hand-Brushed Solid Brass",
    description:
      "Zero plated zinc or synthetic coatings. Our pulls, plinth collars, and alignment pins are CNC-turned from solid C360 brass bar stock and hand-brushed to soften quietly with touch.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
  },
];

export const FURNITURE_CATALOG: FurniturePiece[] = [
  {
    id: "kanso-modular-sofa",
    slug: "kanso-low-slung-modular-sofa",
    title: "Kanso Low-Slung Modular Sofa",
    collection: "Kyoto Horizon Series",
    category: "Living",
    tagline: "Deep architectural lounge seating atop a cantilevered solid timber plinth.",
    description:
      "Designed for unhurried conversation, the Kanso pairs a feather-down wrapped natural latex core with an exposed solid hardwood base joined by recessed brass splines.",
    dimensions: "248 × 104 × 71 cm",
    weight: "86 kg",
    joinery: "Haunched mortise-and-tenon plinth with brass spline reinforcement",
    leadTime: "Made to order · 4–5 weeks",
    badge: "Flagship Piece",
    finishes: [
      {
        id: "teak-boucle",
        name: "Burma Teak · Oatmeal Bouclé",
        timberSpec: "Kiln-dried solid teak + 680 GSM Belgian bouclé",
        swatchHex: "#B68F63",
        grainHex: "#E8E1D5",
        price: 245000,
        image:
          "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-linen",
        name: "Smoked Walnut · Raw Slate Linen",
        timberSpec: "Fumed American walnut + heavy Belgian flax",
        swatchHex: "#5C4332",
        grainHex: "#9A9188",
        price: 262000,
        image:
          "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "ash-aniline",
        name: "Ebonized Ash · Cognac Aniline",
        timberSpec: "Charred ash plinth + full-grain saddle leather",
        swatchHex: "#2B2623",
        grainHex: "#9E5634",
        price: 298000,
        image:
          "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "soren-lounge-chair",
    slug: "soren-architectural-lounge-chair",
    title: "Soren Architectural Lounge Chair",
    collection: "Nordic Timber Edit",
    category: "Living",
    tagline: "Sculpted timber armrests and suspended saddle-leather sling.",
    description:
      "Hand-shaped armrests taper smoothly from 42mm to 18mm, cradling a tensioned full-grain leather or bouclé seat pitched at a calibrated 104-degree recline.",
    dimensions: "76 × 82 × 74 cm",
    weight: "19 kg",
    joinery: "Wedged blind tenons with hand-turned walnut dowels",
    leadTime: "In stock · Dispatches in 7 days",
    badge: "Architect's Pick",
    finishes: [
      {
        id: "oak-cognac",
        name: "White Oak · Cognac Saddle",
        timberSpec: "Quarter-sawn white oak + vegetable-tanned hide",
        swatchHex: "#C9AD88",
        grainHex: "#9F5432",
        price: 94500,
        image:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-espresso",
        name: "Smoked Walnut · Espresso Hide",
        timberSpec: "Oiled dark walnut + deep espresso aniline leather",
        swatchHex: "#5B4030",
        grainHex: "#31241E",
        price: 102000,
        image:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "teak-boucle",
        name: "Burma Teak · Limestone Bouclé",
        timberSpec: "Solid Burma teak + raw limestone wool bouclé",
        swatchHex: "#A87C4F",
        grainHex: "#DFD8CD",
        price: 98500,
        image:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "vara-plinth-table",
    slug: "vara-travertine-teak-plinth-table",
    title: "Vara Travertine & Teak Plinth Table",
    collection: "Monolith Living",
    category: "Living",
    tagline: "Honed Roman travertine inset flush into a solid teak architectural frame.",
    description:
      "A low-profile centerpiece pairing unsealed porous limestone with crisp chamfered timber edges and a recessed shadow gap beneath the tabletop.",
    dimensions: "140 × 85 × 32 cm",
    weight: "48 kg",
    joinery: "Mitered apron frame with concealed sliding dovetail battens",
    leadTime: "In stock · Dispatches in 5 days",
    finishes: [
      {
        id: "travertine-teak",
        name: "Honed Travertine · Burma Teak",
        timberSpec: "Italian travertine slab + oiled Burma teak",
        swatchHex: "#DDD3C2",
        grainHex: "#B18558",
        price: 78000,
        image:
          "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "limestone-walnut",
        name: "Warm Limestone · Smoked Walnut",
        timberSpec: "Matte limestone + fumed walnut gallery apron",
        swatchHex: "#CEC6B8",
        grainHex: "#5C4332",
        price: 84500,
        image:
          "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "all-teak",
        name: "Monolithic Natural Teak",
        timberSpec: "Book-matched solid heartwood teak planks",
        swatchHex: "#A87C4F",
        grainHex: "#8B623B",
        price: 72000,
        image:
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "tadao-fluted-credenza",
    slug: "tadao-fluted-tambour-credenza",
    title: "Tadao Fluted Tambour Credenza",
    collection: "Kyoto Horizon Series",
    category: "Living",
    tagline: "Reeded solid wood sliding tambour doors with sand-cast brass pulls.",
    description:
      "Precision-milled vertical fluting conceals generous acoustic-friendly media compartments, adjustable shelves, and braided cord-routing portals.",
    dimensions: "210 × 46 × 72 cm",
    weight: "74 kg",
    joinery: "Finger-jointed carcase with canvas-backed solid wood tambour",
    leadTime: "Made to order · 3–4 weeks",
    finishes: [
      {
        id: "teak-brass",
        name: "Burma Teak · Brushed Brass",
        timberSpec: "Solid seasoned teak + unlacquered brass",
        swatchHex: "#AD8153",
        grainHex: "#9A7B4F",
        price: 168000,
        image:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-brass",
        name: "American Walnut · Aged Bronze",
        timberSpec: "Kiln-dried black walnut + oil-rubbed bronze",
        swatchHex: "#553E2F",
        grainHex: "#443A32",
        price: 182000,
        image:
          "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "oak-brass",
        name: "Natural White Oak · Brushed Brass",
        timberSpec: "Rift-cut white oak + satin brass pulls",
        swatchHex: "#CDB593",
        grainHex: "#9A7B4F",
        price: 164000,
        image:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "kyoto-trestle-dining-table",
    slug: "kyoto-wedged-tenon-dining-table",
    title: "Kyoto Wedged-Tenon Dining Table",
    collection: "Atelier Dining",
    category: "Dining",
    tagline: "8-seater monolithic plank dining table with exposed architectural wedges.",
    description:
      "Three continuous 42mm thick heartwood planks are hand-planed and anchored to sculpted trestle legs without a single visible steel fastener.",
    dimensions: "240 × 100 × 75 cm",
    weight: "98 kg",
    joinery: "Wedged through-mortise and tenon trestle with butterfly keys",
    leadTime: "Made to order · 4–6 weeks",
    badge: "Heirloom Craft",
    finishes: [
      {
        id: "burma-teak",
        name: "Hand-Planed Burma Teak",
        timberSpec: "42mm solid heartwood Burma teak, matte tung oil",
        swatchHex: "#A87B4E",
        grainHex: "#875F39",
        price: 215000,
        image:
          "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "smoked-walnut",
        name: "Smoked American Walnut",
        timberSpec: "42mm kiln-dried walnut + ebony butterfly keys",
        swatchHex: "#583F2F",
        grainHex: "#3C2B20",
        price: 238000,
        image:
          "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "bleached-oak",
        name: "Soap-Washed White Oak",
        timberSpec: "Rift-sawn European oak with raw matte soap finish",
        swatchHex: "#D3BE9E",
        grainHex: "#BCA481",
        price: 205000,
        image:
          "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "maren-wishbone-chair-pair",
    slug: "maren-steam-bent-dining-chair-pair",
    title: "Maren Steam-Bent Dining Chair (Pair)",
    collection: "Atelier Dining",
    category: "Dining",
    tagline: "Single-piece steam-bent crest rail over hand-woven Danish paper cord.",
    description:
      "Each seat requires 125 meters of 3-ply twisted kraft cord hand-laced in an envelope weave for buoyant, breathable support across long dinners.",
    dimensions: "55 × 52 × 76 cm",
    weight: "6.4 kg each",
    joinery: "Steam-bent back rail with turned mortise leg joints",
    leadTime: "In stock · Dispatches in 5 days",
    finishes: [
      {
        id: "oak-natural-cord",
        name: "Natural Oak · Raw Paper Cord",
        timberSpec: "White oak frame + unbleached Danish paper cord",
        swatchHex: "#CCB492",
        grainHex: "#E3D9C7",
        price: 58500,
        image:
          "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-black-cord",
        name: "Smoked Walnut · Charcoal Cord",
        timberSpec: "Oiled dark walnut + waxed charcoal paper cord",
        swatchHex: "#5A4131",
        grainHex: "#2F2C29",
        price: 64000,
        image:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "teak-natural-cord",
        name: "Burma Teak · Natural Cord",
        timberSpec: "Kiln-dried Burma teak + natural twisted cord",
        swatchHex: "#A87C4F",
        grainHex: "#DFD4C2",
        price: 61500,
        image:
          "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "brera-waterfall-sideboard",
    slug: "brera-mitered-waterfall-sideboard",
    title: "Brera Mitered Waterfall Sideboard",
    collection: "Atelier Dining",
    category: "Dining",
    tagline: "Continuous book-matched grain wrapping a sculptural dining buffet.",
    description:
      "Tailored for tableware and linen storage, featuring soft-close brass pivot hinges, felt-lined cutlery trays, and a recessed travertine top rail.",
    dimensions: "190 × 48 × 78 cm",
    weight: "68 kg",
    joinery: "Locked 45-degree mitered waterfall edges with brass splines",
    leadTime: "Made to order · 3–4 weeks",
    finishes: [
      {
        id: "oak-brass",
        name: "Rift White Oak · Brushed Brass",
        timberSpec: "Quarter-sawn white oak + solid brass plinth",
        swatchHex: "#CBB390",
        grainHex: "#9A7B4F",
        price: 184000,
        image:
          "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-bronze",
        name: "Smoked Walnut · Burnished Bronze",
        timberSpec: "American walnut + dark patinated brass",
        swatchHex: "#5B4232",
        grainHex: "#493E35",
        price: 196000,
        image:
          "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "teak-brass",
        name: "Burma Teak · Satin Brass",
        timberSpec: "Seasoned Burma teak + raw satin brass",
        swatchHex: "#A67B4E",
        grainHex: "#9A7B4F",
        price: 189000,
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "alba-floating-bed",
    slug: "alba-floating-timber-platform-bed",
    title: "Alba Floating Timber Platform Bed",
    collection: "Quiet Repose",
    category: "Bedroom",
    tagline: "Cantilevered king platform with removable bouclé acoustic headboard.",
    description:
      "Inset timber legs create an effortless floating shadow line around the floor perimeter, paired with breathable solid cedar mattress slats.",
    dimensions: "218 × 212 × 96 cm (King)",
    weight: "92 kg",
    joinery: "Interlocking Japanese castle-joint corners (tool-free assembly)",
    leadTime: "Made to order · 4 weeks",
    badge: "Signature Suite",
    finishes: [
      {
        id: "teak-boucle",
        name: "Burma Teak · Oatmeal Bouclé",
        timberSpec: "Solid Burma teak + undyed wool bouclé headboard",
        swatchHex: "#A87C4F",
        grainHex: "#E6DFD3",
        price: 195000,
        image:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-charcoal",
        name: "Smoked Walnut · Charcoal Flax",
        timberSpec: "Fumed American walnut + heavy Belgian linen",
        swatchHex: "#5B4231",
        grainHex: "#55504B",
        price: 212000,
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "oak-flax",
        name: "White Oak · Warm Sandstone Flax",
        timberSpec: "Natural white oak + raw sandstone Belgian linen",
        swatchHex: "#CDB593",
        grainHex: "#D8CFC0",
        price: 188000,
        image:
          "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "nara-dovetail-nightstand",
    slug: "nara-dovetail-bedside-chest",
    title: "Nara Dovetail Bedside Chest",
    collection: "Quiet Repose",
    category: "Bedroom",
    tagline: "Dual-drawer bedside monolith with recessed solid brass finger reveals.",
    description:
      "Hand-cut half-blind dovetails meet quiet soft-close undermount runners, leaving the exterior timber silhouette uninterrupted.",
    dimensions: "58 × 44 × 52 cm",
    weight: "24 kg",
    joinery: "Through-dovetail drawer boxes with mitered casework",
    leadTime: "In stock · Dispatches in 5 days",
    finishes: [
      {
        id: "teak-brass",
        name: "Burma Teak · Recessed Brass",
        timberSpec: "Kiln-dried Burma teak + milled C360 brass channel",
        swatchHex: "#AC7E50",
        grainHex: "#9A7B4F",
        price: 48500,
        image:
          "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-brass",
        name: "Smoked Walnut · Brushed Brass",
        timberSpec: "American walnut + unlacquered brass reveal",
        swatchHex: "#594130",
        grainHex: "#9A7B4F",
        price: 52500,
        image:
          "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "oak-natural",
        name: "Natural White Oak",
        timberSpec: "Rift-cut white oak + matte clear wax finish",
        swatchHex: "#CCB594",
        grainHex: "#B59C78",
        price: 46500,
        image:
          "https://images.unsplash.com/photo-1688912741262-3722700fd39c?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
  {
    id: "loom-dressing-bench",
    slug: "loom-spindle-flax-dressing-bench",
    title: "Loom Spindle & Flax Dressing Bench",
    collection: "Quiet Repose",
    category: "Bedroom",
    tagline: "Turned solid timber stretcher base with button-free flax cushion.",
    description:
      "Proportioned for the foot of a king bed or an architectural entryway, combining turned spindle legs with a removable Belgian linen pad.",
    dimensions: "152 × 44 × 45 cm",
    weight: "17 kg",
    joinery: "Wedged round mortise-and-tenon legs with pegged stretcher",
    leadTime: "In stock · Dispatches in 7 days",
    finishes: [
      {
        id: "oak-flax",
        name: "White Oak · Belgian Flax",
        timberSpec: "Quarter-sawn white oak + raw undyed flax",
        swatchHex: "#CCB492",
        grainHex: "#DDD5C7",
        price: 54000,
        image:
          "https://images.unsplash.com/photo-1725784466820-2075dc747815?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "teak-boucle",
        name: "Burma Teak · Oatmeal Bouclé",
        timberSpec: "Oiled Burma teak + Belgian wool bouclé",
        swatchHex: "#AB7E50",
        grainHex: "#E8E1D5",
        price: 57500,
        image:
          "https://images.unsplash.com/photo-1591965293284-79d4586f4520?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
      },
      {
        id: "walnut-saddle",
        name: "Smoked Walnut · Saddle Hide",
        timberSpec: "Fumed walnut + hand-stitched aniline leather",
        swatchHex: "#5A4131",
        grainHex: "#9E5634",
        price: 64500,
        image:
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
        detailImage:
          "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1000&q=80",
      },
    ],
  },
];
