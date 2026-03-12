export interface Product {
  id: string;
  name: string;
  category: 'large-appliances' | 'gadgets' | 'kitchen' | 'solutions';
  subcategory: string;
  brand: string;
  price: {
    retail: number;
    bulkRange: string;
  };
  moq: number;
  specs: Record<string, string>;
  description: string;
  image: string;
  has3D: boolean;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'ac-1',
    name: 'Arctic Flow 1.5 Ton 5-Star Split AC',
    category: 'large-appliances',
    subcategory: 'Air Conditioners',
    brand: 'FrostEdge',
    price: {
      retail: 45000,
      bulkRange: '₹38,000 – ₹32,000/unit'
    },
    moq: 5,
    specs: {
      'Capacity': '1.5 Ton',
      'Energy Rating': '5 Star',
      'Copper': '100% Copper',
      'Warranty': '1 Year Comprehensive, 10 Year Compressor'
    },
    description: 'High-performance split AC with smart inverter technology and stabilizer-free operation. Perfect for offices and large commercial spaces.',
    image: '/images/products/ac-image.jpg',
    has3D: true,
    featured: true
  },
  {
    id: 'hp-1',
    name: 'SonicWave Elite Wireless Headphones',
    category: 'gadgets',
    subcategory: 'Audio',
    brand: 'Audiovox',
    price: {
      retail: 8999,
      bulkRange: '₹6,500 – ₹4,800/unit'
    },
    moq: 20,
    specs: {
      'Battery': '40 Hours',
      'ANC': 'Yes (Hybrid)',
      'Connectivity': 'Bluetooth 5.2',
      'Drivers': '40mm Neodymium'
    },
    description: 'Studio-quality wireless headphones with active noise cancellation and ergonomic design for long sessions.',
    image: '/images/products/hp-1.jpg',
    has3D: true,
    featured: true
  },
  {
    id: 'mg-1',
    name: 'ProBlend 750W Mixer Grinder',
    category: 'kitchen',
    subcategory: 'Small Appliances',
    brand: 'ChefLine',
    price: {
      retail: 4500,
      bulkRange: '₹3,200 – ₹2,500/unit'
    },
    moq: 10,
    specs: {
      'Power': '750 Watts',
      'Jars': '3 Stainless Steel Jars',
      'Warranty': '2 Years'
    },
    description: 'Heavy-duty mixer grinder with high-torque motor and pulse function for efficient spice grinding.',
    image: '/images/products/mg-1.jpg',
    has3D: false
  },
  {
    id: 'rf-1',
    name: 'Double Door Inverter Refrigerator (350L)',
    category: 'large-appliances',
    subcategory: 'Refrigerators',
    brand: 'CoolMaster',
    price: {
      retail: 35000,
      bulkRange: '₹29,000 – ₹26,000/unit'
    },
    moq: 3,
    specs: {
      'Capacity': '350 Liters',
      'Type': 'Double Door',
      'Defrost': 'Frost Free'
    },
    description: 'Spacious refrigerator with twin-cooling logic and convertible freezer modes.',
    image: '/images/products/rf-1.jpg',
    has3D: true
  }
];
