'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Image from 'next/image';
import ProductViewer3D from '@/components/3d/ProductViewer3D';
import { products } from '@/data/products';
import styles from './product-detail.module.css';
import { 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  ArrowLeft, 
  ChevronRight, 
  FileText, 
  Clock, 
  Info, 
  Plus, 
  Minus, 
  Send 
} from 'lucide-react';
import Link from 'next/link';
import { ProductSchema } from '@/components/ui/StructuredData';

// Fixed import error for framer-motion (misspelled in above draft)
import { motion as motionBase, AnimatePresence as AnimatePresenceBase } from 'framer-motion';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const product = products.find(p => p.id === params.id);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(product?.moq || 1);
  const [viewMode, setViewMode] = useState<'image' | '3d'>(product?.has3D ? '3d' : 'image');

  if (!product) {
    return (
      <div className={styles.notFound}>
        <Navbar />
        <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column' }}>
          <h2>Product Not Found</h2>
          <Link href="/products" className={styles.backBtn}>Back to Catalog</Link>
        </div>
      </div>
    );
  }

  const handleQtyChange = (val: number) => {
    if (val >= (product.moq || 1)) setQuantity(val);
  };

  return (
    <main className={styles.main}>
      <Navbar />
      <ProductSchema product={product} />
      
      <div className={styles.breadcrumb}>
        <div className="container">
          <Link href="/products" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Catalog
          </Link>
          <div className={styles.breadcrumbPath}>
            <span>Products</span>
            <ChevronRight size={14} />
            <span>{product.category.replace('-', ' ')}</span>
            <ChevronRight size={14} />
            <span className={styles.current}>{product.name}</span>
          </div>
        </div>
      </div>

      <section className={styles.productTop}>
        <div className="container">
          <div className={styles.grid}>
            {/* Left: 3D Viewer / Image */}
            <div className={styles.visuals}>
              <div className={`${styles.viewerWrapper} glass`}>
                <AnimatePresenceBase mode="wait">
                  {viewMode === '3d' && product.has3D ? (
                    <motionBase.div 
                      key="3d"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={styles.fullViewer}
                    >
                      <ProductViewer3D imageUrl={product.image} />
                    </motionBase.div>
                  ) : (
                    <motionBase.div 
                      key="image"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className={styles.imageViewer}
                    >
                      {product.image ? (
                        <Image 
                          src={product.image} 
                          alt={product.name} 
                          fill 
                          style={{ objectFit: 'contain' }}
                          className={styles.mainProductImg}
                        />
                      ) : (
                        <div className={styles.placeholderImg}>
                          <Info size={80} opacity={0.2} />
                          <p>No Image Available</p>
                        </div>
                      )}
                    </motionBase.div>
                  )}
                </AnimatePresenceBase>
                
                {product.has3D && (
                  <div className={styles.viewToggles}>
                    <button 
                      className={`${styles.toggleBtn} ${viewMode === 'image' ? styles.activeToggle : ''}`}
                      onClick={() => setViewMode('image')}
                    >
                      Image
                    </button>
                    <button 
                      className={`${styles.toggleBtn} ${viewMode === '3d' ? styles.activeToggle : ''}`}
                      onClick={() => setViewMode('3d')}
                    >
                      Interactive 3D
                    </button>
                  </div>
                )}
                
                {viewMode === '3d' && (
                  <div className={styles.viewerHint}>
                    INTERACTIVE 3D VIEW • ROTATE & ZOOM
                  </div>
                )}
              </div>
            </div>

            {/* Right: Info & Pricing */}
            <div className={styles.info}>
              <motionBase.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className={styles.brandBadge}>{product.brand}</span>
                <h1 className={styles.title}>{product.name}</h1>
                <p className={styles.subtitle}>{product.subcategory}</p>

                <div className={styles.pricingSection}>
                  <div className={styles.bulkPricing}>
                    <label>Wholesale Pricing</label>
                    <div className={styles.priceRange}>{product.price.bulkRange}</div>
                    <span className={styles.moqInfo}>Minimum Order Quantity: {product.moq} Units</span>
                  </div>
                </div>

                <div className={styles.actionBlock}>
                  <div className={styles.qtyControl}>
                    <button onClick={() => handleQtyChange(quantity - 1)}><Minus size={18} /></button>
                    <input 
                      type="number" 
                      value={quantity} 
                      onChange={(e) => handleQtyChange(parseInt(e.target.value) || product.moq)} 
                    />
                    <button onClick={() => handleQtyChange(quantity + 1)}><Plus size={18} /></button>
                  </div>
                  
                  <Link href={`/inquiry?product=${product.id}&qty=${quantity}`} className={styles.quoteBtn}>
                    Request Bulk Quote
                    <Send size={18} />
                  </Link>
                </div>

                <div className={styles.quickFeatures}>
                  <div className={styles.qfItem}>
                    <ShieldCheck size={20} />
                    <span>Official Manufacturer Warranty</span>
                  </div>
                  <div className={styles.qfItem}>
                    <Truck size={20} />
                    <span>Expedited Business Shipping</span>
                  </div>
                  <div className={styles.qfItem}>
                    <CheckCircle2 size={20} />
                    <span>Quality Assured & Tested</span>
                  </div>
                </div>
              </motionBase.div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.tabsSection}>
        <div className="container">
          <div className={styles.tabsHeader}>
            {['description', 'specifications', 'warranty', 'shipping'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${styles.tabBtn} ${activeTab === tab ? styles.activeTab : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={`${styles.tabContent} glass`}>
            {activeTab === 'description' && (
              <motionBase.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3>Overview</h3>
                <p className={styles.tabText}>{product.description}</p>
                <div className={styles.featureGrid}>
                  <div className={styles.featureBox}>
                    <FileText size={24} />
                    <h4>Business Ready</h4>
                    <p>Optimized for high-volume commercial use and long-cycle operations.</p>
                  </div>
                  <div className={styles.featureBox}>
                    <Clock size={24} />
                    <h4>Durable</h4>
                    <p>Built with enterprise-grade components for maximum MTBF.</p>
                  </div>
                </div>
              </motionBase.div>
            )}
            {activeTab === 'specifications' && (
              <motionBase.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3>Technical Details</h3>
                <table className={styles.specTable}>
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key}>
                        <th>{key}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </motionBase.div>
            )}
            {/* Other tabs follow similar layout */}
            {activeTab === 'warranty' && (
              <motionBase.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3>Warranty Information</h3>
                <p className={styles.tabText}>
                  This product comes with PinPlug's standard B2B Warranty coverage. 
                  Includes on-site service support for commercial installations in Jaipur.
                </p>
                <ul className={styles.tabList}>
                  <li>5 Years Compressor Warranty for large appliances</li>
                  <li>1 Year Comprehensive Brand Warranty</li>
                  <li>Dedicated Support Line for Business Partners</li>
                </ul>
              </motionBase.div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
