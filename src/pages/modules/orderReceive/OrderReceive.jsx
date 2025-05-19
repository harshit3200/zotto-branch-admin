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
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const orders = branchOrders?.orders || [];
  const currentPage = branchOrders?.currentPage || 1;
  const totalProducts = branchOrders?.totalProducts || 0;
  const totalPages = branchOrders?.totalPages || 1;

  useEffect(() => {
    fetchAllBranchOrders({
      limit,
      page,
      search,
      sortBy,
      sortOrder,
      status: selectedStatus,
      date: selectedDate,
    });
  }, [limit, page, search, sortBy, sortOrder, selectedStatus, selectedDate]);

  const onPageChange = (data) => {
    setPage(data);
  };

  const onItemsPerPageChange = (data) => {
    setLimit(data);
    setPage(1);
  };

  const handleSearchTerm = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <div className="w-full h-full">
      <PagePath text="Order Receive" />

      {/* Filter Bar */}
      <div className="bg-white border p-4 mb-4 rounded-lg shadow-sm flex flex-wrap items-center justify-between gap-4">
        {/* Order Status Filter */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">Order Status:</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          >
            <option value="">Select</option>
            <option value="Delivered">Delivered</option>
            <option value="In Process">In Process</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">Date wise Order:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Search Button */}
        <button
          onClick={() =>
            fetchAllBranchOrders({
              limit,
              page,
              search,
              sortBy,
              sortOrder,
              status: selectedStatus,
              date: selectedDate,
            })
          }
          className="bg-rose-400 text-white px-4 py-2 rounded hover:bg-rose-500 transition"
        >
          Search
        </button>
      </div>

      {/* Order Table */}
      <div className="min-h-auto border flex flex-col gap-6 overflow-x-auto lg:max-w-full">
        <div className="w-full max-h-[599px] overflow-auto scrollbar-hide">
          <table className="w-full overflow-hidden scrollbar-hide">
            <thead className="bg-rose-400 text-white">
              <tr>
                <th className="w-[19%] py-5 px-14 text-left">SR.No</th>
                <th className="w-[24%] py-5 px-14 text-center">Customer Info</th>
                <th className="w-[24%] py-5 px-4 text-center">Product Name</th>
                <th className="w-[19%] py-5 px-4 text-center">Order Status</th>
                <th className="w-[19%] py-5 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order, index) => (
                  <tr key={order._id || index} className="odd:bg-[#FFFAFB] even:bg-white">
                    <td className="w-[19%] py-4 px-14 text-left font-[500]">
                      {(currentPage - 1) * limit + index + 1}
                    </td>
                    <td className="w-[24%] py-4 px-4 font-[500] text-center">
                      <div className="flex flex-col items-center justify-center">
                        <p>{order.customerInfo?.name}</p>
                        <p className="text-sm">{order.customerInfo?.email}</p>
                        <p className="text-sm">{order.customerInfo?.phone}</p>
                        <p className="text-sm">{order.customerInfo?.address}</p>
                      </div>
                    </td>
                    <td className="w-[24%] py-5 px-4 text-center font-[500]">
                      <div className="flex flex-col items-center">
                        <img
                          src={order.products?.image || product1}
                          alt={order.products?.name || "Product"}
                          className="w-16 h-16 rounded mb-1"
                        />
                        <p className="text-sm">{order.products?.name}</p>
                      </div>
                    </td>
                    <td className="w-[19%] py-5 px-4 text-center font-[500]">
                      <span
                        className={`${
                          order?.orderStatus === "Delivered"
                            ? "text-green-500"
                            : order?.orderStatus === "In Process"
                            ? "text-yellow-500"
                            : "text-red-500"
                        }`}
                      >
                        {order?.orderStatus}
                      </span>
                    </td>
                    <td className="w-[19%] py-4 px-4 text-center font-[500]">
                      <Link to={`/orderreceive/vieworder/${order.id}`}>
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
    </div>
  );
};

export default ProductList;
