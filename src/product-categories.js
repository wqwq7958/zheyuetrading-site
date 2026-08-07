const categoryAsset = (name) => `/assets/category-products/${name}`;
const realAsset = (name) => `/assets/real/${name}`;

export const sourcingCapabilities = [
  "Supplier Matching",
  "OEM Customization",
  "Product Development",
  "Quality Inspection",
  "Export Coordination",
];

export const buyerTypes = [
  "Importers",
  "Distributors",
  "Retail Brands",
  "Contractors",
  "Growing Businesses",
];

export const productCategories = [
  {
    path: "/products/garden-outdoor",
    title: "Garden & Outdoor Products",
    cardIntro:
      "Outdoor living, garden tools, storage and patio products sourced through reliable Chinese manufacturers.",
    image: categoryAsset("garden-folding-table-chair.webp"),
    heroImage: categoryAsset("garden-storage.webp"),
    subtitle: "Reliable China sourcing solutions for outdoor living and garden products.",
    description:
      "Zheyue Trading helps global buyers source reliable garden products through trusted Chinese manufacturing partners, including OEM development, quality coordination and export support.",
    products: [
      {
        name: "Artificial Grass",
        image: categoryAsset("garden-artificial-grass.webp"),
        alt: "Artificial grass product sourced by Zheyue Trading",
        oemAvailable: true,
      },
      {
        name: "Folding Table and Chair",
        image: categoryAsset("garden-folding-table-chair.webp"),
        alt: "Outdoor folding table and chair sourcing product",
        oemAvailable: true,
      },
      {
        name: "Garden Storage Box",
        image: categoryAsset("garden-storage.webp"),
        alt: "Garden storage box OEM sourcing product",
        oemAvailable: true,
      },
      {
        name: "Hose Reel Cart",
        image: categoryAsset("garden-hose-reel-cart.webp"),
        alt: "Hose reel cart product for garden sourcing",
        oemAvailable: true,
      },
      {
        name: "Garden Spray Gun",
        image: categoryAsset("garden-spray-gun.webp"),
        alt: "Garden spray gun sourced from China",
        oemAvailable: true,
      },
      {
        name: "Collapsible Rain Barrel",
        image: categoryAsset("garden-water-barrel.webp"),
        alt: "Collapsible rain barrel outdoor sourcing product",
        oemAvailable: true,
      },
    ],
  },
  {
    path: "/products/furniture",
    title: "Furniture & Home Products",
    cardIntro:
      "Home, office, children and project furniture supported by flexible sourcing and customization coordination.",
    image: categoryAsset("furniture-wooden-chair-table.webp"),
    heroImage: realAsset("furniture-showroom-sourcing-visit.webp"),
    subtitle: "Furniture sourcing support for growing brands, importers and project buyers.",
    description:
      "We help buyers compare suitable furniture manufacturers, confirm specifications, coordinate samples and follow production details for export-ready orders.",
    products: [
      {
        name: "Phone Booth",
        image: categoryAsset("furniture-phone-booth.webp"),
        alt: "Office phone booth furniture sourcing product",
        oemAvailable: true,
      },
      {
        name: "Glass Partition",
        image: categoryAsset("furniture-glass-partition.webp"),
        alt: "Office glass partition sourcing solution",
        oemAvailable: true,
      },
      {
        name: "Lift Stand Table",
        image: categoryAsset("furniture-lift-table.webp"),
        alt: "Lift stand table furniture product",
        oemAvailable: true,
      },
      {
        name: "Office Table Legs",
        image: categoryAsset("furniture-table-leg.webp"),
        alt: "Office table leg OEM sourcing product",
        oemAvailable: true,
      },
      {
        name: "Wooden Chair and Table",
        image: categoryAsset("furniture-wooden-chair-table.webp"),
        alt: "Wooden chair and table furniture sourcing",
        oemAvailable: true,
      },
    ],
  },
  {
    path: "/products/sanitary",
    title: "Bathroom & Sanitary Products",
    cardIntro:
      "Toilets, faucets, shower systems and bathroom hardware with supplier matching and quality coordination.",
    image: categoryAsset("sanitary-smart-toilet.webp"),
    heroImage: categoryAsset("sanitary-shower.webp"),
    subtitle: "Reliable sourcing for bathroom and sanitary product lines.",
    description:
      "Zheyue Trading supports sanitary product sourcing through manufacturer comparison, product detail confirmation, packaging coordination and export follow-up.",
    products: [
      {
        name: "Two Piece Toilet",
        image: categoryAsset("sanitary-toilet.webp"),
        alt: "Two piece toilet sanitary product",
        oemAvailable: true,
      },
      {
        name: "Smart Toilet",
        image: categoryAsset("sanitary-smart-toilet.webp"),
        alt: "Smart toilet bathroom sourcing product",
        oemAvailable: true,
      },
      {
        name: "Basin Mixer",
        image: categoryAsset("sanitary-basin-mixer.webp"),
        alt: "Basin mixer faucet sourcing product",
        oemAvailable: true,
      },
      {
        name: "Shower Set",
        image: categoryAsset("sanitary-shower.webp"),
        alt: "Bathroom shower set sourcing product",
        oemAvailable: true,
      },
      {
        name: "Towel Rail",
        image: categoryAsset("sanitary-towel-rail.webp"),
        alt: "Bathroom towel rail sanitary product",
        oemAvailable: true,
      },
    ],
  },
  {
    path: "/products/consumer-products",
    title: "Daily Consumer Products",
    cardIntro:
      "Household, personal care and paper products sourced around your target market, packaging and volume needs.",
    image: categoryAsset("consumer-baby-wipes.webp"),
    heroImage: categoryAsset("consumer-lotion-tissues.webp"),
    subtitle: "Flexible consumer product sourcing for importers, retailers and brand owners.",
    description:
      "We coordinate suitable daily consumer product manufacturers, OEM packaging options, sample checks and export details for small and medium-sized buyers.",
    products: [
      {
        name: "Sanitary Napkins",
        image: categoryAsset("consumer-sanitary-napkins.webp"),
        alt: "Sanitary napkins consumer product sourcing",
        oemAvailable: true,
      },
      {
        name: "Adult Pads",
        image: categoryAsset("consumer-adult-pads.webp"),
        alt: "Adult pads daily consumer product",
        oemAvailable: true,
      },
      {
        name: "Baby Wipes",
        image: categoryAsset("consumer-baby-wipes.webp"),
        alt: "Baby wipes OEM consumer product",
        oemAvailable: true,
      },
      {
        name: "Baby Pull-up Pants",
        image: categoryAsset("consumer-pull-ups.webp"),
        alt: "Baby pull-up pants sourcing product",
        oemAvailable: true,
      },
      {
        name: "Lotion Tissues",
        image: categoryAsset("consumer-lotion-tissues.webp"),
        alt: "Lotion tissues consumer sourcing product",
        oemAvailable: true,
      },
      {
        name: "Facial Tissues",
        image: categoryAsset("consumer-facial-tissues.webp"),
        alt: "Facial tissues daily consumer sourcing product",
        oemAvailable: true,
      },
    ],
  },
  {
    path: "/products/oem-solutions",
    title: "Custom OEM Solutions",
    cardIntro:
      "Custom products, packaging, colors, material options and development support from idea to sample confirmation.",
    image: categoryAsset("oem-notebook.webp"),
    heroImage: realAsset("factory-quality-inspection.webp"),
    subtitle: "OEM and custom sourcing support for buyer-specific product ideas.",
    description:
      "Our team helps customers turn requirements into manufacturable products by coordinating design communication, supplier matching, samples, packaging and export preparation.",
    products: [
      {
        name: "Custom Packaging Box",
        image: categoryAsset("oem-packaging-box.webp"),
        alt: "Custom packaging box OEM product",
        oemAvailable: true,
      },
      {
        name: "Custom Scarf",
        image: categoryAsset("oem-scarf.webp"),
        alt: "Custom scarf OEM product development",
        oemAvailable: true,
      },
      {
        name: "Client Design Notebook",
        image: categoryAsset("oem-notebook.webp"),
        alt: "Notebook with client design OEM product",
        oemAvailable: true,
      },
      {
        name: "Laundry Pod Packaging",
        image: categoryAsset("oem-laundry-pod.webp"),
        alt: "Laundry pod packaging OEM solution",
        oemAvailable: true,
      },
    ],
  },
];

export function getProductCategoryByPath(pathname) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  return productCategories.find((category) => category.path === normalizedPath) ?? null;
}
