import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import DosageCalculator from "./pages/DosageCalculator";
import WaterLog from "./pages/WaterLog";
import WaterQuality from "./pages/WaterQuality";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/dosage"
          element={<DosageCalculator />}
        />

        <Route
          path="/waterlog"
          element={<WaterLog />}
        />

        <Route
          path="/waterquality"
          element={<WaterQuality />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;