export default function Ingredients() {
  let ingredient = [
    "2-3 large eggs",
    "salt, to taste",
    "Pepper, to taste",
    "1 tablespoon of butter or oil",
    "Optional fillings: cheese, diced vegetables, cooked meats, herbs",
  ];

  return (
    <section className="sections">
      <h2>Ingredients</h2>
      <ul id="ingredients">
        {ingredient.map((item, index) => {
          return <li key={index}>{item}</li>;
        })}
        <hr />
      </ul>
    </section>
  );
}
