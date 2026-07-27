import { useState } from "react";
import "./DosageCalculator.css";

function DosageCalculator() {
  const [volume, setVolume] = useState("");
  const [species, setSpecies] = useState("Tilapia");
  const [result, setResult] = useState(null);

  function calculateDose() {
    if (!volume || volume <= 0) {
      alert("Please enter a valid pond volume.");
      return;
    }

    // 10 mL EcoCarbon+ per 1000 L
    const dose = (volume / 1000) * 10;

    setResult(dose.toFixed(2));
  }

  return (
    <section id="dosage" className="calculator">

      <h2>BananaFloc+ Dosage Calculator</h2>

      <p>
        Estimate the recommended amount of EcoCarbon+ based on your pond volume.
      </p>

      <div className="calculator-box">

        <label>Pond Volume (L)</label>

        <input
          type="number"
          placeholder="Example: 1000"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
        />

        <label>Fish Species</label>

        <select
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
        >
          <option>Tilapia</option>
          <option>Catfish</option>
        </select>

        <button onClick={calculateDose}>
          Calculate
        </button>

        {result && (
          <div className="result">

            <h3>Recommended Dosage</h3>

            <h1>{result} mL</h1>

            <p>Suitable for {species}</p>

          </div>
        )}

      </div>

    </section>
  );
}

export default DosageCalculator;