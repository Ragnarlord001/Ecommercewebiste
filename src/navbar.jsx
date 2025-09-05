import React from "react";
const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-primary ">
        <div className="container-fluid">
          <a className="navbar-brand fs-3" href="#">
            <img src="logo192.png" style={{ width: "40px" }} />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active fs-5" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fs-5" href="#">
                  Products
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fs-5" href="">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fs-5" href="">
                  Colletion
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
