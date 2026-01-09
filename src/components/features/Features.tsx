import FeatureCard from "./FeatureCard";
import "./Features.css";

const Features = () => {
  return (
    <section className="features">
      <h2 className="features-title">Why Teams Choose Ryze AI</h2>

      <div className="features-grid">
        <div className="feature-card">
          <img src="/chat-ui.png" alt="AI Conversations" />
          <h3>Human-Like AI Conversations</h3>
          <p>
            Our AI agents engage users naturally, answer questions, and guide
            them toward conversion without human intervention.
          </p>
        </div>

        <div className="feature-card">
          <img src="/workflow.png" alt="Lead Qualification" />
          <h3>Automated Lead Qualification</h3>
          <p>
            Ryze instantly identifies high-intent users and routes them to your
            sales team with full context.
          </p>
        </div>

        <div className="feature-card">
          <img src="/analytics.png" alt="Analytics" />
          <h3>Actionable Analytics</h3>
          <p>
            Track engagement, drop-offs, and conversion metrics with real-time
            AI insights.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;

