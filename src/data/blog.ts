export type BlogPost = {
  slug: string;
  category: "Logistics" | "Wholesale Electronics";
  title: string;
  description: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "pallet-freight-quote-checklist",
    category: "Logistics",
    title: "What to include in a pallet freight quote request",
    description: "A five-point checklist for requesting a road freight quote, from pickup details to pallet dimensions.",
    intro: "Requesting a quote for a pallet shipment? Send the details below in your first email so we can discuss the right transport options for your load.",
    sections: [
      {
        heading: "Pickup and delivery locations",
        body: "Include the town, postcode and country at both ends. If you know the full addresses, add them too. Mention if either site has restricted vehicle access or requires a loading appointment.",
      },
      {
        heading: "What you are shipping",
        body: "Describe what is on the pallets. Flag any fragile goods, items that must stay upright or other special handling needs.",
      },
      {
        heading: "Pallet dimensions and gross weight",
        body: "Give the loaded length, width and height of each pallet, plus its gross weight including the pallet and packaging. Say whether the pallets can be stacked and point out any overhang.",
      },
      {
        heading: "Number of pallets",
        body: "State the total count. If the pallets vary in size or weight, list how many of each type you are sending.",
      },
      {
        heading: "Pickup and delivery dates",
        body: "Tell us when the goods will be ready, whether there is a firm delivery deadline and how much flexibility you have on the dates. Include warehouse opening hours if they matter for collection or delivery.",
      },
    ],
  },
];

export const blogPostPath = (slug: string) => `/blog/${slug}`;
export const findBlogPost = (slug: string) => blogPosts.find((post) => post.slug === slug);
