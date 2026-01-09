interface Props {
  plan: string;
  price: string;
  features: string[];
  highlight?: boolean;
}

const PricingCard = ({ plan, price, features, highlight }: Props) => {
  return (
    <div className={`pricing-card ${highlight ? "highlight" : ""}`}>
      {highlight && <span className="badge">Most Popular</span>}

      <h3>{plan}</h3>
      <p className="price">{price}</p>

      <ul className="features-list">
        {features.map((feature, index) => (
          <li key={index}>✓ {feature}</li>
        ))}
      </ul>

      <button className={`btn ${highlight ? "btn-primary" : "btn-outline"}`}>
        Choose Plan
      </button>
    </div>
  );
};

export default PricingCard;
