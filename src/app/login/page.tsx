'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, LogIn, ChevronRight, Chrome } from 'lucide-react';
import styles from './login.module.css';
import Navbar from '@/components/layout/Navbar';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for standard email/pass login
    console.log('Login attempt:', formData);
  };

  const handleGoogleLogin = () => {
    // NextAuth Google logic here
    console.log('Google login attempt');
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
              <h1 className={styles.title}>Trade <span className="text-gradient">Login</span></h1>
              <p className={styles.subtitle}>Access exclusive B2B pricing and manage your bulk inquiries.</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label><Mail size={16} /> Business Email</label>
                <input 
                  type="email" 
                  required 
                  placeholder="name@company.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label><Lock size={16} /> Password</label>
                  <Link href="/forgot-password" className={styles.forgotLink}>Forgot?</Link>
                </div>
                <div className={styles.passwordWrapper}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required 
                    placeholder="••••••••" 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                  <button 
                    type="button" 
                    className={styles.eyeBtn}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className={styles.loginBtn}>
                Login to Dashboard
                <LogIn size={18} />
              </button>
            </form>

            <div className={styles.divider}>
              <span>Or Continue With</span>
            </div>

            <button onClick={handleGoogleLogin} className={styles.googleBtn}>
              <Chrome size={20} />
              Sign in with Google
            </button>

            <div className={styles.footer}>
              <span>New partner?</span>
              <Link href="/signup">
                Create a Trade Account <ChevronRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
