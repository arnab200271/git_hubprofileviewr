import React from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";

import Header from "../Layout/Header";
import Home from "../Components/Home";

const Routing = () => {
  return (
    <div>
      <Router>
        <Header></Header>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </div>
  );
};

export default Routing;
