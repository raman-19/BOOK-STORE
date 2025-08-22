import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BookCard = ({ data, favourite }) => {
   if (!data) return null;
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    
  };
  const handlRemove = async () => {
    const response = await axios.put(
      "http://localhost:3000/api/v1/remove-book-from-favourite",
      {bookid:data._id,},
      { headers }
    );
    alert(response.data.message);
  };

  return (
    <div className="bg-zinc-800 rounded p-4 flex-col">
      <Link to={`/view-book-details/${data._id}`}>
        <div>
          <div className="bg-zinc-900 rounded flex items-center justify-center">
            <img src={data.url} alt="/" className="h-[25vh]" />
          </div>
          <h2 className="mt-4 text-xl  text-white font-semibold">
            {data.title}
          </h2>
          <p className="mt-2 text-zinc-400 font-semibold">By {data.author}</p>
          <p className="mt-2 text-zinc-200 font-semibold text-xl">
            ₹{data.price}
          </p>
        </div>
      </Link>
      {favourite && (
        <button
          className="bg-yellow-100 px-2 py-2 rounded border border-yellow-500 text-yellow-500  mt-4"
          onClick={handlRemove}
        >
          Remove from favourite
        </button>
      )}
    </div>
  );
};

export default BookCard;
