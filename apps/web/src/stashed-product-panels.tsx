import { Link } from "react-router-dom";

// Preserved while the four-concept timeline occupies this position.
export function StashedProductPanels() { return (
          <section className="reference-products" aria-label="Ringfour products">
            <Link to="/sdk" className="reference-product reference-sdk">
              <span>Ringfour SDK / Open source</span>
              <h2>Build freely.</h2>
              <p>Write robot applications in Python, connect to existing capabilities, and experiment without rebuilding your software stack.</p>
              <span className="reference-product-link">Explore the SDK</span>
            </Link>
            <Link to="/studio" className="reference-product reference-studio">
              <span>Ringfour Studio / Operations</span>
              <h2>Operate with confidence.</h2>
              <p>Manage application deployments, involve people in important decisions, and understand what happened across your robots.</p>
              <span className="reference-product-link">Explore Studio</span>
            </Link>
          </section>
); }
