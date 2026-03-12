export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  category: 'Industry News' | 'Product Launches' | 'Buying Guides' | 'Company Updates';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'choosing-bulk-ac-supplier-jaipur',
    title: 'How to Choose the Right Bulk AC Supplier in Jaipur',
    description: 'A comprehensive guide for hotel owners and office managers looking for reliable air conditioning solutions at wholesale prices.',
    content: `
      <h2>Why Bulk Procurement Matters</h2>
      <p>When you're managing a large hotel or an office building in Jaipur, the heat isn't just a comfort issue—it's a business one. Buying ACs in bulk can save you up to 30% on initial costs, but the choice of supplier is critical.</p>
      
      <h3>1. Verify After-Sales Support</h3>
      <p>In a B2B environment, downtime is loss. Ensure your supplier has a local service center in Jaipur (like Jagatpura) to handle immediate repairs.</p>
      
      <h3>2. Look for GST Compliance</h3>
      <p>Always choose a registered wholesaler like PinPlug to ensure you get correct GST invoices for tax credits.</p>
      
      <h2>Top Tips for Bulk Buyers</h2>
      <ul>
        <li>Check energy efficiency ratings (5-star is better for long-term ROI).</li>
        <li>Negotiate on installation costs for larger orders.</li>
        <li>Ask for trade credit facilities.</li>
      </ul>
    `,
    category: 'Buying Guides',
    author: {
      name: 'Aditya Raj',
      role: 'Procurement Specialist',
      avatar: '/images/authors/aditya.jpg'
    },
    date: 'March 10, 2026',
    readTime: '6 min read',
    image: '/images/blog/ac-guide.jpg',
    tags: ['Bulk AC', 'Jaipur Business', 'Wholesale Electronics']
  },
  {
    id: 'blog-2',
    slug: 'latest-gadget-trends-2026',
    title: 'Top 5 Gadget Trends for Retailers in 2026',
    description: 'Explore the audio and tech trends that are driving consumer demand in the Rajasthan market this year.',
    content: `
      <h2>The Audio Renaissance</h2>
      <p>Wireless audio is no longer a luxury. In 2026, Hybrid ANC and spatial audio are the top requested features by tech-savvy consumers in Jaipur.</p>
      
      <h3>1. Sustainability in Electronics</h3>
      <p>Consumers are looking for eco-friendly packaging and recycled materials in their gadgets.</p>
      
      <h3>2. Smart Home Integration</h3>
      <p>Products that work with multi-ecosystem hubs (Matter support) are seeing 40% growth in retail sales.</p>
    `,
    category: 'Product Launches',
    author: {
      name: 'Neha Gupta',
      role: 'Tech Analyst',
      avatar: '/images/authors/neha.jpg'
    },
    date: 'March 05, 2026',
    readTime: '4 min read',
    image: '/images/blog/gadget-trends.jpg',
    tags: ['Tech Trends', 'Retail Business', 'Gadgets']
  }
];
