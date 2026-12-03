'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Product, ProductCategory } from '@/lib/products';
import { products } from '@/lib/products';
import { categoryLabels, company, siteUrl } from '@/lib/site';

const categoryOrder: ProductCategory[] = ['all', 'shoulder', 'backpack', 'anello', 'utility'];

const categoryNotes: Record<ProductCategory, string> = {
  all: 'ดูทุกทรงที่คัดไว้ในแคตตาล็อก',
  shoulder: 'หยิบง่าย ใช้ได้ตั้งแต่วันทำงานถึงวันพัก',
  backpack: 'กระจายน้ำหนักดี สำหรับวันเดินทางและของหลายชิ้น',
  anello: 'ทรงคล่องตัวสำหรับวันเรียน วันเที่ยว และทุกทางที่ไป',
  utility: 'ใบเล็กและอุปกรณ์จัดของที่ช่วยให้กระเป๋าเป็นระเบียบ',
};

const featuredIndexes = [1, 6, 20];
const routineIndexes = [2, 21, 41];

function localImage(product: Product) {
  return `/images/products/${product.id}.webp`;
}

function displayProductName(product: Product) {
  const aliases = product.brand === 'MATIN KIM' ? [product.brand, 'MATIN'] : [product.brand];
  return aliases.reduce((name, alias) => {
    const escapedAlias = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return name.replace(new RegExp(`\\b${escapedAlias}\\b`, 'gi'), '').replace(/\s{2,}/g, ' ').trim();
  }, product.name);
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('th-TH').format(price);
}

const demoPriceBands: Record<ProductCategory, number[]> = {
  all: [290, 390, 490, 590, 690, 790, 890],
  shoulder: [390, 490, 590, 690, 790, 890],
  backpack: [490, 590, 690, 790, 890, 990],
  anello: [290, 390, 490, 590, 690],
  utility: [100, 190, 290, 390, 490],
};

function demoPrice(product: Product) {
  const seed = [...product.id].reduce((total, character) => total + character.charCodeAt(0), 0);
  const prices = demoPriceBands[product.category];
  return prices[seed % prices.length];
}

function Icon({ name, size = 20 }: { name: 'arrow' | 'close' | 'menu' | 'search' | 'mail' | 'phone'; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  if (name === 'arrow') return <svg {...common} aria-hidden="true"><path d="M5 12h13"/><path d="m13 6 6 6-6 6"/></svg>;
  if (name === 'close') return <svg {...common} aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>;
  if (name === 'menu') return <svg {...common} aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
  if (name === 'search') return <svg {...common} aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.2"/><path d="m16 16 4 4"/></svg>;
  if (name === 'mail') return <svg {...common} aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m4 7 8 6 8-6"/></svg>;
  return <svg {...common} aria-hidden="true"><path d="M6.8 3.8h3l1.4 3.6-1.8 1.7a15.2 15.2 0 0 0 5.5 5.5l1.7-1.8 3.6 1.4v3c0 .8-.7 1.5-1.5 1.5C11.4 18.7 5.3 12.6 5.3 5.3c0-.8.7-1.5 1.5-1.5Z"/></svg>;
}

function ProductCard({ product, index, onOpen }: { product: Product; index: number; onOpen: (product: Product) => void }) {
  return (
    <article className="product-card">
      <button className="product-image-button" type="button" onClick={() => onOpen(product)} aria-label={`ดูรายละเอียด ${displayProductName(product)}`}>
        <span className="product-number">{String(index + 1).padStart(2, '0')}</span>
        <img src={localImage(product)} alt={displayProductName(product)} width="900" height="1100" loading={index < 8 ? 'eager' : 'lazy'} />
        <span className="product-open">ดูรายละเอียด <Icon name="arrow" size={16} /></span>
      </button>
      <div className="product-card-body">
        <div className="product-card-meta"><span>{categoryLabels[product.category]}</span><span>{product.color || 'เลือกสี'}</span></div>
        <h3>{displayProductName(product)}</h3>
        <div className="product-card-price"><span>ราคา</span><strong>฿{formatPrice(demoPrice(product))}</strong></div>
      </div>
    </article>
  );
}

function ProductDialog({ product, onClose }: { product: Product | null; onClose: () => void }) {
  useEffect(() => {
    if (!product) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('dialog-open');
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('dialog-open');
    };
  }, [onClose, product]);

  if (!product) return null;
  const productName = displayProductName(product);
  const subject = encodeURIComponent(`สอบถามสินค้า ${productName}`);
  return (
    <div className="dialog-layer" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="ปิดรายละเอียดสินค้า"><Icon name="close" /></button>
        <div className="dialog-image"><img src={localImage(product)} alt={productName} width="900" height="1100" /></div>
        <div className="dialog-content">
          <div className="dialog-topline"><span>{categoryLabels[product.category]}</span><span>{product.color || 'เลือกสี'}</span></div>
          <h2 id="product-dialog-title">{productName}</h2>
          <p className="dialog-price">฿{formatPrice(demoPrice(product))} <span>ราคา</span></p>
          <p className="dialog-description">รายละเอียดสินค้าและราคาจัดทำไว้สำหรับดูเป็นตัวอย่างในเว็บไซต์ สามารถสอบถามสีและสต็อกล่าสุดกับร้านได้โดยตรง</p>
          <dl className="detail-list">
            <div><dt>ประเภท</dt><dd>{categoryLabels[product.category]}</dd></div>
            <div><dt>สีที่แสดง</dt><dd>{product.color || 'ไม่ระบุสี'}</dd></div>
          </dl>
          <p className="dialog-source-note">ชื่อสินค้าอ้างอิงจากรายการจริง ส่วนราคาที่แสดงเป็นราคาเดโมช่วง 100 ถึง 1,000 บาท</p>
          <div className="dialog-actions">
            <a className="button button-primary" href={`mailto:${company.email}?subject=${subject}`}><Icon name="mail" size={18} /> สอบถามชิ้นนี้</a>
            <a className="button button-secondary" href={`tel:${company.phone}`}><Icon name="phone" size={18} /> โทรหาร้าน</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const heroProduct = products[0];
  const featured = featuredIndexes.map((index) => products[index]).filter(Boolean);
  const routineProducts = routineIndexes.map((index) => products[index]).filter(Boolean);
  const filteredProducts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch = !normalized || `${displayProductName(product)} ${product.color}`.toLowerCase().includes(normalized);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.thaiName,
    alternateName: company.englishName,
    url: siteUrl,
    email: company.email,
    telephone: company.phone,
    identifier: company.registrationNumber,
    address: { '@type': 'PostalAddress', streetAddress: 'เลขที่ 2 ซอย 8 ถนนเทศาพัฒนา', addressLocality: 'หาดใหญ่', addressRegion: 'สงขลา', addressCountry: 'TH' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'แคตตาล็อกกระเป๋า NURUL AR BAG',
      itemListElement: products.map((product) => ({ '@type': 'Offer', priceCurrency: 'THB', price: demoPrice(product), itemOffered: { '@type': 'Product', name: displayProductName(product), image: `${siteUrl}${localImage(product)}` } })),
    },
  };

  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#top" aria-label="NURUL AR BAG หน้าแรก" onClick={() => setMenuOpen(false)}>
            <span className="wordmark-main">NURUL AR BAG</span>
            <span className="wordmark-sub">กระเป๋าที่เข้ากับทุกวัน</span>
          </a>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="เมนูหลัก">
            <a href="#catalogue" onClick={() => setMenuOpen(false)}>แคตตาล็อก</a>
            <a href="#choose" onClick={() => setMenuOpen(false)}>เลือกใบที่ใช่</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>ติดต่อร้าน</a>
          </nav>
          <a className="header-contact" href={`mailto:${company.email}`}>คุยกับร้าน <Icon name="arrow" size={17} /></a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'} aria-expanded={menuOpen}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <section className="hero-section" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>ถือความเป็นคุณ ไปทุกวัน</h1>
            <p className="hero-lead">รวมกระเป๋าแฟชั่นที่หยิบใช้จริง ตั้งแต่ใบเล็กถึงเป้สำหรับวันเดินทาง</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#catalogue">เปิดดูแคตตาล็อก <Icon name="arrow" size={18} /></a>
              <a className="text-link" href={`tel:${company.phone}`}>สอบถามร้าน <Icon name="arrow" size={17} /></a>
            </div>
            <div className="hero-spec"><span>ตัวอย่างสินค้า</span><strong>{categoryLabels[heroProduct.category]}</strong><span>{displayProductName(heroProduct)}</span></div>
          </div>
          <figure className="hero-figure">
            <img src={localImage(heroProduct)} alt={displayProductName(heroProduct)} width="900" height="1100" fetchPriority="high" />
            <figcaption><span>ใบเด่นจากแคตตาล็อก</span><span>฿{formatPrice(demoPrice(heroProduct))}</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="intro-band" aria-label="คำแนะนำการเลือกกระเป๋า">
        <div className="container intro-band-inner">
          <p className="band-label">เริ่มจากวันที่คุณกำลังจะใช้</p>
          <p className="band-statement">กระเป๋าที่ดีไม่ต้องดังที่สุด แค่เข้ากับจังหวะของคุณก็พอ</p>
        </div>
      </section>

      <section className="featured-section" id="choose">
        <div className="container">
          <div className="section-heading open-rule">
            <div><h2>ใบที่ทำให้วันเดินง่ายขึ้น</h2></div>
            <p>ลองเริ่มจากสามทรงที่ต่างกัน แล้วค่อยเปิดดูรายละเอียดของใบที่สะดุดตา</p>
          </div>
          <div className="featured-layout">
            <button className="feature-lead" type="button" onClick={() => setSelectedProduct(featured[0])}>
              <img src={localImage(featured[0])} alt={displayProductName(featured[0])} width="900" height="1100" loading="lazy" />
              <span className="feature-caption"><strong>{categoryLabels[featured[0].category]}</strong><span>{displayProductName(featured[0])}</span><em>ดูใบนี้ <Icon name="arrow" size={16} /></em></span>
            </button>
            <div className="feature-list">
              {featured.slice(1).map((product) => <button className="feature-row" type="button" key={product.id} onClick={() => setSelectedProduct(product)}><span className="feature-row-image"><img src={localImage(product)} alt={displayProductName(product)} width="900" height="1100" loading="lazy" /></span><span><strong>{categoryLabels[product.category]}</strong><span>{displayProductName(product)}</span><em>฿{formatPrice(demoPrice(product))}</em></span><Icon name="arrow" size={18} /></button>)}
            </div>
          </div>
        </div>
      </section>

      <section className="catalogue-section" id="catalogue">
        <div className="container">
          <div className="section-heading open-rule">
            <div><h2>เลือกใบที่เข้ากับคุณ</h2></div>
            <p>ข้อมูลสินค้าและราคาเป็นรายการอ้างอิงสำหรับเดโม สามารถสอบถามสีและสต็อกล่าสุดกับร้านได้</p>
          </div>
          <div className="catalogue-tools">
            <div className="filter-list" role="tablist" aria-label="กรองประเภทกระเป๋า">
              {categoryOrder.map((category) => <button className={activeCategory === category ? 'filter-button is-active' : 'filter-button'} type="button" role="tab" aria-selected={activeCategory === category} key={category} onClick={() => setActiveCategory(category)}>{categoryLabels[category]}</button>)}
            </div>
            <label className="search-box"><span className="visually-hidden">ค้นหากระเป๋า</span><Icon name="search" size={18} /><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="ค้นหาชื่อกระเป๋า" /></label>
          </div>
          <div className="catalogue-meta"><span>{filteredProducts.length} รายการที่แสดง</span><span>{categoryNotes[activeCategory]}</span></div>
          {filteredProducts.length > 0 ? <div className="product-grid">{filteredProducts.map((product, index) => <ProductCard product={product} index={index} key={product.id} onOpen={setSelectedProduct} />)}</div> : <div className="empty-state">ไม่พบรายการที่ตรงกับคำค้น <button type="button" onClick={() => setSearchTerm('')}>ล้างคำค้น</button></div>}
        </div>
      </section>

      <section className="routine-section">
        <div className="container routine-layout">
          <div className="routine-intro"><h2>สามวัน สามทรง</h2><p>ใบเดียวไม่ได้เหมาะกับทุกทาง เลือกทรงจากของที่ต้องพกและระยะทางที่กำลังจะไป</p></div>
          <div className="routine-list">
            {routineProducts.map((product, index) => <button type="button" className="routine-row" key={product.id} onClick={() => setSelectedProduct(product)}><span className="routine-number">{String(index + 1).padStart(2, '0')}</span><span className="routine-image"><img src={localImage(product)} alt={displayProductName(product)} width="900" height="1100" loading="lazy" /></span><span className="routine-text"><strong>{index === 0 ? 'วันที่อยากคล่องตัว' : index === 1 ? 'วันที่ต้องพกเพิ่ม' : 'วันที่ออกไปไกล'}</strong><span>{displayProductName(product)}</span><em>{categoryLabels[product.category]}</em></span><Icon name="arrow" size={18} /></button>)}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-layout">
          <div><h2>อยากได้ใบไหน ทักมาได้เลย</h2></div>
          <div className="contact-copy"><p>เว็บไซต์นี้เป็นแคตตาล็อกสำหรับดูสินค้าเบื้องต้น ไม่มีตะกร้าหรือการชำระเงินออนไลน์ สอบถามสี ราคา และสต็อกล่าสุดกับร้านโดยตรงได้เลย</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${company.email}`}><Icon name="mail" size={18} /> {company.email}</a><a className="contact-phone" href={`tel:${company.phone}`}><Icon name="phone" size={18} /> {company.phone}</a></div><address>{company.address}</address></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-top"><div><p className="footer-wordmark">NURUL AR BAG</p><p>กระเป๋าแฟชั่น กระเป๋าใช้งาน และใบที่เป็นคุณ</p></div><div className="footer-links"><a href="#catalogue">แคตตาล็อก</a><a href={`mailto:${company.email}`}>อีเมลร้าน</a><a href={`tel:${company.phone}`}>โทร</a></div></div>
        <div className="container footer-bottom"><span>{company.englishName}</span><span>ข้อมูลสินค้าและราคาใช้สำหรับเดโม</span></div>
      </footer>
      <ProductDialog product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </main>
  );
}
