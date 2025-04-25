import React, { useState } from "react";
import LeftArrow from "../../../assets/LeftArrow.svg";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import PagePath from "../../../components/PagePath";

const SeeAll = () => {
  const navigate = useNavigate();

  const [rows] = useState([
    {
      id: "01",
      date: "12/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 2,
      price: 60,
      totalPrice: "₹120 (Online)",
      deliveryAddress: "123 Main St, Delhi",
    },
    {
      id: "02",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 3,
      price: 60,
      totalPrice: "₹180 (Cash)",
      deliveryAddress: "456 Park Avenue, Mumbai",
    },
    {
      id: "03",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 1,
      price: 60,
      totalPrice: "₹60 (Cash)",
      deliveryAddress: "789 Residency Road, Bangalore",
    },
    {
      id: "04",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 4,
      price: 60,
      totalPrice: "₹240 (Cash)",
      deliveryAddress: "22 Model Town, Chandigarh",
    },
    {
      id: "05",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 5,
      price: 60,
      totalPrice: "₹300 (Cash)",
      deliveryAddress: "9 Civil Lines, Jaipur",
    },
  ]);

  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);

  const totalPages = Math.ceil(rows.length / rowsPerPage);

  const paginatedRows = rows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="w-full">
      <div className="bg-[#FFFFFF] gap-4 text-[#262626] font-semibold">
        <div className="mx-auto bg-[#FFFAFB]">
          <PagePath
            to="/deliveryBoy/viewDetailInfo"
            title="View Delivery Boy Info"
          />

          <div className="flex mt-6 justify-center lg:flex-row flex-col px-4 bg-white shadow-xs rounded-sm items-center">
            <div className="relative flex flex-col lg:flex-row gap-8 items-center">
              <div className="relative">
                <h2 className="text-md text-start font-semibold my-2">Date wise Order</h2>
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
        </div>

        <div className="my-5 mx-4">
          <div className="overflow-x-auto">
            <h2 className="text-md text-start font-semibold my-2">Delivery Details</h2>
            <table className="min-w-full rounded-lg border">
              <thead className="text-md">
                <tr className="bg-[#EEEEEE]">
                  <th className="py-3 px-4 text-center">SL.No</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-4 text-center">Product Name</th>
                  <th className="py-3 px-4 text-center">Quantity</th>
                  <th className="py-3 px-4 text-center">Price</th>
                  <th className="py-3 px-4 text-center">Total Price</th>
                  <th className="py-3 px-4 text-center">Delivery Address</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRows.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-sm"
                  >
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.id}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.date}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.product}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      ₹{item.price}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.totalPrice}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.deliveryAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center text-md text-gray-700 mt-10 lg:mt-28">
          <span>
            Showing {Math.min((page - 1) * rowsPerPage + 1, rows.length)} to{" "}
            {Math.min(page * rowsPerPage, rows.length)} of {rows.length} entries
          </span>
          <div className="flex flex-wrap gap-2 text-[#FF6584] text-md">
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
                className={`p-2 border rounded-lg w-[40px] ${
                  page === idx + 1
                    ? "bg-[#FF6584] text-white"
                    : "text-[#FF6584]"
                }`}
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
