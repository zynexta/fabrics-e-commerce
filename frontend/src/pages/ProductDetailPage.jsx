import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Heart, ZoomIn, MessageCircle, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useStore } from '../context/StoreContext';
import { apiRequest } from '../services/api';
import ProductCard from '../components/product/ProductCard';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setProduct(null);
    setRelated([]);
    setLoading(true);
    apiRequest(`/products/${slug}`)
      .then((d) => {
        if (!active) return;
        if (d?.product) {
          const p = d.product;
          const mappedImages = (p.images || [])
            .map((img) => (typeof img === 'string' ? img : img?.url))
            .filter(Boolean);
          const categorySlug = p.mainCategory?.slug || p.category;
          setProduct({
            ...p,
            id: p._id || p.id,
            category: categorySlug,
            categoryName: p.mainCategory?.name || '',
            minOrderQty: p.minOrderQuantity ?? p.minOrderQty ?? 1,
            qtyStep: p.quantityIncrement ?? p.qtyStep ?? 1,
            isDecimalAllowed: ['meter', 'gram', 'kilogram'].includes(p.sellingUnit),
            stockQty: p.availableQuantity ?? p.stockQuantity ?? p.stockQty ?? 0,
            colors: p.colors?.length ? p.colors : p.color ? [{ name: p.color, hex: p.colorHex || '#F4EFE6' }] : [],
            images: mappedImages.length ? mappedImages : ['/images/cat-fabrics.jpg'],
          });
          if (categorySlug) {
            apiRequest(`/products?category=${encodeURIComponent(categorySlug)}&limit=5`)
              .then((rel) => {
                if (active && rel?.products) {
                  setRelated(
                    rel.products.filter((item) => (item._id || item.id) !== (p._id || p.id)).slice(0, 4)
                  );
                }
              })
              .catch(() => {});
          }
        }
      })
      .catch(() => {
        if (active) setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const navigate = useNavigate();
  const { user, addToBag, toggleWishlist, isInWishlist, formatPrice, getUnitLabel, findLiveCategory } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [addedFeedback, setAddedFeedback] = useState(false);
  const galleryTouchStartX = useRef(null);

  useEffect(() => {
    if (product) {
      setActiveImageIdx(0);
      setSelectedColor(product.colors?.[0] || null);
      setQuantity(product.minOrderQty || 1);
      setIsZoomed(false);
    }
  }, [product]);

  usePageMeta(product?.name || 'Product Not Found', product?.description || '');

  if (loading) {
    return (
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
          <div className="lg:col-span-7 aspect-[3/4] bg-[#E4D7C5]/40" />
          <div className="lg:col-span-5 space-y-5">
            <div className="h-4 w-28 bg-[#E4D7C5]/50" />
            <div className="h-10 w-3/4 bg-[#E4D7C5]/55" />
            <div className="h-6 w-1/3 bg-[#E4D7C5]/45" />
            <div className="h-24 w-full bg-[#E4D7C5]/35" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="max-w-[1440px] mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#282521] mb-4">Product Not Found</h1>
        <Link
          to="/collections/fabrics"
          className="inline-block px-7 py-3.5 bg-[#282521] text-[#F8F5EF] text-xs uppercase tracking-[0.18em]"
        >
          Return to Collections
        </Link>
      </main>
    );
  }

  const categoryObj = findLiveCategory(product.category);
  const wishlisted = isInWishlist(product.id);
  const step = product.qtyStep || 1;
  const min = product.minOrderQty || 1;
  const totalPrice = product.price * quantity;

  const handleMouseMove = (e) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleQuantityInput = (e) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val) && val >= min) {
      setQuantity(product.isDecimalAllowed ? Number(val.toFixed(2)) : Math.round(val));
    }
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    `Hello ${siteConfig.brandName}, I would like to enquire about:\n${product.name} (${
      selectedColor?.name || 'Standard'
    }) — ${quantity} ${getUnitLabel(product.sellingUnit, quantity)} (${formatPrice(totalPrice)})`
  )}`;

  const handleAddToBag = () => {
    addToBag(product, quantity, selectedColor);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleBuyNow = () => {
    addToBag(product, quantity, selectedColor, null, { openDrawer: false });
    if (!user) {
      navigate('/login?redirect=%2Fcheckout&reason=checkout', {
        state: {
          from: '/checkout',
          message: 'Please log in to continue with your purchase.',
        },
      });
      return;
    }
    navigate('/checkout');
  };

  const handleGalleryTouchStart = (e) => {
    galleryTouchStartX.current = e.touches[0].clientX;
  };

  const handleGalleryTouchEnd = (e) => {
    if (galleryTouchStartX.current === null || !product.images?.length) return;
    const diff = galleryTouchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40 && product.images.length > 1) {
      if (diff > 0) setActiveImageIdx((i) => (i + 1) % product.images.length);
      else setActiveImageIdx((i) => (i - 1 + product.images.length) % product.images.length);
    }
    galleryTouchStartX.current = null;
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-24 sm:py-12 lg:py-16">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-[11px] uppercase tracking-[0.18em] text-[#282521]/55 mb-8 flex flex-wrap items-center gap-2"
      >
        <Link to="/" className="hover:text-[#AD9065]">
          Home
        </Link>
        <span>/</span>
        {categoryObj && (
          <>
            <Link to={`/collections/${categoryObj.slug}`} className="hover:text-[#AD9065]">
              {categoryObj.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-[#282521]">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Image Gallery with Interactive Zoom & Mobile Swipe */}
        <div className="lg:col-span-7 space-y-4">
          <div
            onClick={() => setIsZoomed((z) => !z)}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setIsZoomed(false)}
            onTouchStart={handleGalleryTouchStart}
            onTouchEnd={handleGalleryTouchEnd}
            className={`relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-[#E4D7C5]/35 ${
              isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <img
              src={product.images[activeImageIdx]}
              alt={product.name}
              style={
                isZoomed
                  ? {
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: 'scale(1.85)',
                    }
                  : undefined
              }
              className="w-full h-full object-cover transition-transform duration-200"
            />
            {product.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((i) => (i - 1 + product.images.length) % product.images.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#FCFAF7]/90 backdrop-blur-sm border border-[#292622]/15 flex items-center justify-center text-[#292622] hover:bg-[#651728] hover:border-[#651728] hover:text-[#FCFAF7] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImageIdx((i) => (i + 1) % product.images.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#FCFAF7]/90 backdrop-blur-sm border border-[#292622]/15 flex items-center justify-center text-[#292622] hover:bg-[#651728] hover:border-[#651728] hover:text-[#FCFAF7] transition-colors"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
                <div className="md:hidden absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 bg-[#F8F5EF]/85 rounded-full">
                  {product.images.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all ${
                        activeImageIdx === idx ? 'w-4 bg-[#282521]' : 'w-1.5 bg-[#282521]/35'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
            <span className="hidden md:flex absolute bottom-4 right-4 px-3 py-1.5 bg-[#F8F5EF]/90 backdrop-blur-sm text-[10px] uppercase tracking-[0.16em] text-[#282521] items-center gap-1.5 pointer-events-none">
              <ZoomIn className="w-3.5 h-3.5 stroke-[1.5]" />
              {isZoomed ? 'Click to Reset' : 'Click to Zoom'}
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-[3/4] overflow-hidden border transition-colors ${
                    activeImageIdx === idx ? 'border-[#282521]' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Specifications & Actions */}
        <div className="lg:col-span-5 space-y-7">
          <div className="border-b border-[#282521]/10 pb-6 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#AD9065]">
                {categoryObj?.name}
              </p>
              <span
                className={`text-[11px] uppercase tracking-[0.14em] flex items-center gap-1.5 ${
                  product.inStock ? 'text-[#282521]/75' : 'text-[#282521]/45'
                }`}
              >
                {product.inStock ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#AD9065]" /> In Stock ({product.stockQty}{' '}
                    {getUnitLabel(product.sellingUnit, product.stockQty)} available)
                  </>
                ) : (
                  'Currently Out of Stock'
                )}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] text-[#282521] font-normal">
              {product.name}
            </h1>

            <p className="text-xl sm:text-2xl text-[#282521] font-light">
              {formatPrice(product.price)}{' '}
              <span className="text-xs uppercase tracking-[0.14em] text-[#282521]/60">
                / {product.sellingUnit}
              </span>
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#282521]/80">{product.description}</p>

          {/* Color Swatches */}
          {product.colors?.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#282521]/70 mb-3">
                Color: <span className="text-[#282521] font-medium">{selectedColor?.name}</span>
              </p>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`w-7 h-7 rounded-full border transition-all ${
                      selectedColor?.name === c.name
                        ? 'border-[#282521] ring-1 ring-[#AD9065] ring-offset-2 ring-offset-[#F8F5EF]'
                        : 'border-[#282521]/25'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={`Select ${c.name}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Live Total Price */}
          <div className="p-5 bg-[#E4D7C5]/30 border border-[#282521]/10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#282521]">
                  Select Quantity ({getUnitLabel(product.sellingUnit, quantity)})
                </p>
                {product.isDecimalAllowed && (
                  <p className="text-[11px] text-[#282521]/60 mt-0.5">
                    Minimum order: {min} {getUnitLabel(product.sellingUnit, min)} · Increments of{' '}
                    {step} {product.sellingUnit}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#282521]/60">Total</p>
                <p className="font-serif text-2xl text-[#282521]">{formatPrice(totalPrice)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#282521]/25 bg-[#F8F5EF]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(min, Number((q - step).toFixed(2))))}
                  aria-label="Decrease quantity"
                  className="px-4 py-3 text-[#282521] hover:bg-[#E4D7C5]/40"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <input
                  type="number"
                  step={step}
                  min={min}
                  value={quantity}
                  onChange={handleQuantityInput}
                  aria-label="Quantity"
                  className="w-20 text-center bg-transparent text-sm font-medium text-[#282521] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Number((q + step).toFixed(2)))}
                  aria-label="Increase quantity"
                  className="px-4 py-3 text-[#282521] hover:bg-[#E4D7C5]/40"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs uppercase tracking-[0.14em] text-[#282521]/65">
                {getUnitLabel(product.sellingUnit, quantity)}
              </span>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-3 pt-1">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={handleAddToBag}
                className="flex-1 py-4 min-h-[44px] bg-[#292622] text-[#FCFAF7] text-xs uppercase tracking-[0.2em] hover:bg-[#651728] active:scale-[0.98] disabled:opacity-40 transition-all"
              >
                {!product.inStock ? 'Out of Stock' : addedFeedback ? 'Added to Bag ✓' : 'Add to Bag'}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Save to wishlist"
                className="px-5 border border-[#282521]/25 flex items-center justify-center hover:border-[#AD9065] transition-colors"
              >
                <Heart
                  className={`w-4 h-4 stroke-[1.5] ${
                    wishlisted ? 'fill-[#AD9065] text-[#AD9065]' : 'text-[#282521]'
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleBuyNow}
              className="w-full py-3.5 min-h-[44px] bg-[#651728] text-[#FCFAF7] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#48101D] active:scale-[0.98] disabled:opacity-40 transition-all cursor-pointer"
            >
              Buy Now
            </button>

            {siteConfig.whatsapp.enabled && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  if (!user) {
                    e.preventDefault();
                    addToBag(product, quantity, selectedColor, null, { openDrawer: false });
                    navigate('/login?redirect=%2Fcheckout&reason=checkout', {
                      state: {
                        from: '/checkout',
                        message: 'Please log in to continue with your purchase.',
                      },
                    });
                  }
                }}
                className="w-full py-3.5 border border-[#282521]/25 text-[#282521] text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 hover:border-[#282521] transition-colors"
              >
                <MessageCircle className="w-4 h-4 stroke-[1.5]" />
                WhatsApp Order Enquiry
              </a>
            )}
          </div>

          {/* Material & Care Specifications */}
          <div className="border-t border-[#282521]/10 pt-6 space-y-4 text-xs sm:text-sm">
            <div className="grid grid-cols-3 gap-2">
              <span className="uppercase tracking-[0.14em] text-[11px] text-[#282521]/55">
                Composition
              </span>
              <span className="col-span-2 text-[#282521]">{product.material}</span>
            </div>
            {product.fabricWidth && (
              <div className="grid grid-cols-3 gap-2">
                <span className="uppercase tracking-[0.14em] text-[11px] text-[#282521]/55">
                  Width / Spec
                </span>
                <span className="col-span-2 text-[#282521]">{product.fabricWidth}</span>
              </div>
            )}
            <div className="grid grid-cols-3 gap-2">
              <span className="uppercase tracking-[0.14em] text-[11px] text-[#282521]/55">
                Care
              </span>
              <span className="col-span-2 text-[#282521]/80">{product.careInstructions}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 lg:mt-28 pt-14 border-t border-[#282521]/10">
          <div className="mb-10">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#AD9065] mb-2">
              Complementary Pairings
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#282521] font-normal">
              You May Also Consider
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {related.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      {/* Mobile Sticky Add to Bag Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F8F5EF]/95 backdrop-blur-sm border-t border-[#282521]/12 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#292622]/60 truncate">
            {quantity} {getUnitLabel(product.sellingUnit, quantity)}
          </p>
          <p className="font-serif text-lg text-[#292622] leading-tight">
            {formatPrice(totalPrice)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToBag}
            className="px-3.5 py-3 min-h-[44px] bg-[#292622] text-[#FCFAF7] text-[11px] uppercase tracking-[0.14em] hover:bg-[#651728] active:scale-[0.98] disabled:opacity-40 transition-all"
          >
            {!product.inStock ? 'Out of Stock' : addedFeedback ? 'Added ✓' : 'Add to Bag'}
          </button>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleBuyNow}
            className="px-4 py-3 min-h-[44px] bg-[#651728] text-[#FCFAF7] text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#48101D] active:scale-[0.98] disabled:opacity-40 transition-all"
          >
            Buy Now
          </button>
        </div>
      </div>
    </main>
  );
}
