import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
//import Dashboard from "./components/Dashboard";
import Dashboard from "./pages/Dashboard";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import LoginModal from "./components/Modals/LoginModal";
import RegisterModal from "./components/Modals/RegisterModal";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



<Route path="/dashboard" element={<Dashboard />} />


function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    
    <div className="font-[Poppins] bg-gradient-to-br from-slate-50 to-slate-200 min-h-screen">
      <Navbar setLoginOpen={setLoginOpen} setRegisterOpen={setRegisterOpen} />
      <Hero setRegisterOpen={setRegisterOpen} />

      <Features />
      <Dashboard />
      <About />
      <Contact />
      <Footer />

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
      {registerOpen && <RegisterModal onClose={() => setRegisterOpen(false)} />}
        <Router>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        {/* other routes */}
      </Routes>
    </Router>
    </div>
  );
}




export default App;
