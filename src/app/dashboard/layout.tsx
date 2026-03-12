'use client';

import React from 'react';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import styles from './layout.module.css';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.container}>
      <DashboardSidebar />
      <main className={styles.content}>
        <header className={styles.header}>
          <div className={styles.welcome}>
            <h1>Trade Dashboard</h1>
            <p>Welcome back, <span className={styles.userName}>Apex Retailers</span></p>
          </div>
          <div className={styles.userProfile}>
            <div className={styles.userBadge}>
              <span>AR</span>
            </div>
            <div className={styles.userDetails}>
              <strong>Apex Retailers</strong>
              <span>Gst: 08AAAAA...</span>
            </div>
          </div>
        </header>
        <div className={styles.innerContent}>
          {children}
        </div>
      </main>
    </div>
  );
}
