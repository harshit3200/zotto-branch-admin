import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { LuArrowUpDown } from "react-icons/lu";
import { IoIosArrowDown } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { FaEdit } from "react-icons/fa";
import product1 from "../../../assets/product1.png";
import PagePath2 from "../../../components/PagePath2";
import useProduct from "../../../hooks/product/useProduct";
import Pagination from "../../../components/Pagination";

const ProductList = () => {
  const { fetchAllProducts, loading, allProducts } = useProduct();
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    fetchAllProducts(limit, page, search, sortBy, sortOrder);
  }, [limit, page, search, sortBy, sortOrder]);
  console.log("allProducts", allProducts);

  const onPageChange = (data) => {
    setPage(data);
    fetchAllProducts(limit, data, search, sortBy, sortOrder);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchAllProducts(data, page, search, sortBy, sortOrder);
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      // Toggle sort order if same column
      const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
      setSortOrder(newSortOrder);
      fetchAllProducts(limit, page, search, column, newSortOrder);
    } else {
      // Set new column and default to ascending
      setSortBy(column);
      setSortOrder("asc");
      fetchAllProducts(limit, page, search, column, "asc");
    }
  };

  const handleSearchTerm = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchAllProducts(limit, page, newSearch, sortBy, sortOrder);
  };

  return (
    <div className="w-[100%]">
      <PagePath2
        title="Product List"
        showSearch={true}
        searchTerm={search}
        handleSearchTerm={handleSearchTerm}
        showAddButton={false}
      />

      {/* Table */}
      <div className="min-h-auto border flex flex-col gap-6 overflow-x-auto lg:max-w-full">
        <div className="w-full max-h-[599px] overflow-auto scrollbar-hide">
          <table className="w-full min-h-[550px] overflow-hidden scrollbar-hide">
            <thead className="bg-rose-400 text-white">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="p-4">
                  <div className="flex items-center">
                    Product Name{" "}
                    <LuArrowUpDown
                      className={`ml-2 cursor-pointer ${
                        sortBy === "productName" ? "text-black" : ""
                      }`}
                      onClick={() => handleSort("productName")}
                    />
                  </div>
                </th>
                <th className="p-4">
                  <div className="flex items-center justify-center">
                    Brand{" "}
                    <LuArrowUpDown
                      className={`ml-2 cursor-pointer ${
                        sortBy === "brand" ? "text-black" : ""
                      }`}
                      onClick={() => handleSort("brand")}
                    />
                  </div>
                </th>
                <th className="p-4">Available Product Quantity</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {allProducts?.products?.map((product, index) => (
                <tr
                  key={product._id}
                  className="odd:bg-[#FFFAFB] even:bg-white"
                >
                  <td className="p-4 text-center">
                    {(allProducts?.currentPage - 1) * limit + (index + 1)}
                  </td>
                  <td className="p-4 ">
                    <div className="flex items-center gap-6">
                      <img
                        src={product.image || product1}
                        alt={product.productName}
                        className="w-16 h-16 rounded"
                      />
                      <p>{product.productName}</p>
                    </div>
                  </td>
                  <td className="p-4 text-center align-middle">{product.brand}</td>
                  <td className="p-4">
                    <div className="flex gap-2 justify-center">
                      {product.availableProductQuantity > 0 ? (
                        <p className="text-rose-400">
                          {product.availableProductQuantity}
                        </p>
                      ) : (
                        <p className="text-red-500">Out of Stock</p>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <Link to={`/products/view-product/${product._id}`}>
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
        <p className="whitespace-nowrap">
          {allProducts?.currentPage && allProducts?.totalProducts ? (
            <>
              Showing {(allProducts?.currentPage - 1) * limit + 1} to{" "}
              {Math.min(
                allProducts?.currentPage * limit,
                allProducts?.totalProducts
              )}{" "}
              of {allProducts?.totalProducts} Entries
            </>
          ) : (
            "N/A"
          )}
        </p>
        <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
          <Pagination
            currentPage={allProducts?.currentPage}
            totalPage={allProducts?.totalPages}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductList;
