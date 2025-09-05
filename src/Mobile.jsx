import React from "react";
const Mobile = (props) => {
  const mobile = [
    {
      id: 1,
      name: "iphone-16-pro",
      img: "./imgs/iphone.png",
      price: "₹1,84,900",
      btn1: "I want it",
      btn2: "I have it",
    },
    {
      id: 2,
      name: "vivo x-fold",
      img: "./imgs/vivoxfold.png",
      price: "₹1,49,999",
      btn1: "I want it",
      btn2: "I have it",
    },
    {
      id: 3,
      name: "Oppo Find X8 Ultra",
      img: "./imgs/Oppoxultra.png",
      price: "1.2 lakh",
      btn1: "I want it",
      btn2: "I have it",
    },
    {
      id: 4,
      name: "Samsung – Galaxy Z Fold 7",
      img: "./imgs/s.png",
      price: "1.2 lakh",
      btn1: "I wnat it",
      btn2: "I have it",
    },
  ];
  return (
    <>
      <div className="container mt-4">
        <h2 className=" lol  text-center mb-4" style={{ fontSize: "45px" }}>
          Our Mobile Colletion{" "}
        </h2>

        <div className="row">
          {mobile.map((mobile) => (
            <div className="col-lg-3 col-md-6 mb-4" key={mobile.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={mobile.img}
                  className="img-fluid"
                  style={{ height: "300px", objectFit: "contaiin" }}
                />

                <div className="card-body text-center">
                  <div className="card-title">{mobile.name}</div>
                  <div className="card-price">{mobile.price}</div>

                  <button className="btn btn-primary col-sm-12 col-md-12 m-1">
                    {mobile.btn1}
                  </button>
                  <button className="btn btn-success col-sm-12 col-md-12 m-1">
                    {mobile.btn2}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
export default Mobile;
