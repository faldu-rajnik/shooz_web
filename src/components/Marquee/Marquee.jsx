import "./Marquee.css";

export default function Marquee() {
  const messages = [
    "Enjoy 20% off your entire order with the code SHOEFRESH20.",
    "Get 15% off your first purchase when you sign up for our newsletter.",
  ];

  const items = [...messages, ...messages, ...messages, ...messages, ...messages, ...messages];

  return (
    <div className="marquee">
      <div className="marquee__track">
        {items.map((msg, i) => (
          <span key={i} className="marquee__item">
            {msg}&nbsp;&nbsp;
            <a href="#" className="marquee__dismiss">Dismiss</a>
          </span>
        ))}
      </div>
    </div>
  );
}
