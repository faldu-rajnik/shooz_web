import { useNavigate } from "react-router-dom";
import SectionHeader from "../common/SectionHeader";
import { CATEGORIES, BOOT_IMAGES } from "../../data";
import "./BootsSection.css";

export default function BootsSection() {
  const navigate = useNavigate();

  return (
    <section>
      <SectionHeader
        subtitle="Stylish and Comfortable for Every Season"
        title="Boots & Booties"
        description="Check out our collection of the top New Products that encourage conversion."
      />
      <div className="boots-grid">
        {CATEGORIES.slice(0, 4).map((cat, i) => (
          <div
            key={cat.name}
            className="boots-grid__card"
            onClick={() => navigate("/shop")}
          >
            <img src={BOOT_IMAGES[i]} alt={cat.name} />
            <div className="boots-grid__label">
              <span className="boots-grid__label-name">{cat.name}</span>
              <span className="boots-grid__label-count">{cat.count}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
