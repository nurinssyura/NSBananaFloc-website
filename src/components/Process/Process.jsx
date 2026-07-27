import "./Process.css";
import {
  FaSeedling,
  FaFlask,
  FaBottleWater,
  FaFish,
  FaArrowRight,
} from "react-icons/fa6";

function Process() {
  return (
    <section className="process">

      <div className="process-title">
        <h2>How BananaFloc+ Works</h2>

        <p>
          EcoCarbon+ transforms agricultural waste into a sustainable
          carbon source that supports biofloc formation and healthier
          aquaculture systems.
        </p>
      </div>

      <div className="process-flow">

        <div className="step">
          <FaSeedling className="step-icon" />
          <h3>Banana Waste</h3>
          <p>Agricultural waste is collected as the primary carbon source.</p>
        </div>

        <FaArrowRight className="arrow" />

        <div className="step">
          <FaFlask className="step-icon" />
          <h3>Fermentation</h3>
          <p>Beneficial microbes convert the waste into a stable carbon concentrate.</p>
        </div>

        <FaArrowRight className="arrow" />

        <div className="step">
          <FaBottleWater className="step-icon" />
          <h3>BananaFloc+</h3>
          <p>A ready-to-use liquid carbon source for biofloc systems.</p>
        </div>

        <FaArrowRight className="arrow" />

        <div className="step">
          <FaFish className="step-icon" />
          <h3>Healthy Fish</h3>
          <p>Improved water quality supports better fish growth and survival.</p>
        </div>

      </div>

    </section>
  );
}

export default Process;