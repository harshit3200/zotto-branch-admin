import React, { useState, useEffect } from "react";
import PagePath from "../../../components/PagePath";
import { useNavigate, useParams } from "react-router-dom";
import useDeliveryBoy from "../../../hooks/deliveryBoyData/useDeliveryBoy";
import Pagination from "../../../components/Pagination";
import { toast } from "react-toastify";
import { Eye } from 'lucide-react';

const SeeAll = () => {
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { id } = useParams();
  const { deliveryBoyDetails, loading, fetchDeliveryBoyDetails, resetDeliveryBoyOrderInfo } = useDeliveryBoy();
  const allProductsWithMeta = filteredOrders?.flatMap((order) =>
    order?.products?.map((product) => ({
      ...product,
      orderDate: order.Date,
      deliveryAddress: order.deliveryAddress,
      id: order.id,
    }))
  ) || [];
  const totalPages = Math.ceil(allProductsWithMeta.length / limit);
  useEffect(() => {
    if (deliveryBoyDetails?.previousDeliveryDetails) {
      setFilteredOrders(deliveryBoyDetails.previousDeliveryDetails);
    }
  }, [deliveryBoyDetails]);
  console.log(deliveryBoyDetails);
  console.log(allProductsWithMeta);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleItemsPerPageChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };

  const paginatedProducts = allProductsWithMeta.slice((page - 1) * limit, page * limit);
  let serialNumber = (page - 1) * limit + 1;

  function parseInputDate(inputDateStr) {
    return new Date(inputDateStr);
  }
  function parseApiDate(apiDateStr) {
    const [day, month, year] = apiDateStr.split("/").map(Number);
    return new Date(year, month - 1, day); // JS months are 0-indexed
  }
  const searchOrders = () => {
    if (startDate && endDate && startDate <= endDate) {
      const start = parseInputDate(startDate).setHours(0, 0, 0, 0);
      const end = parseInputDate(endDate).setHours(23, 59, 59, 999);
      const filtered = deliveryBoyDetails?.previousDeliveryDetails?.filter(item => {
        const itemDate = parseApiDate(item.Date);
        return itemDate >= start && itemDate <= end;
      });
      setFilteredOrders(filtered);
      setStartDate("");
      setEndDate("");
    } else {
      toast.error("Please ensure Start Date is before End Date.");
    }
  };
  return (
    <div className="w-full text-[#262626] bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-8 flex-none bg-[#FFFAFB]">
        <PagePath to={`/deliveryBoy/viewDetailInfo/${id}`} title="View Delivery Boy Info" text="View Delivery Boy Info" path={`/deliveryBoy/viewDetailInfo/${id}`} />
      </div>
      <div className="w-full bg-white flex-1 overflow-auto px-4 scrollbar-hide pt-4">
        {/* Date wise Sort  */}
        <div className="flex justify-center lg:flex-row flex-col px-4 bg-white rounded-sm items-center">
          <div className="relative flex flex-col lg:flex-row gap-8 items-center">
            <div className="relative">
              <h2 className="text-md text-start font-semibold my-2 text-[#000000]">
                Date wise Order
              </h2>
              <div className="flex gap-4">
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-[#A09999] rounded-md outline-none"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
                <input
                  type="date"
                  className="w-full px-4 py-3 border border-[#A09999] rounded-md outline-none"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
            <button className="px-4 py-2 bg-[#FF6584] text-white rounded-lg lg:mt-11" onClick={searchOrders}>
              Search
            </button>
          </div>
        </div>

        {/* Table  */}
        <div className="overflow-x-auto  mt-6">
          <h2 className="text-xl text-start font-medium my-2">Delivery Details</h2>
          <table className="min-w-full rounded-lg border">
            <thead className="text-md bg-[#EEEEEE]">
              <tr>
                {["SL.No", "Date", "Product Name", "Quantity", "Price", "Total Price", "Delivery Address", "Actions"].map((header) => (
                  <th key={header} className="py-3 px-4 text-center">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="text-center py-4 text-xl text-gray-700">
                    Loading...
                  </td>
                </tr>
              ) : allProductsWithMeta.length > 0 ? (
                paginatedProducts.map((product, index) => (
                  <tr key={`${product.id}-${index}`} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-sm">
                    <td className="py-3 px-4 text-center font-medium">
                      {serialNumber++}
                    </td>
                    <td className="py-3 px-4 text-center font-medium">{product.orderDate}</td>
                    <td className="py-3 px-4 text-center font-medium">{product?.productName || "N/A"}</td>
                    <td className="py-3 px-4 text-center font-medium">{product?.quantity || "N/A"}</td>
                    <td className="py-3 px-4 text-center font-medium">₹{product?.price || "N/A"}</td>
                    <td className="py-3 px-4 text-center font-medium">{product?.totalPrice || "N/A"}</td>
                    <td className="py-3 px-4 text-center font-medium">{product.deliveryAddress}</td>
                    <td className="py-3 px-4 flex justify-center items-center font-medium">
                      <Eye
                        className="text-[#FF6584] cursor-pointer"
                        onClick={() => {
                          navigate(`/deliveryBoy/viewDeliveryBoyOrderInfo/${product.id}`);
                          resetDeliveryBoyOrderInfo(); 
                        }}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="text-center py-4 text-xl text-gray-700">
                    No data available.
                  </td>
                </tr>
              )}
            </tbody>




          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center text-md text-gray-700 mt-10">
          <span>
            Showing{" "}
            {allProductsWithMeta.length === 0
              ? 0
              : (page - 1) * limit + 1}{" "}
            to{" "}
            {Math.min(page * limit, allProductsWithMeta.length)} of{" "}
            {allProductsWithMeta.length} entries
          </span>
          <Pagination
            currentPage={page}
            totalPage={totalPages}
            itemsPerPageOptions={[10, 15, 20]}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      </div>
    </div >
  );
};

export default SeeAll;
