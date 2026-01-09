import "./Product.css";

const Product = () => {
  return (
    <>
      {/* HERO */}
      <section className="product-hero">
        <div className="product-hero-text">
          <h1>AI That Sells For You</h1>
          <p>
            Ryze AI automates customer conversations, qualifies leads, and helps
            your sales team focus on closing — not chasing.
          </p>
        </div>

        <img
          src="/product-hero.png"
          alt="Ryze AI Product"
          className="product-hero-image"
        />
      </section>

      {/* HOW IT WORKS */}
      <section className="product-steps">
        <h2>How Ryze AI Works</h2>

        <div className="steps-grid">
          <div className="step-card">
            <span>1</span>
            <h3>Engage Visitors</h3>
            <p>
              AI agents chat with users instantly and answer questions in
              real-time.
            </p>
          </div>

          <div className="step-card">
            <span>2</span>
            <h3>Qualify Leads</h3>
            <p>
              Ryze identifies high-intent users and collects valuable context.
            </p>
          </div>

          <div className="step-card">
            <span>3</span>
            <h3>Convert Faster</h3>
            <p>
              Your sales team receives qualified leads ready to convert.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="product-features">
        <div className="feature-row">
          <img src="/product-chat.png" alt="AI Chat" />
          <div>
            <h3>Human-Like AI Conversations</h3>
            <p>
              Natural conversations that feel human and guide users smoothly
              through the buying journey.
            </p>
          </div>
        </div>

        <div className="feature-row reverse">
          <img src="/product-workflow.png" alt="Automation" />
          <div>
            <h3>Smart Automation</h3>
            <p>
              Automate repetitive sales tasks and reduce response time to zero.
            </p>
          </div>
        </div>

        <div className="feature-row">
          <img src="/product-analytics.png" alt="Analytics" />
          <div>
            <h3>Actionable Analytics</h3>
            <p>
              Track performance, engagement, and conversions with real-time
              insights.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="product-cta">
        <h2>Ready to Scale Your Sales with AI?</h2>
        <button className="btn-primary">Book a Demo</button>
      </section>
    </>
  );
};

export default Product;
