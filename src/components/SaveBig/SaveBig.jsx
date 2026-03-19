import { useNavigate } from "react-router-dom";
import "./SaveBig.css";

const IMG1 = "/video-pic.png";
const IMG2 = "/video-pic.png";

export default function SaveBig() {
  const navigate = useNavigate();

  return (
    <section className="save-big">
      {/* Left: text */}
      <div className="save-big__text">
        <p className="save-big__subtitle">Our Most Popular Styles</p>
        <h2 className="save-big__title">Save big on shoes from last season</h2>
        <p className="save-big__desc">
          Morbi natoque id finibus natoque sapien turpis elementum maximus.
          Sociosqu auctor a urna consequat laoreet nisi accumsan magna.
          Adipiscing vulputate nec euismod, a aliquam enim. Mi facilisi ex est
          habitant lacus sagittis vitae.
        </p>
        <p className="save-big__desc">
          Molestie dolor mus vitae penatibus sed lectus convallis ut neque. Leo
          elementum euismod penatibus cras sociosqu aliquet tellus.
        </p>
        <button className="save-big__btn" onClick={() => navigate("/shop")}>
          SHOP NOW &rarr;
        </button>
      </div>

      {/* Right: single image with play button */}
      <div className="save-big__images">
        <div className="save-big__img-wrap">
          <img src={IMG1} alt="Shoe" />
          {/* <button className="save-big__play" aria-label="Play video">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          </button> */}
        </div>
      </div>
    </section>
  );
}
