import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {/* BRAND */}
        <div className="footer-brand">
          <h3>Ryze AI</h3>
          <p>
            AI-powered sales agents that automate conversations and convert
            leads 24/7.
          </p>
        </div>

        {/* PRODUCT */}
        <div>
          <h4>Product</h4>
          <ul>
            <li>Features</li>
            <li>Pricing</li>
            <li>Integrations</li>
            <li>Product</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4>Company</h4>
          <ul>
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h4>Resources</h4>
          <ul>
            <li>Docs</li>
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <span>Ryze AI. Website Redesign.</span>

        <div className="footer-socials">
          <img src="/icons/twitter.png" alt="Twitter" />
          <img src="/icons/linkedin.png" alt="LinkedIn" />
          <img src="/icons/github.png" alt="GitHub" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
