import { useNavigate } from "react-router-dom";
import "./CollectionCircles.css";

const CARDS = [
  {
    subtitle: "Trending",
    name: "Men Collections",
    image: "/collection-men.jpg",
  },
  {
    subtitle: "Latest",
    name: "Women Collections",
    image: "/collection-women.jpg",
  },
  {
    subtitle: "Comfort",
    name: "Kid Collections",
    image: "/collection-kids.jpg",
  },
];

export default function CollectionCircles() {
  const navigate = useNavigate();

  return (
    <section className="coll-cards">
      {CARDS.map((card) => (
        <div
          key={card.name}
          className="coll-card"
          onClick={() => navigate("/shop")}
        >
          <img src={card.image} alt={card.name} className="coll-card__bg" />
          <div className="coll-card__text">
            <p className="coll-card__subtitle">{card.subtitle}</p>
            <h3 className="coll-card__title">{card.name}</h3>
            <span className="coll-card__link">SHOP NOW</span>
          </div>
        </div>
      ))}
    </section>
  );
}
