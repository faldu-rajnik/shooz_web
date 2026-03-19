import "./SectionHeader.css";

export default function SectionHeader({ subtitle, title, description }) {
  return (
    <div className="section-header">
      {subtitle && <p className="section-header__sub">{subtitle}</p>}
      <h2 className="section-header__title">{title}</h2>
      {description && <p className="section-header__desc">{description}</p>}
    </div>
  );
}
