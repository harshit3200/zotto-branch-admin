import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import product1 from "../../../assets/product1.png";
import { FaPlus } from "react-icons/fa";
import PagePath from "../../../components/PagePath";

const ProductList = () => {
  const [rows, setRows] = useState([
    {
      id: 1,
      productName: "Whisper ",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      id: 2,
      productName: "Whisper ",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 3,
      productName: "Whisper ",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      id: 4,
      productName: "Whisper ",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      id: 5,
      productName: "Whisper ",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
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

  const [isOpen, setIsOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select Branch");
  const branches = [
    "Supply Wing1 ",
    "Supply Wing2",
    "Supply Wing3",
    "Supply Wing4",
  ];

  const handleSelect = (branch) => {
    setSelectedBranch(branch);
    setIsOpen(false); // close accordion after selection
  };

  return (
    <div className="w-[100%] grid gap-6">
      {/* <div className="flex lg:flex lg:flex-row flex-col gap-30 p-2 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-2xl font-semibold ">Product List</h2>
        <div className="flex justify-between items-center my-2">
          <div className="flex gap-2 items-center"><label>Search:</label>
            <input
              type="text"
              placeholder=""
              className="border p-2 rounded"
              // value={searchTerm}
              // onChange={handleSearchTerm}
            />
          </div>
        </div>
      </div> */}

      <div className="flex bg-[#FFFFFF] lg:flex lg:flex-row flex-col  shadow-xs rounded-sm items-center ">
        <PagePath title="Product List" arrowhiddenClass="hidden" />

        <div className="flex items-center">
          <div className="ml-30 items-center">
            <label>Search:</label>
            <input
              type="text"
              placeholder=""
              className="border p-2 rounded"
              // value={searchQuery}
              // onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="min-h-screen flex flex-col gap-6 rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className=" w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden scrollbar-hide">
            <thead className="bg-[#FF6584] text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Brand</th>
                <th className="p-4">Available Product Quantity</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRows.map((customer, index) => (
                <tr className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] ">
                  <td className="p-4 text-center">0{index + 1}</td>
                  <td className="py-4">
                    <div className="flex justify-center items-center gap-4 ">
                      <img
                        src={product1}
                        alt={customer.productName}
                        className="w-16 h-16 rounded"
                      />
                      <p>Whisper Ultra Soft</p>
                    </div>
                  </td>

                  <td className="p-4 text-center">{customer.productName}</td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-center">
                      {customer.availableProductQuantity}
                    </div>
                  </td>
                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <Link to="/products/view-product">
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
