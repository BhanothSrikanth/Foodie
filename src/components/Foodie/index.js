import { Component } from "react";
import FoodItem from "../FoodItem";
import TabItem from "../TabItem";
import "./index.css";

const categories = [
  { id: "nonveg", name: "Non-Veg" },
  { id: "veg", name: "Veg" },
  { id: "breakfast", name: "Breakfast" },
  { id: "snacks", name: "Snacks" },
];

const foodItems = [
  // Non-Veg
  {
    id: 1,
    title: "Chicken Biryani",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/chicken-biryani-img.png",
    category: "Non-Veg",
  },
  {
    id: 2,
    title: "Grilled Chicken",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/grilled-chicken-img.png",
    category: "Non-Veg",
  },
  {
    id: 3,
    title: "Fish Curry",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/fish-curry-img.png",
    category: "Non-Veg",
  },
  {
    id: 4,
    title: "Prawn Masala",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/prawn-masala-img.png",
    category: "Non-Veg",
  },
  {
    id: 5,
    title: "Mutton Kebab",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/mutton-kebab-img.png",
    category: "Non-Veg",
  },
  {
    id: 6,
    title: "Chicken Burger",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/chicken-burger-img.png",
    category: "Non-Veg",
  },
  {
    id: 7,
    title: "Butter Chicken",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/butter-chicken-img.png",
    category: "Non-Veg",
  },
  {
    id: 8,
    title: "Tandoori Chicken",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/tandoori-chicken-img.png",
    category: "Non-Veg",
  },
  {
    id: 9,
    title: "Egg Curry",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/egg-curry-img.png",
    category: "Non-Veg",
  },
  {
    id: 10,
    title: "Fish Fry",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/fish-fry-img.png",
    category: "Non-Veg",
  },

  // Veg
  {
    id: 11,
    title: "Paneer Butter Masala",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/paneer-butter-masala-img.png",
    category: "Veg",
  },
  {
    id: 12,
    title: "Veg Pulao",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/veg-pulao-img.png",
    category: "Veg",
  },
  {
    id: 13,
    title: "Chole Bhature",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/chole-bhature-img.png",
    category: "Veg",
  },
  {
    id: 14,
    title: "Veg Burger",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/veggie-burger-img.png",
    category: "Veg",
  },
  {
    id: 15,
    title: "Masala Dosa",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/masala-dosa-img.png",
    category: "Veg",
  },
  {
    id: 16,
    title: "Palak Paneer",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/palak-paneer-img.png",
    category: "Veg",
  },
  {
    id: 17,
    title: "Vegetable Biryani",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/veg-biryani-img.png",
    category: "Veg",
  },
  {
    id: 18,
    title: "Rajma Chawal",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/rajma-chawal-img.png",
    category: "Veg",
  },
  {
    id: 19,
    title: "Aloo Paratha",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/aloo-paratha-img.png",
    category: "Veg",
  },
  {
    id: 20,
    title: "Dal Tadka",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/dal-tadka-img.png",
    category: "Veg",
  },

  // Breakfast
  {
    id: 21,
    title: "Idli Sambar",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/idli-sambar-img.png",
    category: "Breakfast",
  },
  {
    id: 22,
    title: "Pancakes",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/pancakes-img.png",
    category: "Breakfast",
  },
  {
    id: 23,
    title: "Omelette",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/omelette-img.png",
    category: "Breakfast",
  },
  {
    id: 24,
    title: "Poori Sabji",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/poori-sabji-img.png",
    category: "Breakfast",
  },
  {
    id: 25,
    title: "Bread Toast",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/bread-toast-img.png",
    category: "Breakfast",
  },
  {
    id: 26,
    title: "Upma",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/upma-img.png",
    category: "Breakfast",
  },
  {
    id: 27,
    title: "Cornflakes with Milk",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/cornflakes-img.png",
    category: "Breakfast",
  },
  {
    id: 28,
    title: "Poha",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/poha-img.png",
    category: "Breakfast",
  },
  {
    id: 29,
    title: "Sandwich",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/grilled-sandwich-img.png",
    category: "Breakfast",
  },
  {
    id: 30,
    title: "Fruit Salad",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/fruit-salad-img.png",
    category: "Breakfast",
  },

  // Snacks
  {
    id: 31,
    title: "French Fries",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/french-fries-img.png",
    category: "Snacks",
  },
  {
    id: 32,
    title: "Samosa",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/samosa-img.png",
    category: "Snacks",
  },
  {
    id: 33,
    title: "Pakora",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/pakora-img.png",
    category: "Snacks",
  },
  {
    id: 34,
    title: "Spring Rolls",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/spring-rolls-img.png",
    category: "Snacks",
  },
  {
    id: 35,
    title: "Momos",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/momos-img.png",
    category: "Snacks",
  },
  {
    id: 36,
    title: "Nachos",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/nachos-img.png",
    category: "Snacks",
  },
  {
    id: 37,
    title: "Onion Rings",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/onion-rings-img.png",
    category: "Snacks",
  },
  {
    id: 38,
    title: "Cutlet",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/cutlet-img.png",
    category: "Snacks",
  },
  {
    id: 39,
    title: "Popcorn",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/popcorn-img.png",
    category: "Snacks",
  },
  {
    id: 40,
    title: "Bhel Puri",
    imageUrl:
      "https://assets.ccbp.in/frontend/react-js/food-items/bhelpuri-img.png",
    category: "Snacks",
  },
];

class Foodie extends Component {
  state = {
    searchInput: "",
    activeCategory: "Snacks",
    initialList: foodItems,
  };

  getFilteredList = () => {
    const { activeCategory } = this.state;

    const filteredList = foodItems.filter(
      (food) => food.category.toLowerCase() === activeCategory.toLowerCase()
    );

    return filteredList;
  };

  onChangeSearchInput = (event) => {
    this.setState({ searchInput: event.target.value });
  };

  onClickTab = (name) => {
    this.setState({ activeCategory: name });
  };

  render() {
    const { searchInput } = this.state;
    const filteredList = this.getFilteredList();
    const searchList = filteredList.filter((item) =>
      item.title.toLowerCase().includes(searchInput.toLowerCase())
    );

    return (
      <div className="container">
        <div className="lower-container">
          <h1>Foodie</h1>
          <p>Welcome to foodie, we will cater to your cravings</p>
          <input
            type="search"
            value={searchInput}
            placeholder="Search"
            onChange={this.onChangeSearchInput}
          />
        </div>

        <ul className="tablist-container">
          {categories.map((tabItem) => (
            <TabItem
              key={tabItem.id}
              tabItemDetails={tabItem}
              onClickTab={this.onClickTab}
            />
          ))}
        </ul>

        <ul className="foodItem-list">
          {searchList.map((foodItem) => (
            <FoodItem key={foodItem.id} foodItemDetail={foodItem} />
          ))}
        </ul>
      </div>
    );
  }
}

export default Foodie;
