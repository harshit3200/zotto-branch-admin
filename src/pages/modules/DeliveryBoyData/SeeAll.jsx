import React, { useState } from "react";
import PagePath from "../../../components/PagePath";

const SeeAll = () => {
  const [rows] = useState([
    { id: "01", date: "12/04/2025", product: "Whisper Ultra Soft", quantity: 2, price: 60, totalPrice: "₹120 (Online)", deliveryAddress: "123 Main St, Delhi" },
    { id: "02", date: "14/04/2025", product: "Whisper Ultra Soft", quantity: 3, price: 60, totalPrice: "₹180 (Cash)", deliveryAddress: "456 Park Avenue, Mumbai" },
    { id: "03", date: "14/04/2025", product: "Whisper Ultra Soft", quantity: 1, price: 60, totalPrice: "₹60 (Cash)", deliveryAddress: "789 Residency Road, Bangalore" },
    { id: "04", date: "14/04/2025", product: "Whisper Ultra Soft", quantity: 4, price: 60, totalPrice: "₹240 (Cash)", deliveryAddress: "22 Model Town, Chandigarh" },
    { id: "05", date: "14/04/2025", product: "Whisper Ultra Soft", quantity: 5, price: 60, totalPrice: "₹300 (Cash)", deliveryAddress: "9 Civil Lines, Jaipur" },
  ]);

  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const totalPages = Math.ceil(rows.length / rowsPerPage);

  const paginatedRows = rows.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="w-fulltext-[#262626] font-semibold">
      <PagePath to="/deliveryBoy/viewDetailInfo" title="View Delivery Boy Info" />

      <div className="bg-white mt-6 rounded-sm shadow-sm p-6">
        {/* Date wise Short  */}
        <div className="flex justify-center lg:flex-row flex-col px-4 bg-white rounded-sm items-center">
             <div className="relative flex flex-col lg:flex-row gap-8 items-center">
               <div className="relative">
                 <h2 className="text-md text-start font-semibold my-2">
                   Date wise Order
                 </h2>
                 <div className="flex gap-4">
                   <input
                     type="date"
                     className="w-full px-4 py-1 border rounded-md border-[#A09999] focus:outline-none focus:ring-2 focus:ring-[#FF6584]"
                   />
                   <input
                     type="date"
                     className="w-full px-4 py-1 border rounded-md border-[#A09999] focus:outline-none focus:ring-2 focus:ring-[#FF6584]"
                   />
                 </div>
               </div>
               <button className="px-4 py-2 bg-[#FF6584] text-white rounded-lg lg:mt-11">
                 Search
               </button>
             </div>
        </div>

        {/* Table  */}
        <div className="overflow-x-auto  mt-6">
          <h2 className="text-md text-start font-semibold my-2">Delivery Details</h2>
          <table className="min-w-full rounded-lg border">
            <thead className="text-md bg-[#EEEEEE]">
              <tr>
                {["SL.No", "Date", "Product Name", "Quantity", "Price", "Total Price", "Delivery Address"].map((header) => (
                  <th key={header} className="py-3 px-4 text-center">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedRows.map(({ id, date, product, quantity, price, totalPrice, deliveryAddress }) => (
                <tr key={id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-sm">
                  {[id, date, product, quantity, `₹${price}`, totalPrice, deliveryAddress].map((value, index) => (
                    <td key={index} className="py-3 px-4 text-center font-medium">{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center text-md text-gray-700 mt-10">
          <span>
            Showing {Math.min((page - 1) * rowsPerPage + 1, rows.length)} to {Math.min(page * rowsPerPage, rows.length)} of {rows.length} entries
          </span>
          <div className="flex gap-2 text-[#FF6584]">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 border border-[#FF6584] rounded-lg"
            >
              Previous
            </button>
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`p-2 border rounded-lg w-[40px] ${page === idx + 1 ? "bg-[#FF6584] text-white" : "text-[#FF6584]"}`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className="px-4 py-2 border border-[#FF6584] rounded-lg"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeeAll;
