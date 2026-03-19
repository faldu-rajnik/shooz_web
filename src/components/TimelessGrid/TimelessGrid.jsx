import { useNavigate } from "react-router-dom";
import "./TimelessGrid.css";

const ITEMS = [
  {
    subtitle: "Comfort Meets Fashion",
    title: "Discover shoes that look great",
    image: "/five-col-banner-1.png",
  },
  {
    subtitle: "Elevate Your Look",
    title: "Find the perfect pair of shoes",
    image: "/five-col-banner-2.png",
  },
  {
    subtitle: "Step Into Style",
    title: "The latest trends in footwear",
    image: "/five-col-banner-3.png",
  },
  {
    subtitle: "Shop by Brand",
    title: "Find your favorite brands and styles",
    image: "/five-col-banner-4.png",
  },
  {
    subtitle: "Sale and Clearance",
    title: "Shop our latest deals and discounts",
    image: "/five-col-banner-5.png",
  },
];

export default function TimelessGrid() {
  const navigate = useNavigate();

  return (
    <section className="timeless-section">
      {/* Header */}
      <div className="timeless-header">
        <p className="timeless-header__sub">Fashion Sneakers</p>
        <h2 className="timeless-header__title">Timeless styles for everyday wear</h2>
        <p className="timeless-header__desc">
          High-performance footwear for sports and workouts
        </p>
      </div>

      {/* Grid */}
      <div className="timeless-grid">
        {ITEMS.map((item, i) => (
          <div
            key={i}
            className="timeless-grid__card"
            onClick={() => navigate("/shop")}
          >
            <img src={item.image} alt={item.title} />
            <div className="timeless-grid__overlay">
              <p className="timeless-grid__subtitle">{item.subtitle}</p>
              <h3 className="timeless-grid__title">{item.title}</h3>
              <span className="timeless-grid__link">SHOP NOW</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
