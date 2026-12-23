import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import About from "./pages/AboutUs";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Registration from "./pages/Registeration";

import "./App.css";
function App() {
  const addStudent = async (student) => {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    const response = await fetch(`${apiUrl}/api/students`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "Unable to register student");
    }
  };

  return (
    <BrowserRouter>      <Navbar />      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/aboutUs" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/registration"
          element={
            <Registration onAddStudent={addStudent} /> }        />
      </Routes>    </BrowserRouter>);}
export default App;