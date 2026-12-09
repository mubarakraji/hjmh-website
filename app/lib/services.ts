export type Service = {
  slug: string;
  title: string;
  cardDescription: string;
  image: string;
  imageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  headline: string;
  summary: string;
  overviewHeading: string;
  overview: string;
  products?: string[];
  offeringsLabel: string;
  offeringsHeading: string;
  offeringsDescription: string;
  suitableFor: string[];
  contactPrompt: string;
  related: string[];
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "digital-printing",
    title: "Digital Printing",
    cardDescription: "Sharp, dependable prints for everything from single copies to bulk orders.",
    image: "/images/digital-printing.jpg",
    imageAlt: "Digital inkjet printer loaded with colour cartridges",
    heroImage: "/images/service-hero-digital-printing.jpg",
    heroImageAlt: "Digital printing machine in a professional print studio",
    headline: "Sharp prints. Professional results.",
    summary: "Reliable digital printing for everyday requirements, business communications and bulk print orders.",
    overviewHeading: "From one copy to a complete print run.",
    overview:
      "Our digital printing service supports a range of print quantities, from individual copies to bulk runs. We focus on clear output and professional presentation for personal, commercial and organisational requirements.",
    offeringsLabel: "Suitable For",
    offeringsHeading: "Flexible printing for different needs.",
    offeringsDescription:
      "Choose digital printing for a single copy, a short run or larger everyday print requirements.",
    suitableFor: ["Single-copy printing", "Small print orders", "Bulk print runs", "Everyday business and personal printing"],
    contactPrompt: "Need something printed? Contact us with your artwork, quantity and specifications.",
    related: ["corporate-stationery", "promotional-materials"],
    metaTitle: "Digital Printing in Abuja | HJMH Innovations",
    metaDescription: "Professional digital printing for single copies, everyday requirements and bulk print runs.",
  },
  {
    slug: "large-format-printing",
    title: "Large-Format Printing",
    cardDescription: "Make a bigger impression with banners, vinyl prints and roll-up displays.",
    image: "/images/large-format.jpg",
    imageAlt: "Large-format printing equipment producing a wide display",
    heroImage: "/images/service-hero-large-format.jpg",
    heroImageAlt: "Large printed photographic displays being reviewed in a studio",
    headline: "Make a bigger impression.",
    summary: "Create bold, visible displays for your business, events and promotional activities.",
    overviewHeading: "Make room for your message.",
    overview:
      "Our large-format printing solutions help your message stand out in public and commercial spaces. From event displays to shopfront promotions, we produce materials designed to communicate your brand at scale.",
    products: ["Banners", "Vinyl prints", "Roll-up banners"],
    offeringsLabel: "Product Range",
    offeringsHeading: "Displays designed to get noticed.",
    offeringsDescription:
      "Choose a large-format option for events, retail promotions and shopfront campaigns.",
    suitableFor: ["Events", "Exhibitions", "Retail promotions", "Shopfronts and brand campaigns"],
    contactPrompt: "Tell us your preferred dimensions, artwork and intended use so we can discuss your project.",
    related: ["signage", "promotional-materials"],
    metaTitle: "Large-Format Printing in Abuja | HJMH Innovations",
    metaDescription: "Explore banners, vinyl prints and roll-up displays for events, promotions and shopfronts.",
  },
  {
    slug: "corporate-stationery",
    title: "Corporate Stationery",
    cardDescription: "Present your business professionally with branded stationery.",
    image: "/images/stationery.jpg",
    imageAlt: "Blank business cards arranged on a coloured background for custom branding",
    heroImage: "/images/service-hero-corporate-stationery.jpg",
    heroImageAlt: "Pens and stationery arranged on a clean sheet of paper",
    headline: "Make every first impression count.",
    summary: "Professional stationery that reflects your brand across everyday business communications.",
    overviewHeading: "Keep every business touchpoint on brand.",
    overview:
      "Build a consistent corporate identity with printed stationery that represents your organisation professionally, from introductions and meetings to formal correspondence.",
    products: ["Business cards", "Letterheads", "Corporate folders"],
    offeringsLabel: "Product Range",
    offeringsHeading: "The stationery your business runs on.",
    offeringsDescription:
      "Bring a consistent look to introductions, meetings and everyday business communication.",
    suitableFor: ["Start-ups", "Established businesses", "Corporate organisations", "Government institutions"],
    contactPrompt: "Give your business a consistent professional look. Contact us to discuss your stationery needs.",
    related: ["digital-printing", "branded-merchandise"],
    metaTitle: "Corporate Stationery | HJMH Innovations",
    metaDescription: "Professional business cards, letterheads and corporate folders for a consistent brand identity.",
  },
  {
    slug: "signage",
    title: "Signage",
    cardDescription: "Create visible, distinctive spaces with shopfront, indoor and directional signage.",
    image: "/images/signage.jpg",
    imageAlt: "Indoor directional sign with parking, cafe and arrow symbols",
    heroImage: "/images/service-hero-signage.jpg",
    heroImageAlt: "A large blank roadside billboard ready for signage",
    headline: "Make your brand impossible to overlook.",
    summary: "Signage solutions that help customers find, recognise and engage with your business.",
    overviewHeading: "Make your space easier to recognise and navigate.",
    overview:
      "Our signage services support brand visibility and navigation across commercial and indoor spaces. We help you communicate your identity through shopfront, directional and indoor branding materials.",
    products: ["Shopfront signage", "Directional signage", "Indoor branding"],
    offeringsLabel: "Product Range",
    offeringsHeading: "Signage for every point of contact.",
    offeringsDescription:
      "Guide customers and build recognition with signage for shopfronts, interiors and shared spaces.",
    suitableFor: ["Retail outlets", "Offices", "Commercial premises", "Institutional spaces"],
    contactPrompt: "Share your signage requirements, location and preferred dimensions to discuss your project.",
    related: ["large-format-printing", "corporate-stationery"],
    metaTitle: "Signage & Indoor Branding | HJMH Innovations",
    metaDescription: "Discover shopfront signage, directional signage and indoor branding solutions.",
  },
  {
    slug: "branded-merchandise",
    title: "Branded Merchandise",
    cardDescription: "Put your brand in people's hands with personalised merchandise and gifts.",
    image: "/images/branded-merchandise.jpg",
    imageAlt: "A reusable tote bag ready for custom branding",
    heroImage: "/images/service-hero-branded-merchandise.jpg",
    heroImageAlt: "Two blank white mugs ready for custom branding",
    headline: "Your brand, wherever it goes.",
    summary: "Create memorable branded products for customers, employees, events and corporate gifting.",
    overviewHeading: "Take your brand beyond the page.",
    overview:
      "Turn everyday items into opportunities for brand recognition. Our branded merchandise solutions help businesses and organisations extend their identity beyond traditional printed materials.",
    products: ["Branded mugs", "T-shirts", "Caps", "Pens", "Gift items"],
    offeringsLabel: "Product Range",
    offeringsHeading: "Useful items, made memorable.",
    offeringsDescription:
      "Extend your identity through merchandise for campaigns, employees, events and gifting.",
    suitableFor: ["Corporate gifting", "Promotional campaigns", "Events", "Employee merchandise and personal gifts"],
    contactPrompt: "Tell us which products you need and how you would like them branded.",
    related: ["promotional-materials", "corporate-stationery"],
    metaTitle: "Branded Merchandise | HJMH Innovations",
    metaDescription: "Explore branded mugs, T-shirts, caps, pens and gift items for your business or event.",
  },
  {
    slug: "promotional-materials",
    title: "Promotional Materials",
    cardDescription: "Communicate your message with flyers, brochures, posters and campaign materials.",
    image: "/images/promotional-print.jpg",
    imageAlt: "Printed flyers and promotional materials on a display board",
    heroImage: "/images/service-hero-promotional-materials.jpg",
    heroImageAlt: "A printed flyer being shared between two people",
    headline: "Get your message seen.",
    summary: "Printed marketing materials that help you reach your audience and communicate with confidence.",
    overviewHeading: "Give every campaign a clear voice.",
    overview:
      "Whether you are promoting a business, launching a campaign or sharing information, our promotional printing services help present your message clearly and professionally.",
    products: ["Flyers", "Brochures", "Posters", "Campaign materials"],
    offeringsLabel: "Product Range",
    offeringsHeading: "A format for every kind of message.",
    offeringsDescription:
      "Bring campaigns to life with printed materials for promotions, public information and events.",
    suitableFor: ["Marketing campaigns", "Product promotions", "Public awareness programmes", "Events"],
    contactPrompt: "Planning a promotion or campaign? Tell us what you need and get in touch.",
    related: ["digital-printing", "large-format-printing"],
    metaTitle: "Promotional Printing | HJMH Innovations",
    metaDescription: "Flyers, brochures, posters and campaign materials to help your message reach its audience.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
