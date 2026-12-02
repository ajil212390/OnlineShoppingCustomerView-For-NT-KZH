import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  X,
  ZoomIn,
} from 'lucide-react';
import { getProductImage } from '../components/ProductVisual';
import QtyControl from '../components/QtyControl';
import { WHOLESALE_PRODUCTS, formatInr } from '../data/customerData';

const GALLERY_VIEWS = [
  { label: 'Front', style: { objectPosition: 'center', transform: 'scale(1)' } },
  { label: 'Left Detail', style: { objectPosition: 'left center', transform: 'scale(1.28)' } },
  { label: 'Right Detail', style: { objectPosition: 'right center', transform: 'scale(1.28)' } },
  { label: 'Close-Up', style: { objectPosition: 'center', transform: 'scale(1.42)' } },
];

export default function ProductDetailPage({ cart, onSetQty }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const product = WHOLESALE_PRODUCTS.find((p) => p.id === id);

  useEffect(() => {
    setActiveImgIdx(0);
    setLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveImgIdx((prev) => (prev + 1) % GALLERY_VIEWS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImgIdx(
          (prev) => (prev - 1 + GALLERY_VIEWS.length) % GALLERY_VIEWS.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (!product) {
    return (
      <div className="container">
        <div className="panel" style={{ textAlign: 'center', padding: 56 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>
            Product not found
          </h2>
          <Link to="/" className="btn-primary-yellow">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const qty = cart[product.name] || 0;
  const imgSrc = getProductImage(product.category, product.name);
  const activeView = GALLERY_VIEWS[activeImgIdx] || GALLERY_VIEWS[0];

  return (
    <div className="container">
      {/* Breadcrumb + Continue Shopping */}
      <div
        className="detail-breadcrumb-row"
        style={{ justifyContent: 'space-between' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="detail-back-btn"
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>

          <div className="detail-breadcrumb-text">
            <Link to="/">All Categories</Link> <span>/</span>{' '}
            <span>{product.category}</span> <span>/</span>{' '}
            <strong>{product.name}</strong>
          </div>
        </div>

        <Link to="/" className="btn-continue-pill">
          Continue Shopping
        </Link>
      </div>

      <div className="detail-grid-modern">
        {/* Left: Full-Bleed Product Showcase + Multiple Image Thumbnails */}
        <div>
          <div
            className="detail-showcase-card"
            onClick={() => setLightboxOpen(true)}
            style={{ cursor: 'zoom-in' }}
          >
            <span className="detail-stock-pill">
              <CheckCircle2 size={13} />
              <span>In Stock</span>
            </span>
            <span className="detail-zoom-hint">
              <ZoomIn size={14} />
            </span>
            <img
              src={imgSrc}
              alt={`${product.name} - ${activeView.label}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.3s ease, object-position 0.3s ease',
                ...activeView.style,
              }}
            />
          </div>

          <div className="detail-thumb-strip">
            {GALLERY_VIEWS.map((view, idx) => (
              <button
                key={view.label}
                type="button"
                className={`detail-thumb-box ${
                  idx === activeImgIdx ? 'active' : ''
                }`}
                onClick={() => setActiveImgIdx(idx)}
                aria-label={`View ${view.label}`}
              >
                <img
                  src={imgSrc}
                  alt={view.label}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    ...view.style,
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Clean Editorial Product Info */}
        <div className="detail-info-col">
          <div className="detail-cat-eyebrow">{product.category}</div>

          <h1 className="detail-title-modern">{product.name}</h1>

          <div className="detail-price-modern">
            <span className="price-big">{formatInr(product.price)}</span>
            <span className="price-unit">/ {product.unit}</span>
          </div>

          <div className="detail-divider" />

          <div className="detail-actions-modern">
            <QtyControl
              qty={qty}
              onChange={(next) => onSetQty(product.name, next)}
            />

            <Link to="/cart" className="detail-cart-cta">
              <ShoppingCart size={16} />
              <span>Go to Cart</span>
            </Link>
          </div>

          <div className="detail-meta-list">
            <div>
              <span className="meta-k">SKU:</span>{' '}
              <span className="meta-v">{product.sku}</span>
            </div>
            <div>
              <span className="meta-k">Pack Unit:</span>{' '}
              <span className="meta-v">{product.unit}</span>
            </div>
            <div>
              <span className="meta-k">Category:</span>{' '}
              <span className="meta-v">{product.category}</span>
            </div>
          </div>

          <p className="detail-desc-modern">{product.description}</p>
        </div>
      </div>

      {/* Flipkart-style Fullscreen Image Lightbox */}
      {lightboxOpen && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-top">
              <div>
                <div className="lightbox-title">{product.name}</div>
                <div className="lightbox-sub">{activeView.label}</div>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav left"
                onClick={() =>
                  setActiveImgIdx(
                    (prev) =>
                      (prev - 1 + GALLERY_VIEWS.length) % GALLERY_VIEWS.length,
                  )
                }
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="lightbox-img-frame">
                <img
                  src={imgSrc}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    display: 'block',
                    transition: 'transform 0.3s ease, object-position 0.3s ease',
                    ...activeView.style,
                  }}
                />
              </div>

              <button
                type="button"
                className="lightbox-nav right"
                onClick={() =>
                  setActiveImgIdx((prev) => (prev + 1) % GALLERY_VIEWS.length)
                }
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="lightbox-thumbs">
              {GALLERY_VIEWS.map((view, idx) => (
                <button
                  key={view.label}
                  type="button"
                  className={`detail-thumb-box ${
                    idx === activeImgIdx ? 'active' : ''
                  }`}
                  style={{ width: 68, height: 58 }}
                  onClick={() => setActiveImgIdx(idx)}
                >
                  <img
                    src={imgSrc}
                    alt={view.label}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      ...view.style,
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
