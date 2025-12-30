import React from "react";

const Nutrition = () => {
  return (
    <section className="sections">
      <h2>Nutrition</h2>
      <p>
        The table below shows nutritional values per serving without the
        additional fillings.
      </p>
      <table id="nutrients">
        <tr>
          <td className="items">Calories</td>
          <td className="grams">277kcal</td>
        </tr>
        <tr>
          <td className="items">Carbs</td>
          <td className="grams">0g</td>
        </tr>
        <tr>
          <td className="items">Protein</td>
          <td className="grams">20g</td>
        </tr>
        <tr>
          <td className="items">Fat</td>
          <td className="grams">22g</td>
        </tr>
      </table>
    </section>
  );
};

export default Nutrition;
