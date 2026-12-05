export type StudioProject = {
 slug: string;
 name: string;
 title: string;
 category: string;
 status: string;
 description: string;
 image: string;
 imageWidth: number;
 imageHeight: number;
};
export const hairDriver: StudioProject = {
 slug: "hair-driver",
 name: "Hair Driver",
 title: "Customer feedback, made easier.",
 category: "AI & Business Automation",
 status: "Live",
 description: "A branded, mobile-friendly customer feedback experience for a family salon and academy.",
 image: "/projects/hair-driver/preview.webp",
 imageWidth: 1200,
 imageHeight: 728,
};
export const shreeMaruti: StudioProject = {
 slug: "shree-maruti-jewellers",
 name: "Shree Maruti Jewellers",
 title: "An online showcase for a jewellery brand.",
 category: "Website Design & Development",
 status: "Live",
 description: "A responsive brand website with collection showcases, a visual gallery and a clear path to showroom enquiries.",
 image: "/projects/shree-maruti-jewellers/hero.webp",
 imageWidth: 1440,
 imageHeight: 552,
};
export const aadharMetalworks: StudioProject = {
 slug: "aadhar-metalworks",
 name: "Aadhar Metalworks",
 title: "A digital catalogue for wholesale buyers.",
 category: "B2B Website & Product Catalogue",
 status: "Live",
 description: "A B2B manufacturing website with a searchable product catalogue, custom product options and bulk quotation enquiries.",
 image: "/projects/aadhar-metalworks/preview.webp",
 imageWidth: 1440,
 imageHeight: 900,
};
export const smartGold: StudioProject = {
 slug: "smart-gold",
 name: "Smart Gold",
 title: "Jewellery billing and daily operations in one place.",
 category: "Custom Business Software",
 status: "Private application",
 description: "An installable web app for jewellers, with fast billing, invoice and PDF reports, customer records and staff access management.",
 image: "/projects/smart-gold/invoices.webp",
 imageWidth: 1440,
 imageHeight: 666,
};
export const udharTracker: StudioProject = {
 slug: "udhar-tracker",
 name: "Udhar Tracker",
 title: "Money, lending and everyday records in your pocket.",
 category: "Mobile App Development",
 status: "Android application",
 description: "An offline-first Android app for tracking money lent or borrowed, item records, wallets, expenses and reminders.",
 image: "/projects/udhar-tracker/preview.webp",
 imageWidth: 988,
 imageHeight: 694,
};
export const astarFabric: StudioProject = {
 slug: "astar-fabric",
 name: "Astar Fabric",
 title: "A workspace for fabric wholesale operations.",
 category: "Custom Business Software",
 status: "Web application",
 description: "A custom web application for fabric inventory, customer and supplier records, goods receipts and purchase workflows.",
 image: "/projects/astar-fabric/stock.webp",
 imageWidth: 1440,
 imageHeight: 960,
};
export const studioProjects = [astarFabric, hairDriver, udharTracker, aadharMetalworks, smartGold, shreeMaruti];
