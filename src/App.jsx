import React from "react";
import Navbar from "./navbar";
import Product from "./Products";
import Footer from "./Footer";
import Contact from "./Contact";
export default class Apps extends React.Component {
  render() {
    return (
      <>
        <Navbar />
        <Product />

        <Contact />
        <Footer />
      </>
    );
  }
}
