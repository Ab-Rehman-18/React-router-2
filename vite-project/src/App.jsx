import "./App.css";
import { NavLink, Routes, Route } from "react-router-dom";
import About from "./Pages/About";

function App() {
  return (
    <>
      <h1>About Project</h1>

      <NavLink to="/About">About</NavLink>

      <Routes>
        <Route path="/About" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
