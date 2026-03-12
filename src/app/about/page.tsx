'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Users, MapPin, Award, Zap, History, Target } from 'lucide-react';
import styles from './about.module.css';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.heroContent}
          >
            <h1 className={styles.title}>Powering <span className="text-gradient">Jaipur's Business</span> Ecosystem</h1>
            <p className={styles.subtitle}>
              From retail shops in the lanes of Jaipur to luxury hotels in Rajasthan, PinPlug Pvt Ltd is the trusted wholesale partner for electronics and appliances.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyText}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className={styles.sectionHeader}>
                  <History size={24} className={styles.sectionIcon} />
                  <span>Our Heritage</span>
                  <h2>A Legacy of Quality and Trust</h2>
                </div>
                <p>
                  Established over a decade ago in the heart of Jagatpura, Jaipur, PinPlug Pvt Ltd began with a simple mission: to simplify electronics procurement for businesses. 
                </p>
                <p>
                  Today, we stand as one of the largest B2B distributors in North India, bridging the gap between global brands and local institutional buyers. Our 10,000+ sq. ft. warehouse ensures that we always have stock available for immediate delivery.
                </p>
                <div className={styles.quoteCard}>
                  <p>"Reliability is our greatest product. When a hotel needs cooling or a retailer needs stock, they know PinPlug delivers."</p>
                  <strong>- Rajesh Gupta, Founder & CEO</strong>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              className={styles.storyStats}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <div className={`${styles.statCard} glass`}>
                <h3>10+</h3>
                <p>Years of Excellence</p>
              </div>
              <div className={`${styles.statCard} glass`}>
                <h3>5k+</h3>
                <p>Partners Across Rajasthan</p>
              </div>
              <div className={`${styles.statCard} glass`}>
                <h3>50+</h3>
                <p>Leading Brand Tie-ups</p>
              </div>
              <div className={`${styles.statCard} glass`}>
                <h3>24hr</h3>
                <p>Average Delivery Time</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className={`${styles.missionVision} section-padding glass`}>
        <div className="container">
          <div className={styles.mvGrid}>
            <motion.div 
              className={styles.mvItem}
              whileHover={{ y: -10 }}
            >
              <Target size={40} className={styles.mvIcon} />
              <h3>Our Mission</h3>
              <p>To provide high-quality electronic solutions that empower businesses to scale, innovate, and maintain operational efficiency.</p>
            </motion.div>
            <div className={styles.mvDivider}></div>
            <motion.div 
              className={styles.mvItem}
              whileHover={{ y: -10 }}
            >
              <Award size={40} className={styles.mvIcon} />
              <h3>Our Vision</h3>
              <p>To be the premier digital bridge for B2B electronics in India, setting new standards for transparency, speed, and customer-first service.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team / Culture */}
      <section className="section-padding">
        <div className="container">
          <div className={styles.centerHeader}>
            <span>The Team</span>
            <h2>Expert Minds at Your Service</h2>
            <p>Our dedicated account managers and technical specialists are here to guide your procurement strategy.</p>
          </div>

          <div className={styles.teamGrid}>
            <div className={`${styles.teamCard} glass`}>
              <div className={styles.teamImg}>{/* Member Image placeholder */}</div>
              <h4>Aditya Raj</h4>
              <span>Procurement Specialist</span>
            </div>
            <div className={`${styles.teamCard} glass`}>
              <div className={styles.teamImg}>{/* Member Image placeholder */}</div>
              <h4>Neha Gupta</h4>
              <span>Client Success Manager</span>
            </div>
            <div className={`${styles.teamCard} glass`}>
              <div className={styles.teamImg}>{/* Member Image placeholder */}</div>
              <h4>Vikram Singh</h4>
              <span>Logistics Head</span>
            </div>
          </div>
        </div>
      </section>

      {/* Local Presence */}
      <section className={`${styles.localPresence} section-padding`}>
        <div className="container">
          <div className={styles.presenceBox}>
            <div className={styles.presenceInfo}>
              <MapPin size={32} className={styles.presenceIcon} />
              <h2>Rooted in Jagatpura</h2>
              <p>Our strategic location in Jaipur allows us to serve the entire Pink City and nearby hubs with unparalleled speed.</p>
              <div className={styles.addressBox}>
                <strong>Experience Center:</strong>
                <p>Plot No. 45, Industrial Area, Jagatpura, Jaipur - 302017</p>
              </div>
            </div>
            <div className={styles.mapPlaceholder}>
              {/* Google Map Mockup */}
              <div className={styles.mapInner}>
                <span>3D MAP VIEW INTERFACE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <p>&copy; 2026 PinPlug Pvt Ltd. Empowering Jaipur's Growth.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
