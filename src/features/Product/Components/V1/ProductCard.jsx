import { Link } from "react-router"


const formatCurrency = (value) =>
  Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
}).format(value)

const ProductCard = ({
  id,
  name,
  imageSrc,
  imageAlt,
  originalPrice,
  discountPrice,
  rating,
  reviewCount,
  inStock,
  badges,
  onAddToCart,
}) => {
  const hasDiscount = discountPrice && discountPrice < originalPrice
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - discountPrice) / originalPrice) * 100)
    : 0
  const finalPrice = hasDiscount ? discountPrice : originalPrice

  return (
    <Link to={'/product/'+ id} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_60px_-45px_rgba(15,23,42,0.35)] transition hover:-translate-y-1.5 hover:shadow-[0_26px_80px_-50px_rgba(15,23,42,0.4)]">
      <div className="relative overflow-hidden">
        <img
          alt={imageAlt || name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
          src={imageSrc}
        />
        <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
         
          {hasDiscount ? (
            <span className="inline-flex items-center rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              -{discountPercent}%
            </span>
          ) : null}
        </div>
        {!inStock ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 text-sm font-semibold uppercase tracking-[0.4em] text-white">
            Out of stock
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <header className="space-y-2">
          <h3 className="text-lg font-semibold text-slate-900 line-clamp-2" title={name}>
            {name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index}>
                  {index < Math.round(rating) ? '★' : '☆'}
                </span>
              ))}
            </div>
            <span className="font-medium text-white/70">
              {rating}
            </span>
            <span aria-hidden="true">·</span>
            <span>{reviewCount} reviews</span>
          </div>
        </header>

        <div className="flex flex-wrap items-baseline gap-3">
          <span className="text-2xl font-semibold text-slate-900">
            {formatCurrency(finalPrice)}
          </span>
          {hasDiscount ? (
            <span className="text-sm font-medium text-white/60 line-through">
              {formatCurrency(originalPrice)}
            </span>
          ) : null}
        </div>

        <footer className="mt-auto flex items-center justify-between">
          <span className={`text-xs font-semibold uppercase tracking-[0.3em] ${inStock ? 'text-emerald-300' : 'text-rose-200'}`}>
            {inStock ? 'In stock' : 'Back soon'}
          </span>
          <button
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-700"
            onClick={() => onAddToCart?.(id)}
            disabled={!inStock}
            type="button"
          >
            {inStock ? 'Add to cart' : 'Notify me'}
          </button>
        </footer>
      </div>
    </Link>
  )
}

export default ProductCard