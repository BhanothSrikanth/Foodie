import RecipeItem from '../RecipeItem'
import './index.css'

const nonVegRecipes = [
  { id: 1, title: "Chicken Biryani", description: "A flavorful Indian rice dish cooked with marinated chicken and aromatic spices." },
  { id: 2, title: "Grilled Chicken", description: "Tender chicken grilled to perfection with a smoky flavor and herbs." },
  { id: 3, title: "Fish Curry", description: "Spicy and tangy fish curry made with coconut milk and traditional spices." },
  { id: 4, title: "Prawn Masala", description: "Juicy prawns cooked in a rich tomato and onion masala." },
  { id: 5, title: "Mutton Kebab", description: "Marinated mutton pieces grilled to perfection with aromatic spices." },
  { id: 6, title: "Chicken Burger", description: "Juicy grilled chicken patty with fresh veggies and sauces inside a soft bun." },
  { id: 7, title: "Butter Chicken", description: "Creamy tomato-based chicken curry, mildly spiced and rich in flavor." },
  { id: 8, title: "Tandoori Chicken", description: "Chicken marinated in yogurt and spices, roasted in a tandoor for a smoky taste." },
  { id: 9, title: "Egg Curry", description: "Hard-boiled eggs simmered in a spiced onion-tomato gravy." },
  { id: 10, title: "Fish Fry", description: "Crispy fried fish seasoned with aromatic spices and herbs." },
];


const Recipes = () => {
  return (
    <div style={{ padding: "20px" }} className="recipe-container">
      <h1>Recipes</h1>
      <p>Explore our delicious recipes!</p>
      <ul className="recipe-list">
        {
            nonVegRecipes.map(item => (
                <RecipeItem recipeDetails={item}  />
            ))
        }
      </ul>
    </div>
  );
};

export default Recipes;
