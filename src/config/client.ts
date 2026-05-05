// ============================================================
// CLIENT CONFIG — fill this in for each new client
// ============================================================
export const client = {
  name: "Your Business Name",
  nameShort: "Your Business",
  tagline: "Your tagline here.",
  phone: "(000) 000-0000",
  phoneRaw: "+10000000000",
  fax: "",                          // leave blank if no fax
  email: "contact@yourbusiness.com",
  address: {
    street: "123 Main Street",
    city: "Your City",
    state: "NY",
    zip: "00000",
  },
  serviceArea: "Your city and surrounding area",
  serviceAreaShort: "Your Region",
  yearsInBusiness: 10,
  certifications: ["Licensed", "Insured", "Bonded", "24/7 Emergency"],
  services: [
    { title: "Service One", href: "/services" },
    { title: "Service Two", href: "/services" },
    { title: "Service Three", href: "/services" },
  ],
  emergencyBanner: {
    headline: "Emergency? Call now — we respond fast.",
  },
  chat: {
    greeting: "Hi! How can I help you today? Are you dealing with an emergency or looking to schedule work?",
    // Describe the business, services, location, and how to handle emergencies.
    systemPrompt: `You are a helpful assistant for [Business Name], a licensed [industry] contractor serving [location]. You help customers with questions about [services]. For emergencies always prominently display the phone number [phone]. Before booking any appointment collect the customer's name, phone number, address, and description of the problem. Keep responses concise and professional. Never quote specific prices — tell customers a free estimate is available.`,
  },
  seo: {
    title: "Your Business — Professional Services",
    description: "Professional services in your area. Licensed, insured, and available 24/7.",
  },
  footer: {
    description: "Serving our community with quality work and honest pricing. Licensed, insured, and bonded.",
    serviceAreaLine: "Serving Your City and Surrounding Areas",
  },
};
