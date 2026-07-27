function HealthGauge({ score }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const progress = circumference - (score / 100) * circumference;

  let colour = "#16A34A";

  if (score < 75) colour = "#F59E0B";
  if (score < 50) colour = "#DC2626";

  return (
    <div className="gauge">

      <svg width="220" height="220">

        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke="#E5E7EB"
          strokeWidth="12"
          fill="none"
        />

        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke={colour}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={progress}
          transform="rotate(-90 110 110)"
        />

      </svg>

      <div className="gauge-text">
        <h1>{score}%</h1>
        <p>Pond Health</p>
      </div>

    </div>
  );
}

export default HealthGauge;