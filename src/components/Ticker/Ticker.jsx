import "./Ticker.css";

export default function Ticker() {
  const items = [
    "Extra 20% off · code SHOEFRESH20",
    "Get 15% off first purchase · sign up for newsletter",
    "See all discounts of season",
  ];

  const repeated = [...items, ...items, ...items, ...items, ...items, ...items];

  return (
    <div className="ticker">
      <div className="ticker__track">
        {repeated.map((item, i) => (
          <span key={i}>
            <span className="ticker__item">
              {item}
              {item.includes("code") && <a href="#" className="ticker__link"> Dismiss</a>}
            </span>
            <span className="ticker__sep">•••</span>
          </span>
        ))}
      </div>
    </div>
  );
}
