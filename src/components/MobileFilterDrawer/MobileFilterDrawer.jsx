import { CloseIcon, ArrowRight } from "../common/Icons";
import "./MobileFilterDrawer.css";

const DRAWER_SECTIONS = [
  "Availability",
  "Price",
  "Brand",
  "Category",
  "Color",
  "Material",
  "More filters",
  "Size",
  "Product type",
];

export default function MobileFilterDrawer({ open, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`filter-drawer-overlay ${open ? "open" : ""}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`filter-drawer ${open ? "open" : ""}`}>
        <div className="filter-drawer__header">
          <h3>Filter and sort</h3>
          <button
            className="filter-drawer__close"
            onClick={onClose}
            aria-label="Close filter drawer"
          >
            <CloseIcon />
          </button>
        </div>

        <p className="filter-drawer__count">17 products</p>

        {DRAWER_SECTIONS.map((section) => (
          <div key={section} className="filter-drawer__row">
            <span>{section}</span>
            <ArrowRight />
          </div>
        ))}

        <div className="filter-drawer__row">
          <span>Sort by:</span>
          <select className="filter-drawer__sort">
            <option>Alphabetically, A-Z</option>
            <option>Alphabetically, Z-A</option>
            <option>Price, low to high</option>
            <option>Price, high to low</option>
          </select>
        </div>

        <div className="filter-drawer__footer">
          <button className="filter-drawer__clear">Clear all</button>
          <button className="filter-drawer__apply" onClick={onClose}>
            APPLY
          </button>
        </div>
      </div>
    </>
  );
}