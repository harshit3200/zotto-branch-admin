import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { VscEye } from "react-icons/vsc";
import PagePath from "../../../components/PagePath"

const Payments = () => {
  const navigate=useNavigate()
  const [rows, setRows] = useState([
    {
      id: '01',
      date: "12/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "John Doe",
      status: "Paid",
      paymentMode: "UPI", 
    },
    {
      id: '02',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Suraj Kumar",
      status: "Paid",
      paymentMode: "Cash on Delivery", 
    },
    {
      id: '03',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Rahul Sharma",
      status: "Not Paid",
      paymentMode: "Cash on Delivery", 
    },
    {
      id: '04',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Aditya Singh",
      status: "Paid",
      paymentMode: "Cash on Delivery", 
    },
    {
      id: '05',
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      delBoy: "Jane Smith",
      status: "Not Paid",
      paymentMode: "Cash on Delivery", 
    },
  ]);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedBranch, setSelectedBranch] = useState("Select");
  const [isOpen, setIsOpen] = useState(false);

  const branches = [
    "UPI",
    "Credit Card",
    "Debit Card",
    "Net Banking",
    "Wallet",
    "Cash on Delivery",
  ];

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false);
  };

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  // Filter rows based on date and selected payment mode
  const filteredRows = rows.filter((row) => {
    const matchesDate = row.date.includes(search);
    const matchesPayment =
      selectedBranch === "Select" || row.paymentMode === selectedBranch;
    return matchesDate && matchesPayment;
  });

  const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

  return (

    <div className="w-full text-start">
       <PagePath text="Payment" />
      <div className="bg-white my-3 gap-4 text-gray-600 font-semibold p-5">
        {/* <h1 className="text-2xl font-semibold">Payments</h1> */}

   
        <div className="mx-auto mt-3 bg-white">
          <div className="flex lg:flex-row flex-col justify-between px-1 py-2 bg-white shadow-xs rounded-sm items-center">
            <div className="relative w-[48%]">
              <h2 className="text-lg font-semibold mb-1">Select Payment Mode</h2>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-120 px-4 py-4 text-left font-semibold border rounded-md border-gray-300 text-gray-800 flex justify-between items-center relative"
              >
                {selectedBranch}
                <span className="text-lg">
                  {isOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>

                {isOpen && (
                  <div className="px-4 py-2 border-t text-gray-700 space-y-2 absolute bg-white rounded-md z-10 w-44 top-14 right-0">
                    {branches.map((branch) => (
                      <p
                        key={branch}
                        className="hover:text-blue-600 cursor-pointer"
                        onClick={() => handleSelect(branch)}
                      >
                        {branch}
                      </p>
                    ))}
                  </div>
                )}
              </button>
            </div>

            <div className="relative w-[48%]">
              <h2 className="text-lg font-semibold mb-1">
                Select Date to View Payments List
              </h2>
              <input
                type="date"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-120 px-4 py-4 border  rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#FF6584]"
              />
            </div>
          </div>
        </div>

        <div className="my-7 ml-1 ">
          <h3 className="text-lg font-semibold mb-2">Payment List</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full rounded-lg border">
              <thead className="text-lg">
                <tr className="bg-[#FF6584] text-white">
                  <th className="py-3 px-4 text-center">SL.No</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-4 text-center">Product Name</th>
                  <th className="py-3 px-4 text-center">Delivery Boy Name</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRows.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-md"
                  >
                    <td className="py-3 px-4 text-center font-[500]">{item.id}</td>
                    <td className="py-3 px-4 text-center font-[500]">{item.date}</td>
                    <td className="py-3 px-4 text-center font-[500]">{item.product}</td>
                    <td className="py-3 px-4 text-center font-[500]">{item.delBoy}</td>
                    <td className="py-3 px-4 text-center font-[500]">{item.status}</td>
                    <td className="py-3 px-4 text-center font-[500] flex items-center justify-center"> 
                      <Link to='/payments/viewPayment'>
                        <VscEye className="text-xl  text-[#FF6584] cursor-pointer" />                      
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination controls */}
        <div className="flex justify-between items-center text-xl text-gray-700 mt-10 lg:mt-28">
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
                className={`p-2 border rounded-lg ${page === idx + 1 ? "bg-[#FF6584] text-white" : ""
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

export default Payments;



