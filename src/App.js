import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  const [userData, setUserData] = useState({
    name: "",
    title: "",
    about: "",
    education: [],
    skills: [],
    projects: [],
    resume: "",
    contact: { email: "", linkedin: "", github: "" },
  });

  return (
    <Router>
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home userData={userData} setUserData={setUserData} />} />
          <Route path="/about" element={<About userData={userData} setUserData={setUserData} />} />
          <Route path="/education" element={<Education userData={userData} setUserData={setUserData} />} />
          <Route path="/skills" element={<Skills userData={userData} setUserData={setUserData} />} />
          <Route path="/projects" element={<Projects userData={userData} setUserData={setUserData} />} />
          <Route path="/resume" element={<Resume userData={userData} setUserData={setUserData} />} />
          <Route path="/contact" element={<Contact userData={userData} setUserData={setUserData} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
