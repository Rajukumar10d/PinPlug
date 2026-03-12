'use client';

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/layout/Navbar';
import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/data/products';
import styles from './products.module.css';
import { Search, Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                             product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <main className={styles.main}>
      <Navbar />
      
      <section className={styles.header}>
        <div className="container">
          <div className={styles.headerContent}>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.title}
            >
              Enterprise <span className="text-gradient">Catalog</span>
            </motion.h1>
            <p className={styles.subtitle}>
              Browse our extensive range of high-performance electronics for wholesale and bulk supply.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.controls}>
        <div className="container">
          <div className={`${styles.controlsInner} glass`}>
            <div className={styles.searchBar}>
              <Search size={20} className={styles.searchIcon} />
              <input 
                type="text" 
                placeholder="Search products by name or brand..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className={styles.filters}>
              <div className={styles.filterGroup}>
                <label>Category:</label>
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="large-appliances">Large Appliances</option>
                  <option value="gadgets">Gadgets & Tech</option>
                  <option value="kitchen">Kitchen Electronics</option>
                </select>
              </div>

              <div className={styles.filterGroup}>
                <label>Sort By:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              <button className={styles.mobileFilterBtn}>
                <SlidersHorizontal size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className="container">
          {filteredProducts.length > 0 ? (
            <div className={styles.grid}>
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className={styles.empty}>
              <Box size={80} opacity={0.2} />
              <h3>No products found</h3>
              <p>Try adjusting your search or filters to find what you're looking for.</p>
              <button onClick={() => {setSearchQuery(''); setSelectedCategory('all');}} className={styles.resetBtn}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

// Helper to avoid build error with Box not imported but mentioned in JSX from prev context mentally
import { Box } from 'lucide-react';
