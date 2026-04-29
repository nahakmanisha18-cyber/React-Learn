import { BrowserRouter, useLocation, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Docs from "./pages/Docs";
import Install from "./pages/Install";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

function Layout({ darkMode, setDarkMode }) {
  const location = useLocation();

  const hideFooter = location.pathname === "/";

  return (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/install" element={<Install />} />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <BrowserRouter>
        <Layout darkMode={darkMode} setDarkMode={setDarkMode} />
      </BrowserRouter>
    </div>
  );
}

export default App;