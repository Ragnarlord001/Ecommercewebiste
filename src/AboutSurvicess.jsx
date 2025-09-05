import React from "react";

const Survices = () => {
  return (
    <>
      <div className="title">
        <h2 className=" lol  text-center mb-4" style={{ fontSize: "45px" }}>
          My opinion about BMW{" "}
        </h2>
      </div>
      <div className="contaner">
        <div className="pops row col-md-11">
          <div className=" survice col-md-6 text-justify">
            <div
              className="contaner-title text-center bg-light text-primary"
              style={{ fontSize: "35px" }}
            >
              My feavrate car
            </div>
            <div className="text " style={{ fontSize: "20px" }}>
              The BMW 7 Series is my favorite car because it’s the perfect mix
              of luxury and power. I love its bold design, classy look, and the
              comfort it offers inside. The advanced technology, smooth drive,
              and powerful engine make it stand out from other cars. It’s not
              just a vehicle; it feels like a luxury experience on wheels. For
              me, the BMW 7 Series represents style, innovation, and the dream
              of owning something truly premium.
            </div>
          </div>
          <div className="survice col-md-6 text-center">
            <img src="imgs/bmw7.png" style={{ width: "400px" }} id="Acar" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Survices;
