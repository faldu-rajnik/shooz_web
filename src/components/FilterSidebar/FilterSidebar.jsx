import { useState } from "react";
import { MinusIcon, ChevronDown } from "../common/Icons";
import { FILTER_SECTIONS, FILTER_COLORS } from "../../data";
import "./FilterSidebar.css";

export default function FilterSidebar({ show }) {
  const [openSections, setOpenSections] = useState({
    collection: true,
    availability: true,
    price: true,
    brand: true,
  });
  const [priceRange, setPriceRange] = useState([0, 25]);

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (!show) return null;

  return (
    <aside className="sidebar" aria-label="Product filters">
      {FILTER_SECTIONS.map((section) => (
        <div key={section.key} className="sidebar__section">
          <button
            className="sidebar__section-header"
            onClick={() => toggleSection(section.key)}
            aria-expanded={openSections[section.key]}
          >
            {section.label}
            {openSections[section.key] ? (
              <MinusIcon />
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          <div
            className={`sidebar__section-content ${
              openSections[section.key] ? "open" : ""
            }`}
          >
            {section.type === "range" ? (
              <div className="sidebar__price-filter">
                <input
                  type="range"
                  className="sidebar__slider"
                  min={0}
                  max={25}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, +e.target.value])}
                  aria-label="Price range"
                />
                <div className="sidebar__price-row">
                  <span>$</span>
                  <input
                    className="sidebar__price-input"
                    value={priceRange[0]}
                    readOnly
                    aria-label="Minimum price"
                  />
                  <span>$</span>
                  <input
                    className="sidebar__price-input"
                    value={priceRange[1]}
                    readOnly
                    aria-label="Maximum price"
                  />
                </div>
              </div>
            ) : section.type === "color" ? (
              <div className="sidebar__colors">
                {FILTER_COLORS.map((color, i) => (
                  <button
                    key={i}
                    className="sidebar__swatch"
                    style={{ backgroundColor: color }}
                    aria-label={`Color filter ${i + 1}`}
                  />
                ))}
              </div>
            ) : section.type === "size" ? (
              <div className="sidebar__sizes">
                {["S", "M", "L"].map((size) => (
                  <button key={size} className="sidebar__size-btn">
                    {size}
                  </button>
                ))}
              </div>
            ) : (
              <div className="sidebar__checklist">
                {(section.items || []).slice(0, 6).map((item, i) => (
                  <label key={i} className="sidebar__filter-item">
                    <input type="checkbox" />
                    {item}
                  </label>
                ))}
                {section.items && section.items.length > 6 && (
                  <button className="sidebar__show-more">+ Show more</button>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </aside>
  );
}