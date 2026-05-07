import FoodCard from "./components/FoodCard";
import foodImage from "./assets/image.png";
import Counter from "./components/Counter";
import Login from "./components/Login";
import Shopping from "./components/Shopping";
import { useEffect, useState } from "react";

const App = () => {
  let foodItems;
  const [products, setProducts] = useState([]);

  foodItems = [
    {
      name: "Pizza",
      category: "Fast Food",
      price: 250,
      quantity: 10,
      city: "Delhi",
      imageUrl: foodImage,
    },
    {
      name: "Burger",
      category: "Fast Food",
      price: 120,
      quantity: 15,
      city: "Mumbai",
      imageUrl: foodImage,
    },
    {
      name: "Biryani",
      category: "Main Course",
      price: 200,
      quantity: 8,
      city: "Hyderabad",
      imageUrl: foodImage,
    },
    {
      name: "Dosa",
      category: "South Indian",
      price: 80,
      quantity: 20,
      city: "Bangalore",
      imageUrl: foodImage,
    },
    {
      name: "Pasta",
      category: "Italian",
      price: 180,
      quantity: 12,
      city: "Pune",
      imageUrl: foodImage,
    },
    {
      name: "Chole Bhature",
      category: "North Indian",
      price: 100,
      quantity: 14,
      city: "Delhi",
      imageUrl: foodImage,
    },
    {
      name: "Paneer Tikka",
      category: "Starter",
      price: 220,
      quantity: 9,
      city: "Chandigarh",
      imageUrl: foodImage,
    },
    {
      name: "Fried Rice",
      category: "Chinese",
      price: 150,
      quantity: 11,
      city: "Kolkata",
      imageUrl: foodImage,
    },
    {
      name: "Ice Cream",
      category: "Dessert",
      price: 90,
      quantity: 25,
      city: "Jaipur",
      imageUrl: foodImage,
    },
    {
      name: "Samosa",
      category: "Snack",
      price: 20,
      quantity: 30,
      city: "Lucknow",
      imageUrl: foodImage,
    },
  ];

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => {
        setProducts(json);
        console.log(json);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      {/* <h1>Order Food </h1>
      <div className="food-list">
        {foodItems.map((item) => {
          return (
            <FoodCard
              key={item.name}
              imageUrl={item.imageUrl}
              name={item.name}
              category={item.category}
              price={item.price}
              city={item.city}
              quantity={item.quantity}
            />
          );
        })}
      </div> */}

      {/* <Counter /> */}

      {/* <Login /> */}

      {/* <Shopping /> */}

      <div className="food-list">
        {products.map((item) => {
          return (
            <FoodCard
              key={item.id}
              imageUrl={item.image}
              name={item.title}
              category={item.category}
              price={item.price}
              city={item.rating.rate}
              quantity={item.rating.count}
            />
          );
        })}
      </div>
    </>
  );
};

export default App;
