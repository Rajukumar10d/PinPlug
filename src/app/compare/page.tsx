'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { useCompare } from '@/store/CompareContext';
import styles from './compare.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ArrowLeft, 
  Box, 
  ShieldCheck, 
  BarChart2, 
  Plus, 
  Zap,
  ShoppingCart
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  const allSpecs = Array.from(
    new Set(compareList.flatMap((p) => Object.keys(p.specs)))
  );

  return (
    <main className={styles.main}>
      <Navbar />

      <section className={styles.hero}>
        <div className="container">
          <Link href="/products" className={styles.backBtn}>
            <ArrowLeft size={16} /> Continue Browsing
          </Link>
          <div className={styles.headerRow}>
            <h1 className={styles.title}>Product <span className="text-gradient">Comparison</span></h1>
            {compareList.length > 0 && (
              <button onClick={clearCompare} className={styles.clearBtn}>Clear All</button>
            )}
          </div>
        </div>
      </section>

      <section className={styles.compareSection}>
        <div className="container">
          {compareList.length > 0 ? (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th className={styles.specHead}>Comparison Point</th>
                    {compareList.map((product) => (
                      <th key={product.id} className={styles.productHead}>
                        <div className={styles.productInfo}>
                          <button 
                            className={styles.removeBtn} 
                            onClick={() => removeFromCompare(product.id)}
                            title="Remove from comparison"
                          >
                            <X size={16} />
                          </button>
                          <div className={styles.imgPlace}>
                            <Box size={40} opacity={0.3} />
                          </div>
                          <h3>{product.name}</h3>
                          <span className={styles.brand}>{product.brand}</span>
                          <div className={styles.price}>{product.price.bulkRange}</div>
                          <Link href={`/inquiry?product=${product.id}`} className={styles.quoteBtnSmall}>
                            Quote <Plus size={14} />
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className={styles.row}>
                    <td>MOQ</td>
                    {compareList.map((p) => (
                      <td key={p.id} className={styles.center}>{p.moq} Units</td>
                    ))}
                  </tr>
                  <tr className={styles.row}>
                    <td>Category</td>
                    {compareList.map((p) => (
                      <td key={p.id} className={styles.center}>{p.category.replace('-', ' ')}</td>
                    ))}
                  </tr>
                  {allSpecs.map((spec) => (
                    <tr key={spec} className={styles.row}>
                      <td>{spec}</td>
                      {compareList.map((p) => (
                        <td key={p.id} className={styles.center}>
                          {p.specs[spec] || '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={styles.empty}
            >
              <BarChart2 size={80} opacity={0.2} />
              <h2>Your comparison list is empty</h2>
              <p>Add up to 4 products to compare their technical specifications and bulk pricing side-by-side.</p>
              <Link href="/products" className={styles.exploreBtn}>Explore Catalog</Link>
            </motion.div>
          )}
        </div>
      </section>
    </main>
  );
}
