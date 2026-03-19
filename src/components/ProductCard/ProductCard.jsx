import useScrollAnimation from "../../hooks/useScrollAnimation";
import { CartIcon } from "../common/Icons";
import "./ProductCard.css";

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const WishIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

const CompareIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="17 1 21 5 17 9"/>
    <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
    <polyline points="7 23 3 19 7 15"/>
    <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
  </svg>
);

export default function ProductCard({ product }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div ref={ref} className={`product-card fade-in ${isVisible ? "visible" : ""}`}>
      {/* Image */}
      <div className="product-card__image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" className="product-card__img-primary" />
        {product.hoverImage && (
          <img src={product.hoverImage} alt="" loading="lazy" className="product-card__img-hover" />
        )}
        {product.badge === "SALE" && (
          <span className="product-card__badge product-card__badge--sale">SALE</span>
        )}
        {product.badge === "SOLD OUT" && (
          <span className="product-card__badge product-card__badge--sold">SOLD OUT</span>
        )}
      </div>

      {/* Info */}
      <div className="product-card__price">
        ${product.price.toFixed(2)}
        {product.oldPrice && (
          <span className="product-card__old-price">${product.oldPrice.toFixed(2)}</span>
        )}
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__brand">{product.brand}</p>

      {/* Action bar */}
      <div className="product-card__actions">
        <button
          className={`product-card__atc ${product.soldOut ? "product-card__atc--sold" : ""}`}
          disabled={product.soldOut}
        >
          <CartIcon size={14} />
          {product.soldOut ? "SOLD OUT" : "ADD TO CART"}
        </button>
        <div className="product-card__icons">
          <button aria-label="Quick view"><EyeIcon /></button>
          <button aria-label="Wishlist"><WishIcon /></button>
          <button aria-label="Compare"><CompareIcon /></button>
        </div>
      </div>
    </div>
  );
}
