import React from "react";
import Navbar from "./navbar";
import Product from "./Products";
import Footer from "./Footer";
import Contact from "./Contact";
import Survices from "./AboutSurvicess";
import Mobile from "./Mobile";
export default class Apps extends React.Component {
  render() {
    return (
      <>
      
        <Navbar />
        <Product />
        <Mobile />

        <Survices />
        <Contact />
        <Footer />
      </>
    );
  }
}
