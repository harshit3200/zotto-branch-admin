import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";

//calander
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { MdOutlineCalendarToday } from "react-icons/md";

import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import product1 from "../../../assets/product1.png";
import { FaPlus } from "react-icons/fa";
import PagePath from "../../../components/PagePath";

const ProductList = () => {
  // input states
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select ");
  const branch = ["delivery1 ", "delivery2", "delivery3", "delivery4"];

  const handleSelectBrand = (brand) => {
    setSelectedBranch(brand);
    setIsBranchOpen(false);
  };

  // calander
  const [selectedDate, setSelectedDate] = useState(null);

  const [rows, setRows] = useState([
    {
      id: 1,
      customerInfo: `Brooklyn Simmons +919876543210 example@gmail.com Address: 2715 Ash Dr. San Jose, South Dakota 83475`,
      productName: "Whisper ultra Soft ",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
      orderStatus: "Delivered",
    },
    {
      id: 2,
      customerInfo: `Brooklyn Simmons +919876543210 example@gmail.com Address: 2715 Ash Dr. San Jose, South Dakota 83475`,
      productName: "Whisper ultra Soft ",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      orderStatus: "In Process",
    },
    {
      id: 3,
      customerInfo: `Brooklyn Simmons +919876543210 example@gmail.com Address: 2715 Ash Dr. San Jose, South Dakota 83475`,
      productName: "Whisper ultra Soft ",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
      orderStatus: "Cancelled",
    },
    {
      id: 4,
      customerInfo: `Brooklyn Simmons +919876543210 example@gmail.com Address: 2715 Ash Dr. San Jose, South Dakota 83475`,
      productName: "Whisper ultra Soft ",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      orderStatus: "Delivered",
    },
    {
      id: 5,
      customerInfo: `Brooklyn Simmons +919876543210 example@gmail.com Address: 2715 Ash Dr. San Jose, South Dakota 83475`,
      productName: "Whisper ultra Soft ",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
      orderStatus: "Delivered",
    },
  ]);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const filteredRows = rows.filter((row) =>
    row.productName.toLowerCase().includes(search.toLowerCase())
  );
  const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );
  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="w-[100%] grid gap-6">
      {/* <div className="flex lg:flex lg:flex-row flex-col gap-30 p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-2xl font-semibold ">Order Reveive</h2>
      </div> */}

      <PagePath title="Order Receive" arrowhiddenClass="hidden" />
      
      <div className="bg-white p-6 flex flex-col gap-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="py-3 px-4 border-zinc-400 rounded-lg w-full justify-between max-h-[500px] flex md:max-w-150 sm:w-max-100 lg:max-w-full">
          <div className="flex">
            <h2 className="text-lg font-semibold min-w-35 flex items-center">
              Order Status
            </h2>
            <div className="border w-full rounded-md border-zinc-200 bg-white relative">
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
                  {branch.map((branch) => (
                    <p
                      key={branch}
                      className="hover:text-blue-600 cursor-pointer text-left"
                      onClick={() => handleSelectBrand(branch)}
                    >
                      {branch}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex">
            <h2 className="text-lg font-semibold min-w-35 flex items-center">
              Date wise Order
            </h2>
            <div className="relative w-full max-w-xs">
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                placeholderText="Select a date"
                dateFormat="MMMM d, yyyy"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
              />
              <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-500">
                <MdOutlineCalendarToday />
              </span>
            </div>
          </div>
          <div>
            <button className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-20 items-center gap-2 hover:bg-[#FF7698] my-4 lg:my-0">
              Search
            </button>
          </div>
        </div>
        <div className=" w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden scrollbar-hide">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4 w-[20%]">Customer Info</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Order Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRows.map((customer, index) => (
                <tr className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] ">
                  <td className="p-4 text-center">0{index + 1}</td>
                  <td className="p-4 text-left">{customer.customerInfo}</td>

                  <td className="py-4">
                    <div className="flex justify-center items-center gap-4 ">
                      <img
                        src={product1}
                        alt={customer.productName}
                        className="w-16 h-16 rounded"
                      />
                      <p>{customer.productName}</p>
                    </div>
                  </td>

                  <td
                    className={`py-4 px-2 max-md:text-xs break-words font-medium ${
                      customer.orderStatus === "Delivered"
                        ? "text-green-600"
                        : customer.orderStatus === "In Process"
                        ? "text-yellow-500"
                        : customer.orderStatus === "Cancelled"
                        ? "text-red-600"
                        : "text-black" // default for "In Process" or others
                    }`}
                  >
                    {customer.orderStatus}
                  </td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3 h-35">
                    <Link to="/orderreceive/vieworder">
                      <button className="text-[#FF6584] cursor-pointer hover:text-[#FF6586]">
                        <VscEye />
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center text-xl text-gray-700">
          <span>
            Showing{" "}
            {Math.min((page - 1) * rowsPerPage + 1, filteredRows.length)} to{" "}
            {Math.min(page * rowsPerPage, filteredRows.length)} of{" "}
            {filteredRows.length} entries
          </span>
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
      </div>
    </div>
  );
};

export default ProductList;
