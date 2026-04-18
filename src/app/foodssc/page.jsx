import FilterCategory from "@/components/FilterFood/FilterCategory";
import FoodCard from "@/components/FoodCard/FoodCard";
import SearchFood from "@/components/SearchFood/SearchFood";

const getFoods = async(category='', search='')=> {
    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`);
    const data = await res.json();
    return data.data;

}
const FoodsSC = async({searchParams}) => {
    const sp = await searchParams;
    console.log(sp, 'sp');
    const foods = await getFoods(sp.category, sp.search);
    console.log(foods);
    return (
        <div>
           <h2 className="text-5xl font-bold text-fuchsia-500 text-center my-4">Delicious Foods From Server Components</h2>

           <div>
            <SearchFood></SearchFood>
            <FilterCategory></FilterCategory>
           </div>


           {
            foods.length === 0? <div className="text-4xl font-bold my-12 text-center">No foods founds</div> : <div className="grid grid-cols-1 md:grid-cols-3 gap-4 container mx-auto">
                {
                    foods.map(food => <FoodCard key={food.id} food={food}></FoodCard>)
                }
            </div>
           }
        </div>
    );
};

export default FoodsSC;