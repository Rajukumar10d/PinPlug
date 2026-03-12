'use client';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import Categories from '@/components/home/Categories';
import ProductViewer3D from '@/components/3d/ProductViewer3D';
import { motion } from 'framer-motion';
import styles from './page.module.css';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Truck, Headphones, BarChart3, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <Hero />

      {/* Featured 3D Showcase */}
      <section className={`${styles.showcase} section-padding`}>
        <div className="container">
          <div className={styles.showcaseGrid}>
            <div className={styles.showcaseContent}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className={styles.accentLabel}>Innovation in View</span>
                <h2 className={styles.sectionTitle}>Experience Products in <span className="text-gradient">3D</span></h2>
                <p className={styles.sectionText}>
                  Internal components, exploded views, and 360-degree inspection. 
                  We bring Jaipur's widest electronics catalog to your screen with unparalleled detail.
                </p>
                <div className={styles.featureList}>
                  <div className={styles.featureItem}>
                    <ShieldCheck className={styles.featureIcon} />
                    <span>Manufacturer Warranty</span>
                  </div>
                  <div className={styles.featureItem}>
                    <BarChart3 className={styles.featureIcon} />
                    <span>Real-time Bulk Pricing</span>
                  </div>
                </div>
                <Link href="/products" className={styles.exploreBtn}>
                  Explore Full Catalog <ArrowRight size={18} />
                </Link>
              </motion.div>
            </div>
            
            <motion.div 
              className={styles.viewerWrapper}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className={styles.viewerContainer}>
                <ProductViewer3D imageUrl="/images/products/ac-image.jpg" />
                <div className={styles.viewerHint}>
                  <p>Drag to Rotate • Scroll to Zoom</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Categories />

      {/* Trust & Benefits */}
      <section className={`${styles.benefits} section-padding glass`}>
        <div className="container">
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
              <Truck size={40} className={styles.benefitIcon} />
              <h3>Express Bulk Delivery</h3>
              <p>Specialized logistics for large appliance distribution across Rajasthan.</p>
            </div>
            <div className={styles.benefitCard}>
              <Headphones size={40} className={styles.benefitIcon} />
              <h3>Priority Business Support</h3>
              <p>Dedicated account managers for institutional and bulk retail buyers.</p>
            </div>
            <div className={styles.benefitCard}>
              <Zap size={40} className={styles.benefitIcon} />
              <h3>GST Ready Invoices</h3>
              <p>Seamless tax compliance and trade credit facilities for registered partners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Placeholder for now */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerBottom}>
            <p>&copy; 2026 PinPlug Pvt Ltd. All rights reserved.</p>
            <div className={styles.footerLinks}>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms">Terms of Trade</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
