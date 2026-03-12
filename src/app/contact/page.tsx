'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Clock, 
  Send,
  CheckCircle2,
  FileText
} from 'lucide-react';
import styles from './contact.module.css';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => setStatus('success'), 2000);
  };

  return (
    <main className={styles.main}>
      <Navbar />
      
      <section className={styles.hero}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={styles.heroContent}
          >
            <h1 className={styles.title}>Get in <span className="text-gradient">Touch</span></h1>
            <p className={styles.subtitle}>
              Whether you need a bulk quote, technical support, or have a general inquiry, our team in Jaipur is ready to help.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.content}>
        <div className="container">
          <div className={styles.grid}>
            {/* Contact Information */}
            <div className={styles.infoCol}>
              <div className={styles.infoList}>
                <div className={`${styles.infoCard} glass`}>
                  <div className={styles.infoIcon}><Phone size={24} /></div>
                  <div className={styles.infoContent}>
                    <h3>General Support</h3>
                    <p>+91 98765 43210</p>
                    <p>+91 91234 56789</p>
                  </div>
                </div>
                
                <div className={`${styles.infoCard} glass`}>
                  <div className={styles.infoIcon}><Mail size={24} /></div>
                  <div className={styles.infoContent}>
                    <h3>Business Inquiries</h3>
                    <p>sales@pinplug.in</p>
                    <p>support@pinplug.in</p>
                  </div>
                </div>

                <div className={`${styles.infoCard} glass`}>
                  <div className={styles.infoIcon}><MapPin size={24} /></div>
                  <div className={styles.infoContent}>
                    <h3>Flagship Hub</h3>
                    <p>Industrial Area, Jagatpura</p>
                    <p>Jaipur, Rajasthan - 302017</p>
                  </div>
                </div>

                <div className={`${styles.infoCard} glass`}>
                  <div className={styles.infoIcon}><Clock size={24} /></div>
                  <div className={styles.infoContent}>
                    <h3>Business Hours</h3>
                    <p>Mon - Sat: 10:00 AM - 8:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className={styles.connectBlock}>
                <h4>Direct Connection</h4>
                <div className={styles.socialGrid}>
                  <a href="#" className={styles.waBtn}>WhatsApp Support</a>
                  <a href="#" className={styles.waBtn}>Talk on LinkedIn</a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={styles.formCol}>
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`${styles.successMessage} glass`}
                >
                  <CheckCircle2 size={64} className={styles.successIcon} />
                  <h2>Message Received!</h2>
                  <p>Our team will get back to you within 2 business hours. Thank you for choosing PinPlug.</p>
                  <button onClick={() => setStatus('idle')} className={styles.resetBtn}>Send New Message</button>
                </motion.div>
              ) : (
                <form className={`${styles.form} glass`} onSubmit={handleSubmit}>
                  <div className={styles.formHeader}>
                    <MessageSquare size={24} />
                    <h3>Detailed Inquiry</h3>
                  </div>
                  
                  <div className={styles.formGrid}>
                    <div className={styles.field}>
                      <label>Name</label>
                      <input type="text" placeholder="Rahul Sharma" required />
                    </div>
                    <div className={styles.field}>
                      <label>Work Email</label>
                      <input type="email" placeholder="rahul@company.com" required />
                    </div>
                    <div className={styles.field}>
                      <label>Phone Number</label>
                      <input type="tel" placeholder="+91 99999 00000" required />
                    </div>
                    <div className={styles.field}>
                      <label>Topic</label>
                      <select required>
                        <option value="">Select a topic...</option>
                        <option value="quote">Request Bulk Quote</option>
                        <option value="support">Technical Support</option>
                        <option value="partnership">Partner Proposals</option>
                        <option value="other">General Inquiry</option>
                      </select>
                    </div>
                    <div className={styles.fieldFull}>
                      <label>Tell us more about your needs</label>
                      <textarea rows={5} placeholder="Include details such as product models, quantities, and timelines..."></textarea>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className={styles.submitBtn}
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <span className={styles.loader}></span>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>

                  <p className={styles.privacyNote}>
                    <FileText size={12} />
                    By submitting this form, you agree to our privacy policy and trade terms.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className={styles.mapSection}>
        <div className="container">
          <div className={`${styles.mapContainer} glass`}>
            <div className={styles.mapInner}>
              {/* This would be an iframe or dynamic map */}
              <div className={styles.pin}>
                <MapPin size={40} />
                <div className={styles.pulse}></div>
              </div>
              <span>Industrial Area, Jagatpura, Jaipur</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
