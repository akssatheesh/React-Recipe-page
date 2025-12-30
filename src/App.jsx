import React from "react";
import "./App.css";
import Poster from "./Poster";
import Description from "./Description";
import Ingredients from "./Ingredients";
import Instructions from "./Instructions";
import Nutrition from "./Nutrition";

const App = () => {
  return (
    <div id="recipe-container">
      <Poster />
      <Description />
      <Ingredients />
      <Instructions />
      <Nutrition />
    </div>
  );
};

export default App;
