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
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 bg-[#FFFAFB] flex-none">
        <PagePath2
          title="Product List"
          showSearch={true}
          searchTerm={search}
          handleSearchTerm={handleSearchTerm}
          showAddButton={false}
        />
      </div>
      <div className="bg-white gap-4 p-6 flex-1">
        <div className="min-h-auto border flex flex-col gap-6 overflow-x-auto lg:max-w-full">
          <div className="w-full max-h-[600px] overflow-auto scrollbar-hide">
            <table className="w-full overflow-hidden scrollbar-hide">
              <thead className="bg-rose-400 text-white">
                <tr>
                  <th className="w-[19%] py-5 px-14 text-left">SR.No</th>
                  <th className="w-[24%] py-5 px-14 text-center">
                    <div className="flex min-w-30 items-center gap-1 j">
                      Product Name{" "}
                      <LuArrowUpDown
                        className={`ml-2 cursor-pointer ${sortBy === "productName" ? "text-black" : ""
                          }`}
                        onClick={() => handleSort("productName")}
                      />
                    </div>
                  </th>
                  <th className="w-[24%] py-5 px-4 text-center">
                    <div className="flex min-w-30 items-center justify-center">
                      Brand{" "}
                      <LuArrowUpDown
                        className={`ml-2 cursor-pointer ${sortBy === "brand" ? "text-black" : ""
                          }`}
                        onClick={() => handleSort("brand")}
                      />
                    </div>
                  </th>
                  <th className="w-[19%] py-5 px-4 text-center">
                    Available Product Quantity
                  </th>
                  <th className="w-[19%] py-5 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-xl text-gray-700">
                      Loading...
                    </td>
                  </tr>
                ) : allProducts?.products?.length > 0 ? (
                  allProducts.products.map((product, index) => (
                    <tr key={product.id} className="odd:bg-[#FFFAFB] even:bg-white">
                      <td className="w-[19%] py-4 px-19 text-left font-[500]">
                        {(allProducts.currentPage - 1) * limit + (index + 1)}
                      </td>
                      <td className="w-[24%] py-4 px-4 font-[500]">
                        <div className="flex items-center justify-start gap-8">
                          <img
                            src={product.image || product1}
                            alt={product.productName}
                            className="w-16 h-16 rounded"
                          />
                          <p className="text-left">{product.productName}</p>
                        </div>
                      </td>
                      <td className="w-[19%] py-5 px-4 text-center font-[500]">
                        {product.brand}
                      </td>
                      <td className="w-[19%] py-5 px-4 text-center font-[500]">
                        <div className="flex items-center justify-center">
                          {product.availableProductQuantity > 0 ? (
                            <p className="text-center font-[500]">
                              {product.availableProductQuantity}
                            </p>
                          ) : (
                            <p className="text-red-500">Out of Stock</p>
                          )}
                        </div>
                      </td>
                      <td className="w-[19%] py-4 px-4 text-center font-[500]">
                        <Link to={`/products/view-product/${product.id}`}>
                          <button className="text-[#FF6584] hover:text-[#FF6586] flex justify-center items-center mx-auto">
                            <VscEye size={30} />
                          </button>
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-xl text-gray-700">
                      No data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {
          allProducts?.products?.length > 0 ? (
            <div className="flex justify-between items-center text-xl font-normal text-base text-[#262626] bg-white mt-5">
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
          ):(
            <div></div>
          )
        }
      </div>
    </div>
  );
};

export default ProductList;
