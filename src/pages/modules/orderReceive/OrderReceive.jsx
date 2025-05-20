import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { VscEye } from "react-icons/vsc";
import product1 from "../../../assets/product1.png";
import PagePath from "../../../components/PagePath";
import useOrder from "../../../hooks/orderReceive/useOrder";
import Pagination from "../../../components/Pagination";

const OrderReceive = () => {
  const {
    fetchAllBranchOrders,
    fetchOrderStatus,
    orderStatus,
    loading,
    branchOrders,
  } = useOrder();

  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  // const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [date, setdate] = useState("")

  // const orders = branchOrders?.orders || [];
  // const currentPage = branchOrders?.currentPage || 1;
  // const totalProducts = branchOrders?.totalProducts || 0;
  // const totalPages = branchOrders?.totalPages || 1;


  useEffect(() => {
    fetchOrderStatus();
    fetchAllBranchOrders(limit, page, search, sortOrder, selectedDate, selectedStatus);
  }, []);

  console.log(orderStatus);
  console.log(branchOrders);

  const onPageChange = (data) => {
    setPage(data);
    fetchOrders(limit, data, search, sortBy, sortOrder, selectedDate, selectedStatus);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchAllBranchOrders(data, page, search, sortBy, sortOrder, selectedDate, selectedStatus);
  };

  const handleSearch = () => {
    const formattedDate = selectedDate
      ? new Date(selectedDate).toLocaleDateString("en-GB")
      : "";
    fetchAllBranchOrders(limit, page, search, sortOrder, formattedDate, selectedStatus)
  };
  const handleSelect = (status) => {
    setSelectedStatus(status)
    setIsOpen(false)
    fetchAllBranchOrders(limit, page, search, sortOrder, selectedDate, status)
  };

  return (
    <div className="w-full h-full">
      <PagePath text="Order Receive" />

      {/* Filter Bar */}
      <div className="bg-white  border border-gray-300  p-4 mt-12 mb-3 rounded-lg shadow-sm flex flex-wrap items-center justify-between gap-4">
        {/* Order Status Filter */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">Order Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="border-3 ml-15 border-gray-300 rounded-lg px-2 py-1"
          >
            <option value="" className="">Select</option>
            {orderStatus?.statuses?.map((status, idx) => (
              <option key={idx} value={status}>
                {status}
              </option>
            ))}
          </select>

        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-2">
          <label className="font-semibold">Date wise Order</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border-3 ml-15 border-gray-300 rounded-lg  px-2 py-1"
          />
        </div>

        {/* Search Button */}
        <button
          className="bg-rose-400 text-white px-4 py-2 rounded hover:bg-rose-500 transition"
          onClick={handleSearch}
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
              {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center p-4">
                      Loading...
                    </td>
                  </tr>
                ) :branchOrders?.data?.length > 0 ? (
                branchOrders?.data?.map((order, index) => (
                  <tr key={order._id} className="odd:bg-[#FFFAFB] even:bg-white">
                    <td className="w-[19%] py-4 px-14 text-left font-[500]">
                      {index + 1}
                    </td>
                    <td className="w-[24%] py-4 px-4 font-[500] ">
                      <div className="flex flex-col  text-left ">
                        <p className=" ">{order?.customerInfo?.name}</p>
                        <p className="text-sm  ">{order?.customerInfo?.email}</p>
                        <p className="text-sm  ">{order?.customerInfo?.phone}</p>
                        <p className="text-sm ">{order?.customerInfo?.address}</p>
                      </div>
                    </td>
                    <td className="w-[24%] py-5 px-4 text-center font-[500]">
                      <div className="flex flex-row items-center">
                        <img
                          src={order?.products[0]?.image}
                          alt={order?.products?.name}
                          className="w-16 h-16 rounded mb-1"
                        />
                        <p className="text-sm">{order?.products[0]?.name}</p>
                      </div>
                    </td>
                    <td className="w-[19%] py-5 px-4 text-center font-[500]">
                      <span
                        className={`${order?.orderStatus === "Delivered"
                          ? "text-green-500"
                          : order?.orderStatus === "In Process"
                            ? "text-yellow-500"
                            : order?.orderStatus === "Pending"
                              ? "text-blue-500"
                              : order?.orderStatus === "Cancelled"
                                ? "text-red-500"
                                : order?.orderStatus === "Returned"
                                  ? "text-orange-500"
                                  : order?.orderStatus === "Refunded"
                                    ? "text-purple-500"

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
      {}
      <div className="flex justify-between items-center text-xl text-gray-700 bg-white">
        <p className="whitespace-nowrap">
          {
          branchOrders?.currentPage && branchOrders?.totalOrders ? (
            <>
              Showing {(branchOrders?.currentPage - 1) * limit + 1} to{" "}
              {Math.min(branchOrders?.currentPage * limit, branchOrders?.totalOrders)} of{" "}
              {branchOrders?.totalOrders} Entries
            </>
          ) : (
            "No Entries Found !"
          )}
        </p>
        <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
          <Pagination
            currentPage={branchOrders?.currentPage}
            totalPage={branchOrders?.totalPages}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </div>
      </div>


    </div>
  );
};

export default OrderReceive;
