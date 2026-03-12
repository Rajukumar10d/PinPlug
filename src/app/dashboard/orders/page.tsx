'use client';

import React from 'react';
import styles from './orders.module.css';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'framer-motion';

const orders = [
  { 
    id: 'ORD-2026-6782', 
    date: 'February 28, 2026', 
    project: 'Smart Office Hub', 
    amount: '₹2,85,000', 
    status: 'Delivered',
    items: 45 
  },
  { 
    id: 'ORD-2026-9012', 
    date: 'March 11, 2026', 
    project: 'Campus Lab Setup', 
    amount: '₹3,50,000', 
    status: 'In Transit',
    items: 110 
  },
  { 
    id: 'ORD-2026-1234', 
    date: 'March 12, 2026', 
    project: 'Retail Stock March', 
    amount: '₹95,000', 
    status: 'Processing',
    items: 30 
  },
];

export default function OrdersPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <h2>Order History</h2>
          <p>Manage your bulk trade orders and track logistics.</p>
        </div>
        <div className={styles.actions}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input type="text" placeholder="Search orders..." />
          </div>
          <button className={styles.filterBtn}>
            <Filter size={18} />
            Filter
          </button>
        </div>
      </header>

      <div className={`${styles.tableWrapper} glass`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Project/Context</th>
              <th>Date</th>
              <th>Qty</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <motion.tr 
                key={order.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td className={styles.idCell}>{order.id}</td>
                <td className={styles.projectCell}>{order.project}</td>
                <td>{order.date}</td>
                <td>{order.items}</td>
                <td className={styles.amountCell}>{order.amount}</td>
                <td>
                  <span className={`${styles.statusLabel} ${styles[order.status.toLowerCase().replace(' ', '')]}`}>
                    {order.status === 'Delivered' && <CheckCircle2 size={14} />}
                    {order.status === 'In Transit' && <Truck size={14} />}
                    {order.status === 'Processing' && <Clock size={14} />}
                    {order.status}
                  </span>
                </td>
                <td className={styles.actionCell}>
                  <button className={styles.viewBtn}>
                    Details <ArrowUpRight size={14} />
                  </button>
                  <button className={styles.iconBtn}><MoreVertical size={18} /></button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
