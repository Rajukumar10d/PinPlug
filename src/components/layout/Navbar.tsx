'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, User, Search, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';

const navLinks = [
  { name: 'Products', href: '/products', dropdown: true },
  { name: 'Bulk Inquiry', href: '/inquiry' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''} glass`}>
      <div className="container">
        <div className={styles.navbarInner}>
          <Link href="/" className={styles.logo}>
            <span className="text-gradient">PinPlug</span>
            <span className={styles.logoDot}>.</span>
          </Link>

          <div className={styles.desktopNav}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
              >
                {link.name}
                {link.dropdown && <ChevronDown size={14} className={styles.chevron} />}
              </Link>
            ))}
          </div>

          <div className={styles.actions}>
            <button className={styles.iconBtn} aria-label="Search">
              <Search size={20} />
            </button>
            <Link href="/cart" className={styles.iconBtn} aria-label="Cart">
              <ShoppingCart size={20} />
            </Link>
            <Link href="/login" className={styles.authBtn}>
              <User size={18} />
              <span>Login</span>
            </Link>
            <button
              className={styles.mobileMenuBtn}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={styles.mobileMenu}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link href="/login" className={styles.mobileAuthBtn} onClick={() => setIsOpen(false)}>
              Trade Login
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
