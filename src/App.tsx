import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import FindColor from "./pages/FindColor";
import ColorMatch from "./pages/ColorMatch";
import ColorFill from "./pages/ColorFill";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/find-color" element={<FindColor />} />
        <Route path="/color-match" element={<ColorMatch />} />
        <Route path="/color-fill" element={<ColorFill />} />
      </Routes>
    </Router>
  );
}

export default App;
