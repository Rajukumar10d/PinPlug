'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.gradientOverlay}></div>
        {/* Placeholder for 3D Canvas or Background Animation */}
        <div className={styles.decorCircle}></div>
      </div>

      <div className="container">
        <div className={styles.content}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className={styles.badge}>
              <span className={styles.badgeDot}></span>
              India's Leading Electronics Wholesaler
            </span>
            <h1 className={styles.title}>
              Powering Businesses in <br />
              <span className="text-gradient">Jaipur & Beyond</span>
            </h1>
            <p className={styles.description}>
              Premium electronics and large appliances at wholesale prices. 
              Supply for hotels, retailers, and institutions with 3D product visualization.
            </p>

            <div className={styles.ctaGroup}>
              <Link href="/products" className={styles.primaryBtn}>
                Explore Bulk Deals
                <ArrowRight size={20} />
              </Link>
              <Link href="/inquiry" className={styles.secondaryBtn}>
                Request Quote
                <ChevronRight size={20} />
              </Link>
            </div>

            <div className={styles.stats}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>500+</span>
                <span className={styles.statLabel}>Bulk Products</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>1k+</span>
                <span className={styles.statLabel}>B2B Clients</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>Direct</span>
                <span className={styles.statLabel}>Brand Tie-ups</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
