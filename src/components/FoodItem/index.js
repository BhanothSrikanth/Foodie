import "./index.css";

const FoodItem = (props) => {
  const { foodItemDetail } = props;
  const { title, imageUrl } = foodItemDetail;
  return (
    <li className="foodItem">
      <img src={imageUrl} alt={title} className="foodItem-image" />
      <h1>{title}</h1>
    </li>
  );
};

export default FoodItem;
