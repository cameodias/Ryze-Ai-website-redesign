import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="hero-badge">🚀 AI-Powered Sales Automation</span>

        <h1>
          Convert More Leads <br />
          with <span>AI Sales Agents</span>
        </h1>

        <p>
          Engage visitors instantly, qualify leads automatically, and close
          deals faster with intelligent AI agents working 24/7.
        </p>

        <div className="hero-actions">
          <button className="btn-outline">Get Started</button>
          <button className="btn-outline">Book a Demo</button>
        </div>

        <div className="hero-stats">
          <div><strong>40%</strong><span>Higher Conversions</span></div>
          <div><strong>24/7</strong><span>AI Availability</span></div>
          <div><strong>10x</strong><span>Faster Response</span></div>
        </div>
      </div>

      <div className="hero-right">
        <img src="/hero-dashboard.png" alt="AI Dashboard" />
      </div>
    </section>
  );
};

export default Hero;
