import React from "react";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "BMW M7 Compitation",
      price: "₹1.87 crore",
      img: "/imgs/bmw7card.png",
    },
    {
      id: 2,
      name: "Mustang",
      price: "₹ 1.17 crore",
      img: "/imgs/mustang.png",
    },
    {
      id: 3,
      name: "Porsche",
      price: "₹2.47 crore",
      img: "/imgs/porsche.png",
    },
    {
      id: 4,
      name: "Bugati-viron",
      price: "₹1.22 crore",
      img: "/imgs/a.jpg",
    },
  ];

  return (
    <div className="container mt-4 ">
      <h2 className=" lol text-center mb-4 " style={{ fontSize: "55px" }}>
        Our Car Colletion{" "}
      </h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-lg-3 col-md-6 mb-4" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.img}
                className="img-fluid"
                style={{ height: "300px", objectFit: "contaiin" }}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">{product.price}</p>
                <button className="btn btn-primary me-2 col-sm-12 m-1">
                  I want it
                </button>
                <button className="btn btn-success col-sm-12 m-1">
                  I have it
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
