'use client'
import FoodCard from "@/components/FoodCard/FoodCard";
import { useEffect, useState } from "react";

const FoodsCC = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchInp, setSearchInp] = useState('');
  const [searching, setSearching] = useState('');
  const [category, setCategory] = useState('');


  const fetchFoods = async(category='', search='') => {
    setLoading(true)

    // setFoods([
    //   {
    //     id: 1,
    //     name: "Chicken Biryani",
    //     category: "Lunch",
    //     price: 250,
    //     image: "chicken_biryani.jpg",
    //     rating: 4.8,
    //   },
    //   {
    //     id: 2,
    //     name: "Beef Burger",
    //     category: "Fast Food",
    //     price: 180,
    //     image: "beef_burger.jpg",
    //     rating: 4.5,
    //   },
    //   {
    //     id: 3,
    //     name: "Margherita Pizza",
    //     category: "Fast Food",
    //     price: 320,
    //     image: "pizza.jpg",
    //     rating: 4.6,
    //   },
    //   {
    //     id: 4,
    //     name: "Vegetable Soup",
    //     category: "Soup",
    //     price: 120,
    //     image: "veg_soup.jpg",
    //     rating: 4.2,
    //   },
    //   {
    //     id: 5,
    //     name: "Pasta Carbonara",
    //     category: "Dinner",
    //     price: 280,
    //     image: "pasta.jpg",
    //     rating: 4.7,
    //   },
    //   {
    //     id: 6,
    //     name: "Pancakes",
    //     category: "Breakfast",
    //     price: 150,
    //     image: "pancakes.jpg",
    //     rating: 4.4,
    //   },
    //   {
    //     id: 7,
    //     name: "Grilled Salmon",
    //     category: "Dinner",
    //     price: 450,
    //     image: "salmon.jpg",
    //     rating: 4.9,
    //   },
    //   {
    //     id: 8,
    //     name: "Caesar Salad",
    //     category: "Salad",
    //     price: 160,
    //     image: "caesar_salad.jpg",
    //     rating: 4.3,
    //   },
    //   {
    //     id: 9,
    //     name: "Mutton Curry",
    //     category: "Lunch",
    //     price: 350,
    //     image: "mutton_curry.jpg",
    //     rating: 4.7,
    //   },
    //   {
    //     id: 10,
    //     name: "French Toast",
    //     category: "Breakfast",
    //     price: 130,
    //     image: "french_toast.jpg",
    //     rating: 4.1,
    //   },
    //   {
    //     id: 11,
    //     name: "Chocolate Cake",
    //     category: "Dessert",
    //     price: 200,
    //     image: "choco_cake.jpg",
    //     rating: 4.8,
    //   },
    //   {
    //     id: 12,
    //     name: "Tomato Soup",
    //     category: "Soup",
    //     price: 110,
    //     image: "tomato_soup.jpg",
    //     rating: 4.0,
    //   },
    //   {
    //     id: 13,
    //     name: "Sushi Roll",
    //     category: "Dinner",
    //     price: 380,
    //     image: "sushi.jpg",
    //     rating: 4.6,
    //   },
    //   {
    //     id: 14,
    //     name: "Egg Fried Rice",
    //     category: "Lunch",
    //     price: 140,
    //     image: "fried_rice.jpg",
    //     rating: 4.3,
    //   },
    //   {
    //     id: 15,
    //     name: "Greek Salad",
    //     category: "Salad",
    //     price: 170,
    //     image: "greek_salad.jpg",
    //     rating: 4.4,
    //   },
    //   {
    //     id: 16,
    //     name: "Ice Cream Sundae",
    //     category: "Dessert",
    //     price: 190,
    //     image: "ice_cream.jpg",
    //     rating: 4.7,
    //   },
    //   {
    //     id: 17,
    //     name: "Tacos",
    //     category: "Fast Food",
    //     price: 160,
    //     image: "tacos.jpg",
    //     rating: 4.5,
    //   },
    //   {
    //     id: 18,
    //     name: "Omelette",
    //     category: "Breakfast",
    //     price: 100,
    //     image: "omelette.jpg",
    //     rating: 4.2,
    //   },
    // ]);

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`);

    const data = await res.json();
    console.log(data.data);
    setFoods(data.data)


    setLoading(false);
  };

  // const expectedFoods = foods.filter(food => food.dish_name.toLowerCase().includes(searchInp.toLowerCase()));
  // console.log(expectedFoods);

  const handleSearch=()=>{

    setSearching(searchInp);
  }

  console.log(searchInp);
  useEffect(()=>{
    fetchFoods(category, searching);
  },[searching,category]);


  const handleFilter = (e)=>{
    const value = (e.target.value);
    // const expectedFoods = foods.filter(food => food.category=== value);
    setCategory(value);
  }

  return (
    <div className="my-15">
      <h2 className="text-center font-bold text-5xl mb-5">
        Discover Delicious Foods
      </h2>

      <div className="flex justify-center items-center gap-4 bg-slate-200 p-1 rounded-md container mx-auto">
        <div>
          <input
            value={searchInp}
            onChange={e=>setSearchInp(e.target.value)}
            type="search"
            name=""
            id=""
            className="bg-cyan-200 p-2 rounded-md"
            placeholder="search foods"
          />
          <button onClick={handleSearch} className="btn bg-amber-500 text-white ml-4">Search</button>
        </div>
        <select onChange={handleFilter} className="p-2 rounded-md bg-fuchsia-300">
          <option value="">All Categories</option>
          <option value="dish">Dish</option>
          <option value="burger">Burger</option>
          <option value="biriyani">Biriyani</option>
          <option value="beverage">Beverage</option>
          
        </select>
      </div>

      {
        loading? <div>Loading...</div> : foods.length === 0? <div className="text-center text-4xl my-20">No Foods</div> : <div className="container mx-auto my-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {foods.map(food => <FoodCard key={food.id} food={food}></FoodCard>)}
        </div>
      }
    </div>
  );
};

export default FoodsCC;
