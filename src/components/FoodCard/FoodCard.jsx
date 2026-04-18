import Image from "next/image";

const FoodCard = ({ food }) => {
  return (
    <div className="card bg-black text-white shadow-sm pt-3">
      <figure>
        <Image
          src="https://static.independent.co.uk/s3fs-public/thumbnails/image/2018/01/12/12/healthy-avo-food.jpg"
          alt="foods"
          width={200}
          height={200}
          className="rounded-md mt-4"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{food.dish_name}</h2>
        <div className="flex justify-between items-center gap-5">
            <span className="font-bold text-2xl">৳{food.price}</span>
            <span>⭐{food.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
