import { useState } from "react";
import SectionHeader from "../common/SectionHeader";
import ProductCard from "../ProductCard/ProductCard";
import { PRODUCTS } from "../../data";
import "./SneakersKicks.css";

const TABS = [
  { key: "featured", label: "FEATURED" },
  { key: "new", label: "NEW ARRIVALS" },
  { key: "best", label: "BEST SELLER" },
];

export default function SneakersKicks() {
  const [activeTab, setActiveTab] = useState("featured");

  const tabProducts = {
    featured: PRODUCTS.slice(0, 4),
    new: PRODUCTS.slice(2, 6),
    best: PRODUCTS.slice(4, 8),
  };

  return (
    <section className="sneakers-kicks">
      <SectionHeader
        subtitle="Find Your Perfect Match"
        title="Sneakers & Kicks"
      />

      <div className="sneakers-kicks__tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={`sneakers-kicks__tab ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="sneakers-kicks__grid">
        {tabProducts[activeTab].map((product) => (
          <ProductCard key={product.id + activeTab} product={product} />
        ))}
      </div>
    </section>
  );
}
