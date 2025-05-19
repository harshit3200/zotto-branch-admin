import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { VscEye } from "react-icons/vsc";
import product1 from "../../../assets/product1.png";
import PagePath from "../../../components/PagePath";
import useOrder from "../../../hooks/orderReceive/useOrder";
import Pagination from "../../../components/Pagination";

const ProductList = () => {
  const {
    fetchAllBranchOrders,
    loading,
    branchOrders,
  } = useOrder();

  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    fetchAllBranchOrders({ limit, page, search, sortBy, sortOrder });
  }, [limit, page, search, sortBy, sortOrder]);

  const onPageChange = (data) => {
    setPage(data);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    setPage(1);
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const handleSearchTerm = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const orders = branchOrders?.orders || [];
  const currentPage = branchOrders?.currentPage || 1;
  const totalProducts = branchOrders?.totalProducts || 0;
  const totalPages = branchOrders?.totalPages || 1;

  return (
    <div className="w-full">
      <PagePath text="Order Receive" />

      <div className="my-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Search by customer or product"
          value={search}
          onChange={handleSearchTerm}
          className="p-2 border rounded-md w-full max-w-sm"
        />
      </div>

      <div className="min-h-auto border flex flex-col gap-6 overflow-x-auto lg:max-w-full">
        <div className="w-full max-h-[599px] overflow-auto scrollbar-hide">
          <table className="w-full overflow-hidden scrollbar-hide">
            <thead className="bg-rose-400 text-white">
              <tr>
                <th className="w-[10%] py-5 px-4 text-left">SR.No</th>
                <th className="w-[25%] py-5 px-4 text-left cursor-pointer" onClick={() => handleSort("customer")}>
                  Customer Info
                </th>
                <th className="w-[30%] py-5 px-4 text-left cursor-pointer" onClick={() => handleSort("product")}>
                  Product Name
                </th>
                <th className="w-[15%] py-5 px-4 text-center">Order Status</th>
                <th className="w-[15%] py-5 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order, index) => (
                  <tr key={order._id || index} className="odd:bg-[#FFFAFB] even:bg-white">
                    <td className="py-4 px-4 text-left font-[500]">
                      {(currentPage - 1) * limit + index + 1}
                    </td>
                    <td className="py-4 px-4 font-[500]">
                      {order?.customerInfo?.name || "N/A"}
                    </td>
                    <td className="py-5 px-4 text-left font-[500] flex items-center gap-4">
                      <img
                        src={order?.products?.image || product1}
                        alt={order?.products?.name || "Product"}
                        className="w-14 h-14 rounded object-cover"
                      />
                      <span>{order?.products?.name || "N/A"}</span>
                    </td>
                    <td className="py-5 px-4 text-center font-[500]">
                      {order?.orderStatus || "Pending"}
                    </td>
                    <td className="py-4 px-4 text-center font-[500]">
                      <Link to={`/orderreceive/vieworder/${order._id}`}>
                        <button className="text-[#FF6584] hover:text-[#FF6586] flex justify-center items-center mx-auto">
                          <VscEye size={25} />
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-red-500 py-6 font-semibold">
                    {loading ? "Loading..." : "No orders found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center text-xl text-gray-700 bg-white mt-4">
        <p className="whitespace-nowrap">
          {orders.length > 0 ? (
            <>
              Showing {(currentPage - 1) * limit + 1} to{" "}
              {Math.min(currentPage * limit, totalProducts)} of {totalProducts} Entries
            </>
          ) : (
            "No Orders Found"
          )}
        </p>
        <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
          <Pagination
            currentPage={currentPage}
            totalPage={totalPages}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </div>
      </div>

      {/* DEBUGGING OUTPUT */}
      <pre className="text-xs mt-4 max-h-[300px] overflow-auto bg-gray-100 p-2">
        {JSON.stringify(branchOrders, null, 2)}
      </pre>
    </div>
  );
};

export default ProductList;
