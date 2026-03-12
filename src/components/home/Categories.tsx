'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Categories.module.css';
import Link from 'next/link';
import { Monitor, Smartphone, AirVent, Headphones, Tv, Zap } from 'lucide-react';

const categories = [
  {
    name: 'Large Appliances',
    description: 'ACs, Refrigerators, Washing Machines & Freezers',
    icon: <AirVent size={32} />,
    color: '#0077be',
    count: '150+ Products',
    href: '/products?category=large-appliances'
  },
  {
    name: 'Gadgets & Tech',
    description: 'Headphones, Earphones, Smart Watches & Audio',
    icon: <Headphones size={32} />,
    color: '#d4af37',
    count: '300+ Products',
    href: '/products?category=gadgets'
  },
  {
    name: 'Kitchen Electronics',
    description: 'Induction Cooktops, Mixers, Grinders & Irons',
    icon: <Zap size={32} />,
    color: '#ff4b2b',
    count: '120+ Products',
    href: '/products?category=kitchen'
  },
  {
    name: 'Smart Solutions',
    description: 'Office Automation & Institutional Electronics',
    icon: <Monitor size={32} />,
    color: '#00c3ff',
    count: '80+ Products',
    href: '/products?category=solutions'
  },
];

export default function Categories() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={styles.title}>Browse <span className="text-gradient">Categories</span></h2>
            <p className={styles.subtitle}>Tailored electronic solutions for every business need.</p>
          </motion.div>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={cat.href} className={`${styles.card} glass`}>
                <div className={styles.iconWrapper} style={{ '--brand-color': cat.color } as any}>
                  {cat.icon}
                </div>
                <div className={styles.cardContent}>
                  <h3>{cat.name}</h3>
                  <p>{cat.description}</p>
                  <span className={styles.count}>{cat.count}</span>
                </div>
                <div className={styles.cardArrow}>
                  <Zap size={16} fill="currentColor" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
