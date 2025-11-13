import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Welcome from "./assets/Components/Welcome";
import WelcomeMenu from "./assets/Components/WelcomeMenu";
import Login from "./assets/Components/Login";
import Register from "./assets/Components/Register";
import EmployeeDashboard from "./assets/Components/EmployeeDashborad";



function App() {
  return (
      <Routes>
       
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Welcome />} />
        <Route path="*" element={<WelcomeMenu />} />
         <Route path="/dashbord" element={<EmployeeDashboard />} />
      </Routes>
  );
}

export default App;
