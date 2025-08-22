// import React, { useEffect, useState } from "react";
// import axios from "axios";
// // import Loader from "../Loader/Loader";
// import {Link} from "react-router-dom"
// const UserOrderHistory = () => {
//   const [orderHistory, setOrderHistory] = useState();
//   const headers = {
//     id: localStorage.getItem("id"),
//     authorization: `Bearer ${localStorage.getItem("token")}`,
//   };
//   useEffect(() => {
//     const fetch = async () => {
//       try{
//       const response = await axios.get(
//         "http://localhost:3000/api/v1/get-order-history",
//         {headers}
//       );
      
//       setOrderHistory(response.data.data);
//       console.log(response.data.data)
//     }catch(err){
//       console.log(err);
//       setOrderHistory([]);
//     }
//     };
//     fetch();
//   }, []);
//   return(
//     <>
//       {!orderHistory && <div className="flex items-center justify-center h-[100%]"></div>}
//       {orderHistory && orderHistory.length === 0 && (
//         <div className="h-[80vh] p-4 text-zinc-100">
//           <div className="h-[100%] flex flex-col items-center justify-center">
//             <h1 className="text-5xl font-semibold text-zinc-500 mb-8">No Order History</h1>
//             <img src="https://mir-s3-cdn-cf.behance.net/project_modules/source/a3be1258142655.59f70a0604f55.gif"
//               alt=""
//               className="h-[20vh] mb-8"
//             />
//           </div>
//         </div>
//       )}
      

//       {orderHistory && orderHistory.length >0 && (
//         <div className="h-[100%] p-0 md:p-4 text-zinc-100">
//           <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
//             Your Order History
//           </h1>
//           <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2">
//             <div className="w-[3%]">
//               <h1 className="text-center">Sr.</h1>
//             </div>
//             <div className="w-[22%]">
//               <h1 className="">Books</h1>
//             </div>
//             <div className="w-[45%]">
//               <h1 className="">Descriptions</h1>
//             </div>
//             <div className="w-[9%]">
//               <h1 className="">Price</h1>
//             </div>
//             <div className="w-[16%]">
//               <h1 className="">Status</h1>
//             </div>
//             <div className="w-none ms:w-[5%] hidden md:block">
//               <h1 className="">Mode</h1>
//             </div>
//           </div>

//           console.log(order)
       
//         {orderHistory.map((items,i)=>(
          
//           <div className="bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer ">
//             <div className="w-[3%]">
//               <h1 className="text-center">{i+1}</h1>
//             </div>
//             <div className="w-[22%]">
//               <Link to={`/view-book-details/${items.book._id}`}
//               className="hover:text-blue-300">
//                 {items.book.title || "Book details.missing"}
//               </Link>
//             </div>
//             <div className="w-[45%]">
//               <h1 className="">{items.book.desc.slice(0,50)}...</h1>
//             </div>
//             <div className="w-[9%]">
//               <h1 className=""> {items.book.price}</h1>
//             </div>
//             <div className="w-[16%]">
//               <h1 className="font-semibold text-green-500">
//               {items.status === "Order placed" ? 
//               (<div className="text-yellow-500">{items.status}</div>):
//               items.status ==="Cancled" ? (
//                 <div className="text-red-500">{items.status}</div>
//               ) :(
//                 items.status
//               )}</h1>
//             </div>
//             <div className="w-none md:w-[5%] hidden md:block">
//               <h1 className="text-sm text-zinc-300">COD</h1>
//             </div>
//           </div>
//         ))}
//          </div>
//       )}
//     </>
//   )
// };

// export default UserOrderHistory;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const UserOrderHistory = () => {
  const [orderHistory, setOrderHistory] = useState();
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/v1/get-order-history",
          { headers }
        );
        setOrderHistory(response.data.data || []); // ensure it's always an array
        console.log(response.data.data);
      } catch (err) {
        console.log(err);
        setOrderHistory([]);
      }
    };
    fetch();
  }, []);

  return (
    <>
      {!orderHistory && <div className="flex items-center justify-center h-[100%]"></div>}

      {orderHistory && orderHistory.length === 0 && (
        <div className="h-[80vh] p-4 text-zinc-100">
          <div className="h-[100%] flex flex-col items-center justify-center">
            <h1 className="text-5xl font-semibold text-zinc-500 mb-8">No Order History</h1>
            <img
              src="https://mir-s3-cdn-cf.behance.net/project_modules/source/a3be1258142655.59f70a0604f55.gif"
              alt=""
              className="h-[20vh] mb-8"
            />
          </div>
        </div>
      )}

      {orderHistory && orderHistory.length > 0 && (
        <div className="h-[100%] p-0 md:p-4 text-zinc-100">
          <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
            Your Order History
          </h1>

          {/* Table Headers */}
          <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2">
            <div className="w-[3%]">
              <h1 className="text-center">Sr.</h1>
            </div>
            <div className="w-[22%]">
              <h1>Books</h1>
            </div>
            <div className="w-[45%]">
              <h1>Descriptions</h1>
            </div>
            <div className="w-[9%]">
              <h1>Price</h1>
            </div>
            <div className="w-[16%]">
              <h1>Status</h1>
            </div>
            <div className="w-none ms:w-[5%] hidden md:block">
              <h1>Mode</h1>
            </div>
          </div>

          {/* Order Rows */}
          {orderHistory.map((items, i) => {
            const book = items.book || {}; // fallback empty object

            return (
              <div
                key={items._id || i}
                className="bg-zinc-800 w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer"
              >
                <div className="w-[3%]">
                  <h1 className="text-center">{i + 1}</h1>
                </div>

                <div className="w-[22%]">
                  {book._id ? (
                    <Link
                      to={`/view-book-details/${book._id}`}
                      className="hover:text-blue-300"
                    >
                      {book.title || "Book title missing"}
                    </Link>
                  ) : (
                    <span className="text-red-400">Book not available</span>
                  )}
                </div>

                <div className="w-[45%]">
                  <h1>{book.desc ? `${book.desc.slice(0, 0)}...` : "No description"}</h1>
                </div>

                

                <div className="w-[16%]">
                  <h1 className="font-semibold">
                    {items.status === "Order placed" ? (
                      <div className="text-yellow-500">{items.status}</div>
                    ) : items.status === "Cancled" ? (
                      <div className="text-red-500">{items.status}</div>
                    ) : (
                      items.status
                    )}
                  </h1>
                </div>

                <div className="w-none md:w-[5%] hidden md:block">
                  <h1 className="text-sm text-zinc-300">COD</h1>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default UserOrderHistory;
