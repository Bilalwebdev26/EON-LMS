import React from "react";
import { Routes, Route } from "react-router";
import Home from "./componets/Home/Home";
import "./App.css";
import AllCourse from "./componets/Page/Therapy/AllCourse";
import TherapyLogin from "./componets/Page/Login/Login";
import AboutUs from "./componets/Page/About/About";
import TherapySignup from "./componets/Page/SignUp/SignUpPage";
import SignUp from "./componets/Page/SignUp/SignUp";
import TherapyDetailPage from "./componets/Page/Therapy/SubPage";
const App = () => {
  return (
    <div className="">
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/all"} element={<AllCourse />} />
        <Route path="/login" element={<TherapyLogin />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/therapy/single" element={<TherapyDetailPage />} />
        <Route path="/therapy/couple" element={<TherapyDetailPage />} />
        <Route path="/therapy/child" element={<TherapyDetailPage />} />
        <Route path="/therapy/family" element={<TherapyDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
