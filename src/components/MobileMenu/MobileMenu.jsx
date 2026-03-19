import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CloseIcon, PlusIcon, MinusIcon } from "../common/Icons";
import "./MobileMenu.css";

export default function MobileMenu({ isOpen, onClose }) {
  const [openSub, setOpenSub] = useState(null);
  const navigate = useNavigate();

  const toggleSub = (key) => setOpenSub(openSub === key ? null : key);

  const goTo = (path) => {
    navigate(path);
    onClose();
  };

  const shopSubItems = [
    "Filter Sidebar",
    "Filter Top",
    "Filter Drawer",
    "Without Filter",
    "Collection - 2 columns",
    "Collection - 3 columns",
    "Collection - 4 columns",
  ];

  return (
    <>
      <div
        className={`mobile-menu-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />
      <nav
        className={`mobile-menu ${isOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu__header">
          <button className="mobile-menu__close" onClick={onClose} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>

        <div className="mobile-menu__item" onClick={() => goTo("/")}>
          Home
        </div>

        <div>
          <div className="mobile-menu__item" onClick={() => toggleSub("shop")}>
            Shop
            {openSub === "shop" ? <MinusIcon /> : <PlusIcon />}
          </div>
          {openSub === "shop" && (
            <div className="mobile-menu__sub">
              {shopSubItems.map((item) => (
                <a key={item} className="mobile-menu__sub-item" onClick={() => goTo("/shop")}>
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mobile-menu__item" onClick={() => toggleSub("product")}>
          Product <PlusIcon />
        </div>

        <div className="mobile-menu__item" onClick={() => toggleSub("blog")}>
          Blog <PlusIcon />
        </div>

        <div className="mobile-menu__item" onClick={() => toggleSub("pages")}>
          Pages <PlusIcon />
        </div>

        <div className="mobile-menu__item">
          Buy Now
          <span className="mobile-menu__sale-tag">Sale</span>
        </div>

        <div className="mobile-menu__bottom">
          <a href="#">Login</a>
          <span className="mobile-menu__divider">/</span>
          <a href="#">Register</a>
          <div className="mobile-menu__locale">
            <span>AUD $</span>
            <span>English</span>
          </div>
        </div>
      </nav>
    </>
  );
}
