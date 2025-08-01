import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Footer from "../components/footer/Footer";

const RootLayout: React.FC = () => {

  return (
    <>
      {/* <Navbar /> */}
      <main className=" sm:px-5 lg:px-10 xl:px-20">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </>
  );
};

export default RootLayout;
