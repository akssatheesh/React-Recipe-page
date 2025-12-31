import React from "react";

const Nutrition = () => {
  const nutrients = [
    {
      name: `Calories`,
      amount: `277Kcal`,
    },
    {
      name: `Carbs`,
      amount: `0g`,
    },
    {
      name: `Protein`,
      amount: `20g`,
    },
    {
      name: `Fat`,
      amount: `22g`,
    },
  ];

  return (
    <section className="sections">
      <h2>Nutrition</h2>
      <p>
        The table below shows nutritional values per serving without the
        additional fillings.
      </p>
      <table id="nutrients">
        <tbody>
          {nutrients.map((nutrient, index) => {
            return (
              <tr key={index}>
                <td className="items">{nutrient.name}</td>
                <td className="grams">{nutrient.amount}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
};

export default Nutrition;
