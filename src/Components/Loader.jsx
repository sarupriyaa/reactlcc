import React from "react";
import { PacmanLoader, RingLoader } from "react-spinners";

const Loader = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "50px",
       // transform: "scale(1.5)",
      }}
    >
      <RingLoader />
      {/* <PacmanLoader/> */}
    </div>
  );
};

export default Loader;
