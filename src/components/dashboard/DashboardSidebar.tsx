'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Package, 
  MessageSquare, 
  Heart, 
  User, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import styles from './DashboardSidebar.module.css';

const menuItems = [
  { name: 'Overview', icon: <LayoutDashboard size={20} />, href: '/dashboard' },
  { name: 'Order History', icon: <Package size={20} />, href: '/dashboard/orders' },
  { name: 'My Quotes', icon: <MessageSquare size={20} />, href: '/dashboard/quotes' },
  { name: 'Saved Products', icon: <Heart size={20} />, href: '/dashboard/saved' },
  { name: 'My Profile', icon: <User size={20} />, href: '/dashboard/profile' },
  { name: 'Settings', icon: <Settings size={20} />, href: '/dashboard/settings' },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className={`${styles.sidebar} glass`}>
      <div className={styles.top}>
        <Link href="/" className={styles.logo}>
          <span className="text-gradient">PinPlug</span>
          <span className={styles.logoDot}>.</span>
        </Link>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`${styles.navItem} ${pathname === item.href ? styles.active : ''}`}
          >
            <span className={styles.icon}>{item.icon}</span>
            <span className={styles.name}>{item.name}</span>
            {pathname === item.href && (
              <motion.div 
                layoutId="active-pill" 
                className={styles.activePill} 
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <ChevronRight size={14} className={styles.arrow} />
          </Link>
        ))}
      </nav>

      <div className={styles.bottom}>
        <button className={styles.logoutBtn}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
