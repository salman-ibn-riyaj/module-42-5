'use client'
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const FilterCategory = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathName = usePathname(); 

    const handleFilter =(category)=>{
        const params = new URLSearchParams(searchParams);
        console.log(params);

        if(category){
            params.set('category', category);
        }else{
            params.delete('category');
        }

        router.push(`${pathName}?${params.toString()}`);
    }
    return (
        <div className="text-center my-5 font-bold text-purple-900">
            Filter foods by category: 
                <select onChange={(e)=>handleFilter(e.target.value)} className="ml-4" name="" id="">
                    <option value="">All</option>
                    <option value="dish">Dish</option>
                    <option value="burger">Burger</option>
                    <option value="beverage">Beverage</option>
                    <option value="biriyani">Biriyani</option>
                </select>
        </div>
    );
};

export default FilterCategory;