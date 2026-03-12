'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import { blogPosts } from '@/data/blog';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Twitter, 
  Linkedin, 
  Facebook, 
  ChevronRight,
  Bookmark
} from 'lucide-react';
import Link from 'next/link';
import styles from './post.module.css';

export default function BlogPostPage() {
  const params = useParams();
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    return (
      <div className={styles.notFound}>
        <Navbar />
        <div className="container flex-center" style={{ minHeight: '80vh', flexDirection: 'column' }}>
          <h2>Article Not Found</h2>
          <Link href="/blog" className={styles.backBtn}>Back to Journal</Link>
        </div>
      </div>
    );
  }

  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.breadcrumb}>
        <div className="container">
          <Link href="/blog" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Journal
          </Link>
        </div>
      </div>

      <article className={styles.article}>
        <header className={styles.header}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={styles.headerContent}
            >
              <div className={styles.meta}>
                <span className={styles.categoryBadge}>{post.category}</span>
                <span className={styles.readTime}><Clock size={14} /> {post.readTime}</span>
              </div>
              <h1 className={styles.title}>{post.title}</h1>
              <div className={styles.authorBar}>
                <div className={styles.authorInfo}>
                  <div className={styles.avatar}></div>
                  <div>
                    <span className={styles.authorName}>{post.author.name}</span>
                    <span className={styles.authorRole}>{post.author.role}</span>
                  </div>
                </div>
                <div className={styles.date}><Calendar size={14} /> {post.date}</div>
              </div>
            </motion.div>
          </div>
        </header>

        <section className={styles.featuredImg}>
          <div className="container">
            <div className={`${styles.imgWrapper} glass`}>
              <div className={styles.imgPlaceholder}>
                <span>{post.title}</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className="container">
            <div className={styles.contentGrid}>
              <aside className={styles.sidebar}>
                <div className={`${styles.stickySidebar} glass`}>
                  <div className={styles.sidebarAction}>
                    <Share2 size={20} />
                    <span>Share Post</span>
                    <div className={styles.socialIcons}>
                      <button><Twitter size={18} /></button>
                      <button><Linkedin size={18} /></button>
                      <button><Facebook size={18} /></button>
                    </div>
                  </div>
                  <div className={styles.sidebarDivider}></div>
                  <div className={styles.sidebarAction}>
                    <Bookmark size={20} />
                    <span>Save for Later</span>
                  </div>
                </div>
              </aside>

              <div className={styles.body}>
                <div 
                  className={styles.contentBody} 
                  dangerouslySetInnerHTML={{ __html: post.content }} 
                />
                
                <div className={styles.tags}>
                  {post.tags.map(tag => (
                    <span key={tag} className={styles.tag}>#{tag}</span>
                  ))}
                </div>

                <div className={`${styles.newsletter} glass`}>
                  <h3>Never miss a business insight</h3>
                  <p>Subscribe to our B2B journal for curated electronics industry news and wholesale trends in Jaipur.</p>
                  <div className={styles.subForm}>
                    <input type="email" placeholder="business@email.com" />
                    <button>Subscribe</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>

      {/* Suggested Reading */}
      <section className={`${styles.related} section-padding`}>
        <div className="container">
          <div className={styles.relatedHeader}>
            <h2>Suggested Reading</h2>
            <Link href="/blog" className={styles.viewAll}>View All <ChevronRight size={18} /></Link>
          </div>
          <div className={styles.relatedGrid}>
            {blogPosts.filter(p => p.id !== post.id).slice(0, 2).map(p => (
              <Link href={`/blog/${p.slug}`} key={p.id} className={`${styles.relatedCard} glass`}>
                <div className={styles.rcImg}></div>
                <div className={styles.rcInfo}>
                  <h4>{p.title}</h4>
                  <span>{p.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
