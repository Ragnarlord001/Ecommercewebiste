import React from "react";

const Products = () => {
  // product data (later you can fetch from API or props)
  const products = [
    {
      id: 1,
      name: "Bugati",
      price: "₹25,70,000",
      img: "/imgs/a.jpg",
    },
    {
      id: 2,
      name: "Marcedis",
      price: "₹22,55,000",
      img: "/imgs/b.jpg",
    },
    {
      id: 3,
      name: "BMW",
      price: "₹12,25,000",
      img: "/imgs/c.jpg",
    },
    {
      id: 4,
      name: "Bugati-viron",
      price: "₹54,45,000",
      img: "/imgs/d.jpg",
    },

    {
      id: 5,
      name: "Bugati",
      price: "₹25,70,000",
      img: "/imgs/a.jpg",
    },
    {
      id: 6,
      name: "Marcedis",
      price: "₹22,55,000",
      img: "/imgs/b.jpg",
    },
    {
      id: 7,
      name: "Vivo",
      price: "₹25,000",
      img: "/imgs/c.jpg",
    },
    {
      id: 8,
      name: "OnePlus",
      price: "₹45,000",
      img: "/imgs/d.jpg",
    },
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Our Products</h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-12 col-lg-4 col-md-6 mb-4" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.img} 
                className="img-fluid"
                alt={product.name}
                style={{height:"300px", objectFit:"contaiin"}}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">{product.price}</p>
                <button className="btn btn-primary me-2 col-sm-12 m-1">
                  Add to Cart
                </button>
                <button className="btn btn-success col-sm-12 m-1">
                  Buy Now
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
