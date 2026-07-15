import React from "react";
import Navbar from "./assets/components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route></Route>
      </Routes>
    </div>
  )
}

export default App;