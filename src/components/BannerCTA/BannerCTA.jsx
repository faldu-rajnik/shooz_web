import { useNavigate } from "react-router-dom";
import { IMAGES } from "../../data";
import "./BannerCTA.css";

export default function BannerCTA() {
  const navigate = useNavigate();

  return (
    <section className="banner-cta">
      {/* Full-width background image */}
      <img src={IMAGES.banner} alt="Banner" className="banner-cta__bg" />

      {/* Text on the right */}
      <div className="banner-cta__content">
        <p className="banner-cta__subtitle">Comfort Meets Fashion</p>
        <h2 className="banner-cta__title">
          Discover shoes that look great and feel even better
        </h2>
        <p className="banner-cta__desc">
          Our collection features comfortable and stylish footwear designed to
          keep your feet happy all day long.
        </p>
        <button className="banner-cta__btn" onClick={() => navigate("/shop")}>
          SHOP NOW &rarr;
        </button>
      </div>
    </section>
  );
}
