'use client'
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { useState } from "react";


const SearchFood = () => {
    const [searchInp, setSearchInp] = useState('');

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathName = usePathname();
    console.log(searchParams);

    const handleSearch = ()=>{

        const params = new URLSearchParams(searchParams);
        console.log(params);

        if(searchInp){
            params.set('search', searchInp);
        }else{
            params.delete('search');
        }

        router.push(`${pathName}?${params.toString()}`);


        console.log(searchInp);

    }
    return (
        <div className="text-center my-5">
            <input onChange={(e)=>setSearchInp(e.target.value)} className="p-2 rounded-md bg-purple-200" type="search" name="" id="" placeholder="Search by Dish name"/>
            
            <button onClick={handleSearch} className="btn btn-accent">Search</button>
        </div>
    );
};

export default SearchFood;