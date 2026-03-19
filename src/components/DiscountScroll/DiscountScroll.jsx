import SectionHeader from "../common/SectionHeader";
import { PRODUCTS } from "../../data";
import "./DiscountScroll.css";

export default function DiscountScroll() {
  const discountItems = PRODUCTS.slice(0, 9);

  return (
    <section>
      <SectionHeader
        subtitle="Season's End Sale"
        title="Huge discounts on last season's styles"
        description={"Himenaeos nascetur tristique consequat mus ad.\nAccumsan fringilla in laoreet id bibendum et."}
      />
      <div className="discount-list">
        {discountItems.map((p) => (
          <div key={p.id} className="discount-list__item">
            <div className="discount-list__img-wrap">
              <img src={p.image} alt={p.name} />
            </div>
            <div className="discount-list__info">
              <p className="discount-list__name">{p.name}</p>
              <span className="discount-list__price">${p.price.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
