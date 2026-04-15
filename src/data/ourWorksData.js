export const ourWorksProjects = [
  // Book Bus System is a travel booking project for bus tickets and route management.
  {
    id: 1,
    slug: "book-bus-system",
    title: "Book Bus System",
    subtitle: "A complete online bus booking and route management platform",
    client: "Book Bus",
    industry: "Transportation",
    location: "Sri Lanka",
    description:
      "A digital platform for bus ticket search, seat selection, booking, and operator route management.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1400&q=80&auto=format&fit=crop",
    heroImage:
      "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=1800&q=80&auto=format&fit=crop",
    tech: ["React", "Node.js", "MongoDB", "Google Maps API"],
    services: ["UI/UX Design", "Web Development", "Backend Integration"],
    about:
      "Book Bus needed to modernize traditional counter-based booking with a fast digital system for passengers and operators. The focus was real-time route visibility, seat-level booking, and automated ticket confirmations.",
    objectives: [
      "Enable easy route and schedule discovery for travelers",
      "Provide live seat selection and instant booking confirmation",
      "Give operators centralized trip and booking management",
    ],
    solution: [
      "We built passenger and operator dashboards with clear workflows for search, booking, cancellations, and trip updates.",
      "A real-time seat mapping module was implemented to prevent double bookings and improve booking confidence.",
      "The platform integrates digital payments, booking history, and SMS/email ticket notifications.",
    ],
    results: [
      { label: "Online Bookings", value: "+52%" },
      { label: "Booking Time", value: "-39%" },
      { label: "Operator Efficiency", value: "+34%" },
    ],
  },
  // Restaurant POS is a point-of-sale project for restaurant billing and order handling.
  {
    id: 2,
    slug: "restaurant-pos-system",
    title: "Restaurant POS",
    subtitle: "A fast and reliable point-of-sale solution for modern restaurants",
    client: "Multi-Branch Restaurant Operations",
    industry: "Food and Beverage",
    location: "Colombo, Sri Lanka",
    description:
      "A restaurant POS system for order taking, kitchen coordination, billing, and sales reporting.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80&auto=format&fit=crop",
    heroImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=80&auto=format&fit=crop",
    tech: ["React", "Node.js", "PostgreSQL", "Socket.IO"],
    services: ["Product Design", "POS Development", "System Integration"],
    about:
      "The operations team wanted to replace manual billing and disconnected tools with a unified POS platform that supports dine-in, takeaway, and delivery operations.",
    objectives: [
      "Speed up order-to-bill workflows during peak hours",
      "Improve kitchen coordination with real-time order statuses",
      "Provide accurate daily sales and inventory insights",
    ],
    solution: [
      "We developed role-based POS interfaces for cashiers, kitchen staff, and managers.",
      "A live kitchen display and order queue were implemented to reduce communication gaps between service and preparation teams.",
      "The system includes receipt printing, payment tracking, tax handling, and shift-level sales reports.",
    ],
    results: [
      { label: "Order Processing Speed", value: "+46%" },
      { label: "Billing Errors", value: "-31%" },
      { label: "Daily Revenue Visibility", value: "+40%" },
    ],
  },
];
