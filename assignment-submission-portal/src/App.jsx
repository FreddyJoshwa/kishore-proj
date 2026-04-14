import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar1";
import Dashboard from "./pages/Dashboard";
import Assignments from "./pages/Assignments";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/assignments" element={<Assignments />} />
      </Routes>
    </div>
  );
}

export default App;