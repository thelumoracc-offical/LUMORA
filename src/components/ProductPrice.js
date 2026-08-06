import { formatPrice } from '../utils/formatPrice';

const sizeClasses = {
  sm: { current: 'text-lg', original: 'text-xs', label: 'text-[10px]' },
  md: { current: 'text-2xl', original: 'text-sm', label: 'text-[11px]' },
  lg: { current: 'text-3xl', original: 'text-base', label: 'text-xs' },
};

const ProductPrice = ({ product, size = 'md', className = '', dark = true, showLabels = false }) => {
  const sizes = sizeClasses[size] || sizeClasses.md;
  const originalClass = dark ? 'text-lumora-muted' : 'text-lumora-text/40';
  const currentClass = dark ? 'text-lumora-gold' : 'text-lumora-wood';
  const labelClass = dark ? 'text-lumora-muted/80' : 'text-lumora-text/45';

  if (!product?.hasValidPrice) {
    return (
      <p className={`text-sm ${originalClass} ${className}`}>Price loading…</p>
    );
  }

  if (product.onSale && product.originalPrice) {
    return (
      <div className={`space-y-1 ${className}`}>
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {showLabels && (
            <span className={`uppercase tracking-[0.14em] ${sizes.label} ${labelClass}`}>
              Offer Price
            </span>
          )}
          <span className={`font-serif ${sizes.current} ${currentClass}`}>
            {formatPrice(product.price)}
          </span>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          {showLabels && (
            <span className={`uppercase tracking-[0.14em] ${sizes.label} ${labelClass}`}>
              Regular Price
            </span>
          )}
          <span className={`${sizes.original} ${originalClass} line-through`}>
            {formatPrice(product.originalPrice)}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {showLabels && (
        <span className={`block uppercase tracking-[0.14em] ${sizes.label} ${labelClass} mb-1`}>
          Price
        </span>
      )}
      <p className={`font-serif ${sizes.current} ${currentClass}`}>
        {formatPrice(product.price)}
      </p>
    </div>
  );
};

export default ProductPrice;
