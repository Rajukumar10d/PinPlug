'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import { 
  Send, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  Package, 
  Hash, 
  MessageSquare,
  FileUp,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import styles from './inquiry.module.css';

export default function InquiryPage() {
  const searchParams = useSearchParams();
  const initialProductId = searchParams.get('product') || '';
  const initialQty = searchParams.get('qty') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    gstNumber: '',
    productId: initialProductId,
    quantity: initialQty,
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const selectedProduct = products.find(p => p.id === formData.productId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        gstNumber: '',
        productId: '',
        quantity: '',
        message: ''
      });
    }, 2000);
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
            <h1 className={styles.title}>Request a <span className="text-gradient">Bulk Quote</span></h1>
            <p className={styles.subtitle}>
              Get exclusive B2B pricing and tailored supply solutions for your business. 
              Our team will respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.formWrapper}>
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`${styles.successMessage} glass`}
                >
                  <CheckCircle2 size={64} className={styles.successIcon} />
                  <h2>Inquiry Sent Successfully!</h2>
                  <p>Thank you for reaching out to PinPlug. Our procurement specialist will contact you shortly with a personalized quote.</p>
                  <button onClick={() => setStatus('idle')} className={styles.resetBtn}>Send Another Inquiry</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className={`${styles.form} glass`}>
                  <div className={styles.formGrid}>
                    <div className={styles.field}>
                      <label><User size={16} /> Full Name*</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Rahul Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      />
                    </div>
                    <div className={styles.field}>
                      <label><Building2 size={16} /> Company Name*</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Apex Retailers"
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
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
                      <label><Phone size={16} /> Phone Number*</label>
                      <input 
                        type="tel" 
                        required 
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div className={styles.field}>
                      <label><Hash size={16} /> GST Number (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="08AAAAA0000A1Z5"
                        value={formData.gstNumber}
                        onChange={(e) => setFormData({...formData, gstNumber: e.target.value})}
                      />
                    </div>
                    <div className={styles.field}>
                      <label><Package size={16} /> Product of Interest*</label>
                      <select 
                        required
                        value={formData.productId}
                        onChange={(e) => setFormData({...formData, productId: e.target.value})}
                      >
                        <option value="">Select a product...</option>
                        {products.map(p => (
                          <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                        <option value="other">Other / Custom Requirement</option>
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label><Hash size={16} /> Quantity (Approx)*</label>
                      <input 
                        type="number" 
                        required 
                        min="1"
                        placeholder="e.g. 50"
                        value={formData.quantity}
                        onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                      />
                    </div>
                    <div className={styles.fieldFull}>
                      <label><MessageSquare size={16} /> Additional Requirements</label>
                      <textarea 
                        rows={4} 
                        placeholder="Tell us about your specific needs, delivery timeline, or any custom specifications..."
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      ></textarea>
                    </div>
                  </div>

                  <div className={styles.fileUpload}>
                    <FileUp size={20} />
                    <span>Upload Product List (Excel/PDF) - Max 5MB</span>
                    <input type="file" className={styles.fileInput} />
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
                        Submit Inquiry
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            <div className={styles.infoCol}>
              <div className={`${styles.infoCard} glass`}>
                <h3>B2B Benefits</h3>
                <ul className={styles.benefitList}>
                  <li>
                    <CheckCircle2 size={18} />
                    <div>
                      <strong>Volume Discounts</strong>
                      <p>Tiered pricing based on order quantity.</p>
                    </div>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <div>
                      <strong>Trade Credit</strong>
                      <p>Flexible payment terms for verified businesses.</p>
                    </div>
                  </li>
                  <li>
                    <CheckCircle2 size={18} />
                    <div>
                      <strong>Custom Logistics</strong>
                      <p>Warehousing and scheduled delivery options.</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className={styles.contactBrief}>
                <p>Prefer to speak with an expert?</p>
                <div className={styles.contactActions}>
                  <a href="tel:+919876543210" className={styles.waBtn}>
                    Call Us Now
                  </a>
                  <a href="https://wa.me/919876543210" className={styles.waBtn}>
                    WhatsApp Inquiry
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
