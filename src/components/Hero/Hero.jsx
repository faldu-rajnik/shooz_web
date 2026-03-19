import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

const SLIDES = [
  {
    image: "/hero-slide-1.jpg",
    subtitle: "Elevate Your Look",
    title: "Find The Perfect Pair Of Shoes To Complete.",
    desc: "Explore our wide range of styles, colors, and materials to find the perfect shoes for any occasion.",
  },
  {
    image: "/hero-slide-2.jpg",
    subtitle: "New Arrivals 2025",
    title: "Step Into Style With Our Latest Collection.",
    desc: "Discover premium footwear crafted for comfort and built to impress at every step you take.",
  },
  {
    image: "/hero-slide-3.jpg",
    subtitle: "Limited Offers",
    title: "Unbeatable Deals On Top Brands This Season.",
    desc: "Shop our curated selection of discounted styles and save big on the brands you love most.",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(true);
  const navigate = useNavigate();

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((active + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active]);

  const goTo = (index) => {
    setAnimating(false);
    setTimeout(() => {
      setActive(index);
      setAnimating(true);
    }, 50);
  };

  const slide = SLIDES[active];

  return (
    <section className="hero">
      {/* Background images */}
      {SLIDES.map((s, i) => (
        <div
          key={i}
          className={`hero__bg ${i === active ? "hero__bg--active" : ""}`}
        >
          <img src={s.image} alt="" />
          <div className="hero__overlay" />
        </div>
      ))}

      {/* Content */}
      <div className="hero__content">
        <p className={`hero__subtitle ${animating ? "hero__anim--sub" : ""}`}>
          {slide.subtitle}
        </p>
        <h1 className={`hero__title ${animating ? "hero__anim--title" : ""}`}>
          {slide.title}
        </h1>
        <p className={`hero__desc ${animating ? "hero__anim--desc" : ""}`}>
          {slide.desc}
        </p>
        <div className={`hero__btn-wrap ${animating ? "hero__anim--btn" : ""}`}>
          <button className="hero__cta" onClick={() => navigate("/shop")}>
            SHOP NOW &rarr;
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="hero__dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === active ? "hero__dot--active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
