import "./Features.css";
import { FaLeaf, FaTint, FaFish } from "react-icons/fa";

function Features() {
  return (
    <section className="features">

      <div className="section-title">
        <h2>Why Choose BananaFloc+?</h2>
        <p>
          A sustainable carbon source designed to improve biofloc performance
          and support healthier aquaculture systems.
        </p>
      </div>

      <div className="feature-grid">

        <div className="feature-card">
          <FaLeaf className="feature-icon" />
          <h3>Natural Ingredients</h3>
          <p>
            Produced from agricultural waste to support sustainable aquaculture.
          </p>
        </div>

        <div className="feature-card">
          <FaTint className="feature-icon" />
          <h3>Improves Water Quality</h3>
          <p>
            Promotes beneficial biofloc development and stabilises water quality.
          </p>
        </div>

        <div className="feature-card">
          <FaFish className="feature-icon" />
          <h3>Healthier Fish</h3>
          <p>
            Creates a better culture environment that supports fish growth.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;