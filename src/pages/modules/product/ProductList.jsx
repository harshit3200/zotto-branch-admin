import React, { useState } from "react";
import { Link } from "react-router-dom";

import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye,} from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import product1 from '../../../assets/product1.png';
import PagePath2 from "../../../components/PagePath2";


const ProductList = () => {
  const [rows] = useState([
    {
      id: 1,
      productName: "Whisper",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      id: 2,
      productName: "Whisper",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 3,
      productName: "Whisper",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      id: 4,
      productName: "Whisper",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      id: 5,
      productName: "Whisper",
      availableProductQuantity: "9064",
      address: "4517 Washington Ave. Manchester, Kentucky 39495",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
  ]);


    const [page, setPage] = useState(1);
       const [search, setSearch] = useState("");
        const [rowsPerPage, setRowsPerPage] = useState(10);
        const [searchTerm, setSearchTerm] = useState("");
        const filteredRows = rows.filter((row) =>
      row.productName.toLowerCase().includes(search.toLowerCase())
    );
     const paginatedRows = filteredRows.slice((page - 1) * rowsPerPage, page * rowsPerPage);
      const totalPages = Math.ceil(filteredRows.length / rowsPerPage);


  const filteredRows = rows.filter((row) =>
    row.productName.toLowerCase().includes(search.toLowerCase())
  );

  const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

    const handleSelect = (branch) => {
      setSelectedBranch(branch);
      setIsOpen(false); // close accordion after selection
    };

    const handleSearchTerm = (e) => {
      setSearchTerm(e.target.value);
      // optionally: do filtering or API calls here
    };
  
    

  return (
    <div className="w-[100%]">
     <PagePath2
        title="Product List"
        showSearch={true}
        searchTerm={searchTerm}
        handleSearchTerm={handleSearchTerm}
        addButtonLink="/products/addProduct"
        addButtonText="Add "
      />


        {/* Table */}
        <div className="min-h-auto border flex flex-col gap-6 overflow-x-auto lg:max-w-full">
          <div className="w-full max-h-[599px] overflow-auto scrollbar-hide">
            <table className="w-full min-h-screen overflow-hidden scrollbar-hide">
              <thead className="bg-[#FF95AA] text-white">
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
                  <tr
                    key={customer.id}
                    className="odd:bg-[#FFFAFB] even:bg-white"
                  >
                    <td className="p-4 text-center">0{index + 1}</td>
                    <td className="py-4">
                      <div className="flex justify-center items-center gap-4">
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
                    <td className="p-4 text-center">
                      <Link to="/products/view-product">
                        <button className="text-[#FF6584] hover:text-[#FF6586] flex justify-center items-center mx-auto">
                          <VscEye size={20} />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center text-xl text-gray-700 bg-white">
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
