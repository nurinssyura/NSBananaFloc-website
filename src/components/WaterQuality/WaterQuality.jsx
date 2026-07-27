import { useState } from "react";
import "./WaterQuality.css";
import InputCard from "./InputCard";
import HealthGauge from "./HealthGauge";

function WaterQuality() {


  const [ph, setPh] = useState("");
  const [ammonia, setAmmonia] = useState("");
  const [oxygen, setOxygen] = useState("");
  const [salinity, setSalinity] = useState("");
  const [temperature, setTemperature] = useState("");

  const [result, setResult] = useState(null);

  function analyseWater() {

    let score = 100;
    let recommendations = [];

    // pH
    if (ph < 6.5 || ph > 8.5) {
      score -= 25;
      recommendations.push("Adjust pH to 6.8–8.0.");
    }

    // Ammonia
    if (ammonia > 1) {
      score -= 25;
      recommendations.push("Reduce feeding and improve biofloc activity.");
    }

    // DO
    if (oxygen < 3) {
      score -= 30;
      recommendations.push("Increase aeration immediately.");
    }

    // Salinity
    if (salinity > 5) {
      score -= 10;
      recommendations.push("Check salinity for your culture species.");
    }

    // Temperature
    if (temperature < 24 || temperature > 32) {
      score -= 10;
      recommendations.push("Monitor temperature closely.");
    }

    let status = "Excellent";

    if (score < 90)
      status = "Good";

    if (score < 75)
      status = "Warning";

    if (score < 50)
      status = "Critical";

    if (recommendations.length === 0) {
      recommendations.push(
        "Water quality is excellent. Continue routine monitoring and apply BananaFloc+ maintenance dosage."
      );
    }

    setResult({
      score,
      status,
      recommendations
    });

  }

return (
  <section id="guide" className="water-quality">

    <h2>Smart Water Quality Advisor</h2>
    <p>Monitor your pond water quality instantly.</p>

    <div className="input-grid">

      <InputCard
        icon="🧪"
        title="pH"
        unit=""
        value={ph}
        min={0}
        max={14}
        step={0.1}
        ideal="6.8 - 8.0"
        onChange={setPh}
      />

      <InputCard
        icon="🧫"
        title="Ammonia"
        unit="mg/L"
        value={ammonia}
        min={0}
        max={10}
        step={0.1}
        ideal="< 0.5 mg/L"
        onChange={setAmmonia}
      />

      <InputCard
        icon="💨"
        title="DO"
        unit="mg/L"
        value={oxygen}
        min={0}
        max={15}
        step={0.1}
        ideal="> 5 mg/L"
        onChange={setOxygen}
      />

      <InputCard
        icon="🌊"
        title="Salinity"
        unit="ppt"
        value={salinity}
        min={0}
        max={40}
        step={1}
        ideal="0 - 5 ppt"
        onChange={setSalinity}
      />

      <InputCard
        icon="🌡️"
        title="Temperature"
        unit="°C"
        value={temperature}
        min={10}
        max={40}
        step={0.5}
        ideal="26 - 30°C"
        onChange={setTemperature}
      />

    </div>

    <button className="analyse-btn" onClick={analyseWater}>
      Analyse Water
    </button>

    {result && (
      <div className="result-card">

        <h3>Pond Health</h3>

      <HealthGauge score={result.score} />

        <h2>{result.status}</h2>

        <ul>
          {result.recommendations.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

      </div>
    )}

  </section>
);

}

export default WaterQuality;