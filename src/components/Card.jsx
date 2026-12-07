function Card({ title, value }) {
  return (
    <div className="aspect-square flex flex-col items-center justify-center text-center bg-white p-5 rounded-lg shadow-sm border border-gray-100">
      <p className=" text-gray-500">
        {title}
        </p>
      <h2 className="text-4xl font-bold text-gray-800 mt-3">
        {value}
        </h2>
    </div>
  );
}

export default Card;