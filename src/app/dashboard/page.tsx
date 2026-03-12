'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Package, 
  MessageSquare, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  ArrowUpRight
} from 'lucide-react';
import styles from './dashboard.module.css';
import Link from 'next/link';

const stats = [
  { label: 'Total Inquiries', value: '12', icon: <MessageSquare />, color: '#0077be', trend: '+2 this week' },
  { label: 'Active Quotes', value: '5', icon: <TrendingUp />, color: '#d4af37', trend: '3 pending review' },
  { label: 'Saved Items', value: '28', icon: <Package />, color: '#10b981', trend: 'View all saved' },
];

const recentActivity = [
  { id: 1, type: 'quote', title: 'Quote Req: 50x SonicWave Elite', status: 'Pending', date: '2h ago', icon: <Clock /> },
  { id: 2, type: 'quote', title: 'Quote Req: 10x Arctic Flow AC', status: 'Sent', date: '1d ago', icon: <CheckCircle2 /> },
  { id: 3, type: 'inquiry', title: 'General Bulk Inquiry', status: 'Completed', date: '3d ago', icon: <CheckCircle2 /> },
];

export default function DashboardOverview() {
  return (
    <div className={styles.overview}>
      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`${styles.statCard} glass`}
          >
            <div className={styles.statHeader}>
              <div className={styles.statIcon} style={{ background: stat.color }}>
                {stat.icon}
              </div>
              <span className={styles.trend}>{stat.trend}</span>
            </div>
            <div className={styles.statInfo}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className={styles.dashboardGrid}>
        {/* Recent Activity */}
        <section className={`${styles.recentActivity} glass`}>
          <div className={styles.sectionHeader}>
            <h3>Recent Activity</h3>
            <Link href="/dashboard/quotes" className={styles.viewAll}>View All <ChevronRight size={16} /></Link>
          </div>
          <div className={styles.activityList}>
            {recentActivity.map((item) => (
              <div key={item.id} className={styles.activityItem}>
                <div className={styles.activityIcon}>{item.icon}</div>
                <div className={styles.activityInfo}>
                  <strong>{item.title}</strong>
                  <span>{item.date} • {item.type}</span>
                </div>
                <span className={`${styles.statusLabel} ${styles[item.status.toLowerCase()]}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions / Featured Products */}
        <section className={`${styles.quickLinks} glass`}>
          <div className={styles.sectionHeader}>
            <h3>Quick Actions</h3>
          </div>
          <div className={styles.linksGrid}>
            <Link href="/products" className={styles.actionLink}>
              <div className={styles.linkIcon}><Package size={20} /></div>
              <span>Browse Catalog</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link href="/inquiry" className={styles.actionLink}>
              <div className={styles.linkIcon}><MessageSquare size={20} /></div>
              <span>New Bulk Inquiry</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className={styles.promoCard}>
            <h4>Priority Support</h4>
            <p>Direct access to your dedicated account manager is active.</p>
            <button className={styles.contactBtn}>Contact Manager</button>
          </div>
        </section>
      </div>
    </div>
  );
}
