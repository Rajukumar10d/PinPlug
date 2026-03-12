'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Building2, Hash, ArrowRight, Chrome } from 'lucide-react';
import styles from './signup.module.css';
import Navbar from '@/components/layout/Navbar';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    companyName: '',
    gstNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Signup logic here
    console.log('Signup attempt:', formData);
  };

  const handleGoogleSignup = () => {
    // Google OAuth signup logic
    console.log('Google signup attempt');
  };

  return (
    <main className={styles.main}>
      <Navbar />
      
      <section className={styles.authSection}>
        <div className="container flex-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`${styles.authCard} glass`}
          >
            <div className={styles.header}>
              <h1 className={styles.title}>Register <span className="text-gradient">Trade Account</span></h1>
              <p className={styles.subtitle}>Unlock wholesale pricing and streamlined procurement for your business.</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label><User size={16} /> Full Name*</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Rahul Sharma" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className={styles.field}>
                  <label><Mail size={16} /> Business Email*</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="rahul@company.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className={styles.field}>
                  <label><Lock size={16} /> Password*</label>
                  <input 
                    type="password" 
                    required 
                    placeholder="Minimum 8 characters" 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>

                <div className={styles.field}>
                  <label><Building2 size={16} /> Company Name (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Apex Retailers" 
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  />
                </div>

                <div className={styles.fieldFull}>
                  <label><Hash size={16} /> GST Number (Required for trade pricing)</label>
                  <input 
                    type="text" 
                    placeholder="08AAAAA0000A1Z5" 
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({...formData, gstNumber: e.target.value})}
                  />
                </div>
              </div>

              <button type="submit" className={styles.signupBtn}>
                Register Account
                <ArrowRight size={18} />
              </button>
            </form>

            <div className={styles.divider}>
              <span>Or Register With</span>
            </div>

            <button onClick={handleGoogleSignup} className={styles.googleBtn}>
              <Chrome size={20} />
              Continue with Google
            </button>

            <div className={styles.footer}>
              <span>Existing partner?</span>
              <Link href="/login">
                Login to Your Dashboard <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
