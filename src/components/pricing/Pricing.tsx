import PricingCard from "./PricingCard";
import "./Pricing.css";

const Pricing = () => {
  return (
    <section className="pricing-section">
      <h1 className="pricing-title">Simple, Transparent Pricing</h1>
      <p className="pricing-subtitle">
        Choose a plan that fits your business. Upgrade or downgrade anytime.
      </p>

      <div className="pricing">
        <PricingCard
          plan="Starter"
          price="₹29/month"
          features={[
            "AI chat widget",
            "Basic lead capture",
            "Email support",
          ]}
        />

        <PricingCard
          plan="Pro"
          price="₹79/month"
          highlight
          features={[
            "Advanced AI agents",
            "Lead qualification",
            "Analytics dashboard",
            "Priority support",
          ]}
        />

        <PricingCard
          plan="Enterprise"
          price="Custom"
          features={[
            "Custom AI workflows",
            "CRM integrations",
            "Dedicated manager",
          ]}
        />
      </div>
    </section>
  );
};

export default Pricing;
