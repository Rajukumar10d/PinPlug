'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { blogPosts, BlogPost } from '@/data/blog';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Search, Calendar, User, ArrowRight, Rss } from 'lucide-react';
import styles from './blog.module.css';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Industry News', 'Product Launches', 'Buying Guides', 'Company Updates'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className={styles.main}>
      <Navbar />
      
      <section className={styles.hero}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.heroContent}
          >
            <span className={styles.badge}><Rss size={16} /> Insights & Knowledge</span>
            <h1 className={styles.title}>PinPlug <span className="text-gradient">Journal</span></h1>
            <p className={styles.subtitle}>
              Expert advice, industry news, and comprehensive buying guides for the Jaipur electronics landscape.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.filtersSection}>
        <div className="container">
          <div className={`${styles.controls} glass`}>
            <div className={styles.categories}>
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`${styles.catBtn} ${activeCategory === cat ? styles.activeCat : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className={styles.search}>
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, index) => (
                <motion.article 
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.1 }}
                  className={`${styles.postCard} glass`}
                >
                  <Link href={`/blog/${post.slug}`} className={styles.postImgWrapper}>
                    {/* Placeholder div for image */}
                    <div className={styles.imgPlaceholder}>
                      <span>{post.category}</span>
                    </div>
                  </Link>
                  
                  <div className={styles.postInfo}>
                    <div className={styles.postMeta}>
                      <span className={styles.postDate}><Calendar size={14} /> {post.date}</span>
                      <span className={styles.postReadTime}>{post.readTime}</span>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`} className={styles.postTitle}>
                      <h3>{post.title}</h3>
                    </Link>
                    
                    <p className={styles.postDesc}>{post.description}</p>
                    
                    <div className={styles.postFooter}>
                      <div className={styles.author}>
                        <div className={styles.authorAvatar}></div>
                        <span>By {post.author.name}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                        Read More <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {filteredPosts.length === 0 && (
            <div className={styles.empty}>
              <h3>No articles found</h3>
              <p>Consider trying different keywords or clearing the category filter.</p>
              <button onClick={() => {setSearchQuery(''); setActiveCategory('All');}} className={styles.resetBtn}>Reset All Filters</button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
