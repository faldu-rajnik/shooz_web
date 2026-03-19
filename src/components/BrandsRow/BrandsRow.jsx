import SectionHeader from "../common/SectionHeader";
import "./BrandsRow.css";

const LOGOS = [
  "/text-logo-1.png", "/text-logo-2.png", "/text-logo-3.png",
  "/text-logo-4.png", "/text-logo-5.png", "/text-logo-6.png",
  "/text-logo-7.png", "/text-logo-8.png", "/text-logo-9.png",
  "/text-logo-10.png",
];

export default function BrandsRow() {
  return (
    <section className="brands-section">
      <SectionHeader
        title="Customer Feedback Highlights"
        description={"Laoreet ridiculus congue magna malesuada\nphasellus condimentum taciti mus primis."}
      />
      <div className="brands-grid">
        {LOGOS.map((src, i) => (
          <div key={i} className="brands-grid__cell">
            <img src={src} alt={`Brand ${i + 1}`} className="brands-grid__logo" />
          </div>
        ))}
      </div>
    </section>
  );
}
