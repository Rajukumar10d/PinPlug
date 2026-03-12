'use client';

import React, { useState } from 'react';
import styles from './settings.module.css';
import { 
  User, 
  Building2, 
  Lock, 
  Bell, 
  Shield, 
  CreditCard,
  Save,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleArea}>
          <h2>Account Settings</h2>
          <p>Manage your business profile and security preferences.</p>
        </div>
        <button 
          className={`${styles.saveBtn} ${saved ? styles.saved : ''}`}
          onClick={handleSave}
        >
          {saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
          {saved ? 'Changes Saved' : 'Save Changes'}
        </button>
      </header>

      <div className={styles.contentGrid}>
        <aside className={`${styles.tabs} glass`}>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'profile' ? styles.active : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={18} /> Profile Details
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'company' ? styles.active : ''}`}
            onClick={() => setActiveTab('company')}
          >
            <Building2 size={18} /> Company Information
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'security' ? styles.active : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Lock size={18} /> Password & Security
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'billing' ? styles.active : ''}`}
            onClick={() => setActiveTab('billing')}
          >
            <CreditCard size={18} /> Billing & Credit
          </button>
          <button 
            className={`${styles.tabBtn} ${activeTab === 'notifications' ? styles.active : ''}`}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} /> Notification Settings
          </button>
        </aside>

        <main className={`${styles.mainContent} glass`}>
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className={styles.sectionTitle}>General Profile</h3>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label>Full Name</label>
                  <input type="text" defaultValue="Rahul Sharma" />
                </div>
                <div className={styles.field}>
                  <label>Job Title</label>
                  <input type="text" defaultValue="Senior Procurement Manager" />
                </div>
                <div className={styles.field}>
                  <label>Work Email</label>
                  <input type="email" defaultValue="rahul@apexretailers.com" />
                </div>
                <div className={styles.field}>
                  <label>Direct Phone</label>
                  <input type="tel" defaultValue="+91 98765 43210" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'company' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className={styles.sectionTitle}>Company Verification</h3>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label>Legal Company Name</label>
                  <input type="text" defaultValue="Apex Retailers Pvt Ltd" />
                </div>
                <div className={styles.field}>
                  <label>GST Number</label>
                  <input type="text" defaultValue="08AAAAA0000A1Z5" />
                </div>
                <div className={styles.fieldFull}>
                  <label>Registered Address</label>
                  <textarea defaultValue="B-45, Trade Towers, Mansarovar, Jaipur - 302020"></textarea>
                </div>
                <div className={styles.field}>
                  <label>Tax Identification</label>
                  <input type="text" placeholder="PAN/TAX ID" />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className={styles.sectionTitle}>Security Preferences</h3>
              <div className={styles.securityItem}>
                <div className={styles.secInfo}>
                  <strong>Two-Factor Authentication</strong>
                  <p>Enhance your trade account security with 2FA.</p>
                </div>
                <button className={styles.actionBtnSec}>Enable</button>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label>Current Password</label>
                  <input type="password" placeholder="••••••••" />
                </div>
                <div className={styles.field}>
                  <label>New Password</label>
                  <input type="password" placeholder="••••••••" />
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
