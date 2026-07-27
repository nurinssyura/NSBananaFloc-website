import "./WaterQuality.css";

function InputCard({
  icon,
  title,
  unit,
  value,
  min,
  max,
  step,
  ideal,
  onChange,
}) {
  const increase = () => {
    onChange(Number((value + step).toFixed(2)));
  };

  const decrease = () => {
    onChange(Number((value - step).toFixed(2)));
  };

  return (
    <div className="input-card">

      <div className="input-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <div className="number-control">

        <button onClick={decrease}>−</button>

        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => onChange(Number(e.target.value))}
        />

        <button onClick={increase}>+</button>

      </div>

      <span className="unit">{unit}</span>

      <p className="ideal">
        Ideal: {ideal}
      </p>

    </div>
  );
}

export default InputCard;