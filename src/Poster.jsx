import React from "react";
import poster from "./assets/images/image-omelette.jpeg";

const Poster = () => {
  return (
    <>
      <div id="poster-container">
        <img src={poster} alt="poster" />
      </div>
    </>
  );
};

export default Poster;
