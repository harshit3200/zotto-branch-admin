import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { MdOutlineKeyboardArrowUp, MdOutlineCalendarToday } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";


import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


import { VscEye } from "react-icons/vsc";

import PagePath from "../../../components/PagePath";

const ProductList = () => {


  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select");
  const [selectedDate, setSelectedDate] = useState(null);
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(4);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const branch = ["Delivered", "In Process", "Cancelled"];

  const handleSelectBranch = (branch) => {
    setSelectedBranch(branch);
    setIsBranchOpen(false);
  };

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const formattedDate = selectedDate
        ? selectedDate.toISOString().split("T")[0]
        : "";

      
      const params = {
        page,
        limit: rowsPerPage,
        sortOrder: "asc",
        search: formattedDate,
      };
      if (selectedBranch !== "Select") {
        params.status = selectedBranch;
      }

      const response = await axios.get(
        "https://womens-care-be.onrender.com/api/order/getAllOrders",
        { params }
      );

      const data = response.data;
      const orders = data.orders || data.data || [];

      setRows(orders);

      const totalCount = data.total || data.count || orders.length;
      setTotalPages(Math.ceil(totalCount / rowsPerPage));
    } catch (err) {
      setError("Failed to fetch orders. Please try again." +err.message) ;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    
  }, [page, selectedBranch, selectedDate]);

  const handleSearch = () => {
    setPage(1); 
  };

  const handleClearFilters = () => {
    setSelectedBranch("Select");
    setSelectedDate(null);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="w-full grid gap-6">
      <PagePath title="Order Receive" arrowhiddenClass="hidden" />
      <PagePath text="Order Receive" />

      <div className="bg-white p-6 flex flex-col gap-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full">
       
        <div className="py-3 px-4 border border-[#C0C0C0] rounded-lg w-full justify-between max-h-[500px] flex flex-wrap gap-4">
          
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">Order Status</h2>
            <div className="border rounded-md border-zinc-200 bg-white relative">
              <button
                onClick={() => setIsBranchOpen(!isBranchOpen)}
                className="w-full px-4 py-2 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {selectedBranch}
                <span className="text-lg">
                  {isBranchOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {/* Dropdown */}
              {isBranchOpen && (
                <div className="absolute left-0 top-full z-50 w-full px-4 py-2 border-t text-gray-700 bg-white shadow-lg rounded-b-md space-y-2">
                  {branch.map((branchItem) => (
                    <p
                      key={branchItem}
                      className="hover:text-blue-600 cursor-pointer text-left"
                      onClick={() => handleSelectBranch(branchItem)}
                    >
                      {branchItem}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">Order Date</h2>
            <div className="relative w-full max-w-xs ">
              
              <DatePicker
              
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                placeholderText="  Select a date"
                dateFormat="  yyyy-MM-dd"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
                isClearable
              />
              <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-500">
                <MdOutlineCalendarToday />
              </span>
            </div>
          </div>

          
          <div className="flex items-center gap-2">
            <button
              onClick={handleSearch}
              className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-20 items-center gap-2 hover:bg-[#FF7698]"
            >
              Search
            </button>
            <button
              onClick={handleClearFilters}
               className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-20 items-center gap-2 hover:bg-[#FF7698]"
            >
              Clear Filters
            </button>
          </div>
        </div>

        
        {loading ? (
          <div className="text-center text-xl text-gray-600 py-10">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-600 font-medium">{error}</div>
        ) : (
          <>
            <div className="w-full max-h-[500px] overflow-auto border border-[#262626] scrollbar-hide">
              <table className="w-full min-h-screen overflow-hidden scrollbar-hide">
                <thead className="bg-[#FF95AA] text-white">
                  <tr>
                    <th className="p-4">SR.No</th>
                    <th className="p-4 w-[20%]">Order Date</th>
                    <th className="p-4">Order Id</th>
                    <th className="p-4">Order Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center p-6 text-gray-500">
                        No orders found.
                      </td>
                    </tr>
                  ) : (
                    rows.map((order, index) => (
                      <tr
                        key={order._id || index}
                        className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                      >
                        <td className="p-4 text-center">
                          0{(page - 1) * rowsPerPage + index + 1}
                        </td>
                        <td className="p-4">
                          {order.orderDate
                            ? new Date(order.orderDate).toLocaleDateString()
                            : order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td className="py-4 text-center">{order.orderId || order._id}</td>
                        <td
                          className={`py-4 px-2 break-words font-medium text-center ${
                            order.orderStatus === "Delivered"
                              ? "text-green-600"
                              : order.orderStatus === "In Process"
                              ? "text-yellow-500"
                              : order.orderStatus === "Cancelled"
                              ? "text-red-600"
                              : "text-black"
                          }`}
                        >
                          {order.orderStatus}
                        </td>
                        <td className="p-17 flex justify-center items-center ">
                          <Link to={`/orderreceive/vieworder`}>
                            <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                              <VscEye />
                            </button>
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

           
            <span className="text-[#FF6584]">
                Page {page} of {totalPages} | Showing{" "}
                
                 {rows.length} entries
              </span>
            <div className="flex justify-between items-center text-xl text-gray-700 mt-4">
              
              <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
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
                    className={`p-2 border rounded-lg ${
                      page === idx + 1 ? "bg-[#FF6584] text-white" : ""
                    } w-[40px]`}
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
          </>
        )}
      </div>
    </div>
  );
};

export default ProductList;
