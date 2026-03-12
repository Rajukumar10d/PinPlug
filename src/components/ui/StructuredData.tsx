import { Product } from '@/data/products';
import { BlogPost } from '@/data/blog';

export function ProductSchema({ product }: { product: Product }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: `https://pinplug.in${product.image}`,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'INR',
      lowPrice: product.id === 'ac-1' ? 32000 : 2500, // Matching dummy data ranges
      highPrice: product.price.retail,
      offerCount: product.moq,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrgSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'PinPlug Pvt Ltd',
    url: 'https://pinplug.in',
    logo: 'https://pinplug.in/logo.png',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-98765-43210',
      contactType: 'Sales',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Industrial Area, Jagatpura',
      addressLocality: 'Jaipur',
      addressRegion: 'RJ',
      postalCode: '302017',
      addressCountry: 'IN',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
