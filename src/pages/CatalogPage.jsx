import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductVisual, { getProductImage } from '../components/ProductVisual';
import QtyControl from '../components/QtyControl';
import {
  CATEGORIES,
  WHOLESALE_PRODUCTS,
  formatInr,
} from '../data/customerData';

const HERO_SLIDES = [
  WHOLESALE_PRODUCTS.find((p) => p.category === 'Plastic Products'),
  WHOLESALE_PRODUCTS.find((p) => p.category === 'Steel & Aluminium Items'),
  WHOLESALE_PRODUCTS.find((p) => p.category === 'Tarpaulins'),
  WHOLESALE_PRODUCTS.find((p) => p.category === 'Electrical & Lighting'),
  WHOLESALE_PRODUCTS.find(
    (p) => p.category === 'General Household & Stationery',
  ),
].filter(Boolean);

export default function CatalogPage({
  query,
  category,
  onSelectCategory,
  cart,
  onSetQty,
  editingOrderId,
  onCancelEdit,
}) {
  const [sortBy, setSortBy] = useState('featured');
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState(null);
  const gridRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (paused || HERO_SLIDES.length <= 1) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return undefined;
    const cards = Array.from(gridEl.querySelectorAll('.ecom-card-reveal'));
    if (cards.length === 0) return undefined;

    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' },
    );

    cards.forEach((card) => {
      if (!card.classList.contains('is-visible')) {
        observer.observe(card);
      }
    });

    return () => observer.disconnect();
  }, [category, sortBy, query]);

  const activeSlide = HERO_SLIDES[slideIndex] || HERO_SLIDES[0];

  const filtered = WHOLESALE_PRODUCTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <div className="container">
      {editingOrderId && (
        <div
          style={{
            marginBottom: 18,
            padding: '12px 16px',
            borderRadius: 12,
            background: '#fef9c3',
            border: '1px solid #fde047',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 13.5,
            fontWeight: 700,
          }}
        >
          <span>
            Editing Order <strong>{editingOrderId}</strong> — adjust quantities
            and review in Cart.
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link
              to="/cart"
              style={{
                background: '#09090b',
                color: '#ffffff',
                borderRadius: 8,
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              Go to Cart
            </Link>
            <button
              type="button"
              onClick={onCancelEdit}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: 8,
                padding: '6px 12px',
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Cancel Edit
            </button>
          </div>
        </div>
      )}

      {/* Commercial Editorial Hero Slideshow */}
      {HERO_SLIDES.length > 0 && (
        <section
          className="showcase-slider"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 40) {
              setSlideIndex((prev) =>
                diff > 0
                  ? (prev + 1) % HERO_SLIDES.length
                  : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
              );
            }
            setTouchStartX(null);
          }}
        >
          <div
            className="showcase-track"
            style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`showcase-slide ${
                  idx === slideIndex ? 'is-active' : ''
                }`}
              >
                <div className="showcase-copy">
                  <span className="showcase-tag">{slide.category}</span>
                  <h1 className="showcase-title">{slide.name}</h1>
                  <p className="showcase-desc">{slide.description}</p>
                  <div className="showcase-actions">
                    <button
                      type="button"
                      className="btn-primary-yellow"
                      onClick={() => navigate(`/product/${slide.id}`)}
                    >
                      <span>Shop Now · {formatInr(slide.price)}</span>
                      <ArrowRight size={15} />
                    </button>
                    <a
                      href="#catalog-products"
                      className="showcase-cta-ghost"
                      onClick={() => onSelectCategory(slide.category)}
                    >
                      Browse {slide.category}
                    </a>
                  </div>
                </div>

                <div
                  className="showcase-media"
                  onClick={() => navigate(`/product/${slide.id}`)}
                >
                  <img
                    src={getProductImage(slide.category, slide.name)}
                    alt={slide.name}
                    className="showcase-img"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="slider-arrow left"
            onClick={() =>
              setSlideIndex(
                (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
              )
            }
            aria-label="Previous slide"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            className="slider-arrow right"
            onClick={() =>
              setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
            }
            aria-label="Next slide"
          >
            <ChevronRight size={17} />
          </button>

          <div className="slider-dots">
            {HERO_SLIDES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`slider-dot ${idx === slideIndex ? 'active' : ''}`}
                onClick={() => setSlideIndex(idx)}
                aria-label={`Show ${item.name}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Shop by Category Strip */}
      <section className="dept-strip">
        {CATEGORIES.filter((c) => c !== 'All').map((cat) => {
          const count = WHOLESALE_PRODUCTS.filter(
            (p) => p.category === cat,
          ).length;
          const isActive = category === cat;
          return (
            <button
              key={cat}
              type="button"
              className={`dept-card ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(isActive ? 'All' : cat)}
            >
              <div className="dept-thumb">
                <img src={getProductImage(cat)} alt={cat} />
              </div>
              <div className="dept-info">
                <div className="dept-name">{cat}</div>
                <div className="dept-count">{count} products</div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Section Heading (Gromuse-inspired) */}
      <div id="catalog-products" className="catalog-heading-row">
        <h2 className="catalog-heading">
          ToDo Pro <span>/</span>{' '}
          <span className="catalog-heading-sub">
            {category === 'All' ? 'All Categories' : category}
          </span>
        </h2>
      </div>

      {/* Category Filter & Sort Toolbar */}
      <div className="toolbar-row">
        <div className="cat-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill ${category === cat ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12.5, color: '#64748b', fontWeight: 600 }}>
            {sorted.length} products
          </span>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {sorted.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: 56 }}>
          <div style={{ fontSize: 17, fontWeight: 800 }}>
            No matching products found
          </div>
          <div style={{ fontSize: 13.5, color: '#64748b', marginTop: 4 }}>
            Try clearing your search or selecting another category.
          </div>
        </div>
      ) : (
        <div className="product-grid" ref={gridRef}>
          {sorted.map((p) => {
            const qty = cart[p.name] || 0;

            return (
              <div key={p.id} className="ecom-card ecom-card-reveal">
                <div
                  className="ecom-card-media"
                  onClick={() => navigate(`/product/${p.id}`)}
                >
                  <ProductVisual
                    category={p.category}
                    name={p.name}
                    fill
                  />
                </div>

                <div className="ecom-card-body">
                  <div className="ecom-cat-line">
                    <span>{p.category}</span>
                    <span>{p.sku}</span>
                  </div>

                  <div
                    className="ecom-title"
                    onClick={() => navigate(`/product/${p.id}`)}
                    title={p.name}
                  >
                    {p.name}
                  </div>

                  <div className="ecom-card-footer">
                    <div className="ecom-price-block">
                      <span className="ecom-price">{formatInr(p.price)}</span>
                      <span className="ecom-unit">/ {p.unit}</span>
                    </div>

                    <QtyControl
                      qty={qty}
                      onChange={(next) => onSetQty(p.name, next)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
