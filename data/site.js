export const site = {
  name: "Muhammad Tayyab",
  url: "https://tayyabportfolio.vercel.app",
  title: "Muhammad Tayyab – Shopify & WordPress Developer",
  description:
    "Shopify and WordPress Developer in Lahore, Pakistan, building responsive, conversion-focused eCommerce and business websites, Headless Shopify storefronts, AI chatbots, and custom-coded websites with admin dashboards.",
  email: "tayyabrajpoot35@gmail.com",
  formEndpoint: "https://formspree.io/f/xnnvvyqb",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Study & Work", href: "#study-work" },
  { label: "Why Hire Me", href: "#why-hire-me" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

// Paste a profile URL into an empty href to show that link in the footer.
export const socialLinks = [
  { label: "GitHub", href: "https://github.com/tayyabrajpoot826" },
  { label: "Portfolio", href: site.url },
  { label: "LinkedIn", href: "" },
  { label: "Facebook", href: "" },
  { label: "Instagram", href: "" },
];

export const facts = [
  { label: "Based in", value: "Lahore", delay: 300 },
  { label: "Experience", value: "Nearly 3 Years", delay: 450 },
  { label: "Languages", value: "English, Urdu", delay: 550 },
];

export const services = [
  "Shopify Themes",
  "Headless Shopify",
  "AI Chatbots",
  "WordPress Builds",
  "WooCommerce",
  "Custom Websites",
  "Admin Dashboards",
  "Webflow Sites",
  "API Integrations",
  "Speed Optimization",
];

export const tools = [
  "Liquid",
  "GraphQL",
  "JavaScript",
  "React.js",
  "PHP",
  "ACF",
  "Elementor",
  "Divi",
  "Avada",
  "WPBakery",
];

export const work = [
  [
    {
      period: "April 2024 — Present",
      title: "Shopify & WordPress Developer",
      place: "Technology Brainz",
      text: "Own custom Shopify and WordPress builds for international clients end to end, including reusable Liquid sections, Headless Shopify features, webhooks, and AI chatbots.",
    },
    {
      period: "March 2026 — October 2026",
      title: "Shopify & WordPress Developer",
      place: "Gapsoe Digital Services (Remote)",
      text: "Built Shopify, WordPress, Webflow, and Squarespace sites for international clients, with Storefront and Admin API integrations and React components in Shopify themes.",
    },
  ],
  [
    {
      period: "April 2025 — March 2026",
      title: "Shopify & WordPress Developer",
      place: "S&D Marketing (Hybrid)",
      text: "Turned design requirements into production-ready Shopify and WordPress sites, configured WooCommerce stores, and handled On-Page SEO and speed optimization.",
    },
    {
      period: "February 2024 — April 2024",
      title: "Web Development Intern",
      place: "Technology Brainz",
      text: "Moved from HTML5, CSS3, and JavaScript fundamentals into Shopify theme customization and WordPress development with Elementor and Git.",
    },
  ],
];

export const study = [
  [{ period: "In Progress", title: "BS Computer Science", place: "Virtual University of Pakistan" }],
  [{ period: "2018 — 2023", title: "Intermediate (ICS) & Matriculation", place: "Cadet College Pasrur" }],
];

export const reasons = [
  {
    title: "Shopify Theme Development",
    text: "I build custom Online Store 2.0 themes in Liquid, with reusable sections, Metafields, and Metaobjects that reduce repeat custom work on later builds.",
    points: ["Custom sections, blocks & JSON templates", "AJAX cart & cart drawer", "Store migration & app integrations"],
  },
  {
    title: "Headless Shopify & APIs",
    text: "I connect storefronts to external services through the Storefront and Admin APIs, with token-based authentication and secure API key handling.",
    points: ["GraphQL & REST APIs", "Order, product & inventory webhooks", "Validation, error & retry handling"],
  },
  {
    title: "AI Chatbots & Storefront Automation",
    text: "I integrate AI chatbots into Shopify stores, giving shoppers conversational assistance within the existing storefront design.",
    points: ["AI chatbots for Shopify stores", "Storefront chat experience", "Automated data syncs"],
  },
  {
    title: "WordPress & WooCommerce",
    text: "I build WordPress sites with custom PHP templates, ACF, and Custom Post Types, structured so clients can update content without developer support.",
    points: ["Elementor, Divi, Avada & WPBakery", "WooCommerce products & checkout flows", "Plugin integration & customization"],
  },
  {
    title: "Webflow & Squarespace",
    text: "I deliver responsive Webflow sites using CMS collections, interactions, and custom code embeds, and build and customize Squarespace sites.",
    points: ["Webflow CMS & dynamic content", "Interactions & third-party embeds", "Client handover & training"],
  },
  {
    title: "Custom Websites & Admin Dashboards",
    text: "When a ready-made platform doesn't fit, I code the website from scratch and build an admin dashboard around the way your business works, so your team can manage it from one place.",
    points: ["Fully custom-coded websites", "Admin dashboards built for your team", "Features planned around your workflow"],
  },
  {
    title: "End-to-End Ownership",
    text: "I take projects from requirements review through development, testing, optimization, and handover, then support them with maintenance and updates.",
    points: ["Core Web Vitals & page speed", "Cross-browser testing & QA", "Ongoing maintenance & feature updates"],
  },
];

export const skills = [
  { name: "HTML", icon: "html5" },
  { name: "CSS", icon: "css3" },
  { name: "Bootstrap", icon: "bootstrap" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Shopify", icon: "shopify" },
  { name: "WordPress", icon: "wordpress" },
  { name: "ACF", icon: "acf" },
  { name: "Squarespace", icon: "squarespace" },
  { name: "GitHub", icon: "github" },
];

export const skillGroups = [
  { name: "Shopify", items: "Liquid, Online Store 2.0, Metafields, Metaobjects, theme schema, Shopify CLI" },
  { name: "Headless & APIs", items: "Storefront API, Admin API, GraphQL, REST, webhooks, authentication, Postman" },
  { name: "AI Chatbots", items: "Chatbot integration and storefront chat for Shopify stores" },
  { name: "WordPress", items: "WooCommerce, ACF, Custom Post Types, PHP templates, hooks & filters" },
  { name: "Webflow & Squarespace", items: "Webflow CMS, interactions, custom code, Squarespace customization" },
  { name: "Custom Websites", items: "Custom-coded websites, custom admin dashboards, responsive layouts" },
  { name: "Front-End", items: "JavaScript (ES6+), React.js, HTML5, CSS3, Bootstrap, jQuery" },
  { name: "SEO & Performance", items: "On-Page SEO, Core Web Vitals, page speed, cross-browser testing" },
  { name: "Workflow", items: "Git, GitHub, VS Code, Vercel, Chrome DevTools, cPanel" },
];

export const inquiryTypes = [
  "Shopify store or theme",
  "Headless Shopify or API integration",
  "AI chatbot for a Shopify store",
  "WordPress or WooCommerce site",
  "Webflow or Squarespace site",
  "Custom website or admin dashboard",
  "Job opportunity",
  "Something else",
];
