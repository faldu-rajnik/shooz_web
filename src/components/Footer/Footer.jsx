import { useState } from "react";
import { PlusIcon } from "../common/Icons";
import "./Footer.css";

const COLS_LEFT = [
  {
    key: "info",
    title: "INFOMATION",
    links: ["About Us", "Privacy Policy", "Returns Policy", "Shipping Policy", "Terms & Conditions"],
  },
  {
    key: "quick",
    title: "QUICK LINKS",
    links: ["My Account", "My Cart", "Size Chart", "Wishlist", "Gift Card"],
  },
];

const COLS_RIGHT = [
  {
    key: "cat",
    title: "CATEGORIES",
    links: ["Athletic Footwear", "Boots for Every Occasion", "Luxury Leather Shoes", "Sandals & Slides", "Sneakerhead's Haven"],
  },
  {
    key: "support",
    title: "SUPPORT",
    links: ["Contact Us", "Newsletter", "Gift Cards", "Sign In", "My Account"],
  },
];

const PAYMENTS = ["AMEX", "APPLE", "DINERS", "DISC", "JCB", "MC", "VISA"];

export default function Footer() {
  const [openAccordion, setOpenAccordion] = useState({});

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderCol = (col) => (
    <div key={col.key} className="footer__col">
      <h3 className="footer__col-title">{col.title}</h3>
      <div className="footer__accordion-toggle" onClick={() => toggleAccordion(col.key)}>
        {col.title} <PlusIcon />
      </div>
      <div className={`footer__col-content ${openAccordion[col.key] ? "open" : ""}`}>
        {col.links.map((link) => (
          <a key={link} href="#">{link}</a>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="footer">
      <div className="footer__grid">
        {/* Left 2 cols */}
        {COLS_LEFT.map(renderCol)}

        {/* Center: logo + contact */}
        <div className="footer__col footer__col--center">
          <div className="footer__logo">
            <img src="/logo-shooz.png" alt="Shooz" className="footer__logo-img" />
          </div>
          <div className="footer__contact">
            <p>T: + (08) 9055 0269</p>
            <p>E: example@example.com</p>
            <p>50 Porana Place, West Casuarinas,<br />Western Australia, Australia.</p>
          </div>
        </div>

        {/* Right 2 cols */}
        {COLS_RIGHT.map(renderCol)}
      </div>

      <div className="footer__bottom">
        <span>
          Copyright &copy; 2024 <a href="#" className="footer__brand-link">Shooz</a>. All rights reserved
        </span>
        <div className="footer__payments">
          {PAYMENTS.map((p) => (
            <div key={p} className="footer__pay-icon">{p}</div>
          ))}
        </div>
      </div>
    </footer>
  );
}
