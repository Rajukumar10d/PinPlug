'use client';

import React from 'react';
import styles from './quotes.module.css';
import { 
  FileText, 
  Download, 
  Eye, 
  Clock, 
  CheckCircle2, 
  XCircle,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'framer-motion';

const quotes = [
  { 
    id: 'QT-2026-001', 
    date: 'March 10, 2026', 
    project: 'Hotel Expansion Phase 1', 
    amount: '₹4,50,000', 
    status: 'Approved',
    items: 12
  },
  { 
    id: 'QT-2026-004', 
    date: 'March 12, 2026', 
    project: 'Office Cooling Upgrade', 
    amount: '₹1,25,000', 
    status: 'Pending',
    items: 5
  },
  { 
    id: 'QT-2026-003', 
    date: 'March 05, 2026', 
    project: 'Retail Stock Refill', 
    amount: '₹85,000', 
    status: 'Expired',
    items: 25
  },
];

export default function QuotesPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <h2>My Bulk Quotes</h2>
          <p>Track and manage your active price negotiations.</p>
        </div>
        <div className={styles.actions}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input type="text" placeholder="Search quotes..." />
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
              <th>Quote ID</th>
              <th>Project Name</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((quote, index) => (
              <motion.tr 
                key={quote.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td className={styles.idCell}>{quote.id}</td>
                <td className={styles.projectCell}>{quote.project}</td>
                <td>{quote.date}</td>
                <td>{quote.items}</td>
                <td className={styles.amountCell}>{quote.amount}</td>
                <td>
                  <span className={`${styles.statusLabel} ${styles[quote.status.toLowerCase()]}`}>
                    {quote.status === 'Approved' && <CheckCircle2 size={14} />}
                    {quote.status === 'Pending' && <Clock size={14} />}
                    {quote.status === 'Expired' && <XCircle size={14} />}
                    {quote.status}
                  </span>
                </td>
                <td className={styles.actionCell}>
                  <button className={styles.iconBtn} title="View Details"><Eye size={18} /></button>
                  <button className={styles.iconBtn} title="Download PDF"><Download size={18} /></button>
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
