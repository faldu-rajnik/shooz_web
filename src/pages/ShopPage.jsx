import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard/ProductCard";
import FilterSidebar from "../components/FilterSidebar/FilterSidebar";
import MobileFilterDrawer from "../components/MobileFilterDrawer/MobileFilterDrawer";
import { FilterIcon, ChevronRight } from "../components/common/Icons";
import { PRODUCTS, CATEGORIES, IMAGES } from "../data";
import "./ShopPage.css";

export default function ShopPage() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [gridCols, setGridCols] = useState(3);
  const [page, setPage] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleFilterToggle = () => {
    if (isMobile) {
      setFilterOpen(true);
    } else {
      setShowSidebar(!showSidebar);
    }
  };

  return (
    <main className="shop-page">
      <MobileFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
      />

      {/* Breadcrumb */}
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span className="breadcrumb__sep">/</span>
        Products
      </nav>

      {/* Page Banner */}
      <div className="page-banner">
        <img src={IMAGES.pageBanner} alt="Products collection" />
        <h1>Products</h1>
      </div>

      {/* Collection Tabs */}
      <div className="coll-tabs">
        {CATEGORIES.map((cat, i) => (
          <span
            key={cat.name}
            className={`coll-tab ${i === 0 ? "active" : ""}`}
          >
            {cat.name} <span>({cat.count})</span>
          </span>
        ))}
      </div>

      {/* Category Circular Images */}
      <div className="cat-row">
        {CATEGORIES.map((cat) => (
          <div key={cat.name} className="cat-card">
            <img src={cat.image} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="filter-bar__left">
          <button className="filter-bar__toggle" onClick={handleFilterToggle}>
            <FilterIcon /> Filter:
          </button>
          {!isMobile && (
            <div className="grid-toggles">
              <button
                className={`grid-tog ${gridCols === 3 ? "active" : ""}`}
                onClick={() => setGridCols(3)}
                aria-label="3 column grid"
              >
                ▦
              </button>
              <button
                className={`grid-tog ${gridCols === 4 ? "active" : ""}`}
                onClick={() => setGridCols(4)}
                aria-label="4 column grid"
              >
                ▩
              </button>
            </div>
          )}
        </div>
        <div className="filter-bar__right">
          <span className="sort-label">Sort By:</span>
          <select className="sort-select" aria-label="Sort products">
            <option>Alphabetically, A-Z</option>
            <option>Alphabetically, Z-A</option>
            <option>Price, low to high</option>
            <option>Price, high to low</option>
            <option>Date, old to new</option>
            <option>Date, new to old</option>
          </select>
          <span className="product-count">17 Products</span>
        </div>
      </div>

      {/* Shop Layout: Sidebar + Products */}
      <div className="shop-layout">
        <FilterSidebar show={showSidebar && !isMobile} />

        <div className="shop-products">
          <div
            className="shop-grid"
            style={
              !isMobile
                ? {
                    gridTemplateColumns: `repeat(${
                      showSidebar ? gridCols : gridCols + 1
                    }, 1fr)`,
                  }
                : undefined
            }
          >
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button
              className={`pg-btn ${page === 1 ? "active" : ""}`}
              onClick={() => setPage(1)}
            >
              1
            </button>
            <button
              className={`pg-btn ${page === 2 ? "active" : ""}`}
              onClick={() => setPage(2)}
            >
              2
            </button>
            <button
              className="pg-btn"
              onClick={() => setPage(Math.min(page + 1, 2))}
              aria-label="Next page"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}