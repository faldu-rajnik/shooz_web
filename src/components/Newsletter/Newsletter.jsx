import { useState } from "react";
import "./Newsletter.css";

const IMG = "/newslatter-image.jpg";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="newsletter-wrap">
      <section className="newsletter">
        {/* Left: text + form */}
        <div className="newsletter__left">
          <h2 className="newsletter__title">SUBSCRIBE TO OUR NEWS ARTICALS</h2>
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email address"
            />
            <button type="submit">
              {submitted ? "SUBSCRIBED!" : "SUBSCRIBE"}
            </button>
          </form>
        </div>

        {/* Right: image */}
        <div className="newsletter__img-wrap">
          <img src={IMG} alt="Newsletter shoe" />
        </div>
      </section>
    </div>
  );
}
