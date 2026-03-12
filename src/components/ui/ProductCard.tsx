'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Eye, BarChart2, Plus, Check } from 'lucide-react';
import styles from './ProductCard.module.css';
import { Product } from '@/data/products';
import ProductViewer3D from '../3d/ProductViewer3D';
import { useCompare } from '@/store/CompareContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [showPreview, setShowPreview] = useState(false);

  const { compareList, addToCompare, removeFromCompare } = useCompare();
  const isCompared = compareList.some((p) => p.id === product.id);

  const toggleCompare = () => {
    if (isCompared) {
      removeFromCompare(product.id);
    } else {
      addToCompare(product);
    }
  };

  return (
    <motion.div 
      className={`${styles.card} glass`}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
    >
      <div 
        className={styles.imageWrapper}
        onMouseEnter={() => product.has3D && setShowPreview(true)}
        onMouseLeave={() => setShowPreview(false)}
      >
        <AnimatePresence mode="wait">
          {showPreview ? (
            <motion.div 
              key="3d"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.preview3D}
            >
              <ProductViewer3D imageUrl={product.image} autoRotate={false} />
            </motion.div>
          ) : (
            <motion.div 
              key="img"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.mainImg}
            >
              {product.image ? (
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  style={{ objectFit: 'contain' }}
                  className={styles.productImage}
                />
              ) : (
                <div className={styles.placeholderImg}>
                  <Box size={60} opacity={0.3} />
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {product.has3D && !showPreview && (
          <div className={styles.badge3D}>
            3D PREVIEW
          </div>
        )}

        <div className={styles.actions}>
          <button className={styles.actionBtn} aria-label="Quick View">
            <Eye size={18} />
          </button>
          <button 
            className={`${styles.actionBtn} ${isCompared ? styles.active : ''}`} 
            aria-label="Compare"
            onClick={toggleCompare}
          >
            {isCompared ? <Check size={18} /> : <BarChart2 size={18} />}
          </button>
        </div>
      </div>

      <div className={styles.info}>
        <span className={styles.category}>{product.subcategory}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.brand}>{product.brand}</p>
        
        <div className={styles.pricing}>
          <div className={styles.bulkBatch}>MOQ: {product.moq} Units</div>
          <div className={styles.priceRange}>{product.price.bulkRange}</div>
        </div>

        <Link href={`/products/${product.id}`} className={styles.viewDetails}>
          View Specifications
          <Plus size={16} />
        </Link>
      </div>
    </motion.div>
  );
}
