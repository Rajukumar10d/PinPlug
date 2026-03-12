'use client';

import React from 'react';
import { products } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';
import styles from './saved.module.css';
import { Heart, PackageSearch } from 'lucide-react';

export default function SavedProductsPage() {
  // Dummy saved products (first 2)
  const savedProducts = products.slice(0, 2);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <Heart className={styles.icon} />
          <div>
            <h2>Saved Products</h2>
            <p>Your curated selection of B2B electronics for potential orders.</p>
          </div>
        </div>
      </div>

      {savedProducts.length > 0 ? (
        <div className={styles.grid}>
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <PackageSearch size={64} opacity={0.2} />
          <h3>No saved products yet</h3>
          <p>Explore our catalog and heart your favorite items to see them here.</p>
        </div>
      )}
    </div>
  );
}
