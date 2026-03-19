import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  SearchIcon,
  UserIcon,
  HeartIcon,
  CartIcon,
  MenuIcon,
  ChevronDown,
} from "../common/Icons";
import { CATEGORIES } from "../../data";
import "./Header.css";

const SHOP_MENU = {
  Layout: [
    "1. Filter Sidebar",
    "2. Filter Top",
    "3. Filter Drawer",
    "4. Without Filter",
    "5. Collection - 2 columns",
    "6. Collection - 3 columns",
    "7. Collection - 4 columns",
  ],
  Features: [
    "Banner Image",
    "Banner No Image",
    "Banner Split",
    "Collection list",
    "Sub Collection",
    "Pagination",
    "Infinity",
    "Load More",
  ],
  "Hover Style": [
    "Hover Style 1",
    "Hover Style 2",
    "Hover Style 3",
    "Hover Style 4",
    "Hover Style 5",
    "Hover Style 6",
    "Hover Style 7",
    "Hover Style 8",
  ],
};

export default function Header({ onMenuOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [megaTop, setMegaTop] = useState(80);
  const headerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateMegaTop = () => {
      if (headerRef.current) {
        setMegaTop(headerRef.current.getBoundingClientRect().bottom);
      }
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      updateMegaTop();
    };
    updateMegaTop();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updateMegaTop);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateMegaTop);
    };
  }, []);

  const isShop = location.pathname === "/shop";

  return (
    <header ref={headerRef} className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
      <button className="header__hamburger" onClick={onMenuOpen} aria-label="Open menu">
        <MenuIcon />
      </button>

      <Link to="/" className="header__logo">
        <img src="/logo-shooz.png" alt="Shooz" className="header__logo-img" />
      </Link>

      <nav className="header__nav" aria-label="Main navigation">
        <Link to="/" className="header__nav-link">Home</Link>

        {/* Shop with mega menu */}
        <div
          className="header__nav-item"
          onMouseEnter={() => setShopOpen(true)}
          onMouseLeave={() => setShopOpen(false)}
        >
          <Link
            to="/shop"
            className={`header__nav-link ${isShop ? "active" : ""}`}
          >
            Shop <ChevronDown />
          </Link>

          <div className={`mega-menu ${shopOpen ? "mega-menu--open" : ""}`} style={{ top: megaTop }}>
            <div className="mega-menu__cols">
              {Object.entries(SHOP_MENU).map(([heading, items]) => (
                <div key={heading} className="mega-menu__col">
                  <p className="mega-menu__heading">{heading}</p>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>
                        <a onClick={() => { navigate("/shop"); setShopOpen(false); }}>
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Category images */}
              <div className="mega-menu__cats">
                {CATEGORIES.slice(0, 2).map((cat) => (
                  <div
                    key={cat.name}
                    className="mega-menu__cat-card"
                    onClick={() => { navigate("/shop"); setShopOpen(false); }}
                  >
                    <img src={cat.image} alt={cat.name} />
                    <p className="mega-menu__cat-name">{cat.name}</p>
                    <span className="mega-menu__cat-count">{cat.count} products</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button className="header__nav-link">Product <ChevronDown /></button>
        <button className="header__nav-link">Blog <ChevronDown /></button>
        <button className="header__nav-link">Pages <ChevronDown /></button>
        <button className="header__nav-link header__nav-link--buynow">
          Buy Now
          <span className="header__sale-badge">Sale</span>
        </button>
      </nav>

      <div className="header__actions">
        <button aria-label="Search"><SearchIcon /></button>
        <button aria-label="Account"><UserIcon /></button>
        <button aria-label="Wishlist" className="header__action-wishlist">
          <HeartIcon />
          <span className="header__badge">0</span>
        </button>
        <button aria-label="Cart">
          <CartIcon />
          <span className="header__cart-count">(0)</span>
        </button>
      </div>
      </div>
    </header>
  );
}
