'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { motion } from 'framer-motion';
import { 
  Building2, 
  Hotel, 
  School, 
  Store, 
  ShieldCheck, 
  Truck, 
  BarChart3, 
  Headphones,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import styles from './solutions.module.css';
import Link from 'next/link';

const solutionTypes = [
  {
    id: 'hotels',
    title: 'Hotels & Hospitality',
    description: 'Energy-efficient AC solutions and large appliances with scheduled bulk delivery and priority technical support.',
    icon: <Hotel size={40} />,
    features: ['In-room AC maintenance', 'Bulk kitchen appliances', 'Volume-based discounts']
  },
  {
    id: 'offices',
    title: 'Corporate & Offices',
    description: 'Smart office automation, conference room tech, and reliable cooling systems for high-occupancy workspaces.',
    icon: <Building2 size={40} />,
    features: ['GST compliant invoicing', 'Corporate credit facilities', 'Annual Maintenance Contracts']
  },
  {
    id: 'edu',
    title: 'Educational Institutions',
    description: 'Durable electronics for schools and universities with long-term warranty and specialized campus support.',
    icon: <School size={40} />,
    features: ['Lab electronics supply', 'Hostel appliance bulk orders', 'Project-based pricing']
  },
  {
    id: 'retail',
    title: 'Retailers & Resellers',
    description: 'Consistent stock supply for electronics stores in Jaipur and surrounding regions with trade support.',
    icon: <Store size={40} />,
    features: ['Tiered wholesale margins', 'New product early access', 'Express regional logistics']
  }
];

export default function SolutionsPage() {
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
            <h1 className={styles.title}>Tailored <span className="text-gradient">Business Solutions</span></h1>
            <p className={styles.subtitle}>
              At PinPlug, we don't just supply electronics. We partner with industries across Rajasthan to drive growth through technology.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.solutionList}>
        <div className="container">
          <div className={styles.grid}>
            {solutionTypes.map((type, index) => (
              <motion.div 
                key={type.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${styles.card} glass`}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.icon}>{type.icon}</div>
                  <h3>{type.title}</h3>
                </div>
                <p className={styles.cardDesc}>{type.description}</p>
                <ul className={styles.featureList}>
                  {type.features.map(f => (
                    <li key={f}><CheckCircle size={16} /> {f}</li>
                  ))}
                </ul>
                <Link href={`/inquiry?solution=${type.id}`} className={styles.cta}>
                  Discuss My Project <ArrowRight size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.benefits} section-padding glass`}>
        <div className="container">
          <div className={styles.benefitHeader}>
            <h2>Why Choose PinPlug <span className="text-gradient">B2B</span></h2>
            <p>Our infrastructure in Jaipur is built to handle large-scale institutional requirements.</p>
          </div>
          <div className={styles.benefitGrid}>
            <div className={styles.benefitItem}>
              <BarChart3 size={32} />
              <h4>Dynamic Bulk Pricing</h4>
              <p>Real-time quote generation based on current market inventory and order size.</p>
            </div>
            <div className={styles.benefitItem}>
              <ShieldCheck size={32} />
              <h4>Trade Credit Facilities</h4>
              <p>Specialized payment terms for verified business partners after third order.</p>
            </div>
            <div className={styles.benefitItem}>
              <Truck size={32} />
              <h4>Local Warehousing</h4>
              <p>Strategically located in Jagatpura for <cite>Express 24h</cite> deliveries in the Pink City.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <div className={`${styles.ctaBox} glass`}>
            <h2>Ready to scale your business?</h2>
            <p>Join over 500+ successful partners across Rajasthan.</p>
            <div className={styles.ctaGroup}>
              <Link href="/signup" className={styles.primaryBtn}>Register Trade Account</Link>
              <Link href="/contact" className={styles.secondaryBtn}>Contact Sales Expert</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
