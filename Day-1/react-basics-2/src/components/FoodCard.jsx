import "../App.css";

const FoodCard = ({ imageUrl, name, category, price, city, quantity }) => {
  return (
    <div className="food-card">
      <div className="image-container">
        <img src={imageUrl} alt={name} className="food-image" />
        <span className="category">{category}</span>
      </div>

      <div className="food-info">
        <div className="food-header">
          <h1 className="food-name">{name}</h1>
          <span className="food-price">{price}</span>
        </div>

        <div className="food-details">
          <span className="city">{city}</span>
          <span className="quantity">Stock: {quantity}</span>
        </div>

        <button className="order-btn">Add to Cart</button>
      </div>
    </div>
  );
};

export default FoodCard;
