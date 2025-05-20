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
    } else if (!startDate || !endDate) {
      toast.error("Please enter start date & end Date");
    } else {
      toast.error("Please ensure Start Date is before End Date.");
    }
  };
  return (
    <div className="flex flex-col bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath to={`/deliveryBoy/viewDetailInfo/${id}`} title="View Delivery Boy Info" text="View Delivery Boy Info" path={`/deliveryBoy/viewDetailInfo/${id}`} />
      </div>
      <div className="w-full bg-white flex-1 overflow-auto px-4 scrollbar-hide pt-4">
        {/* Date wise Sort */}
        <div className="flex justify-center items-center px-4 bg-white rounded-sm">
          <div className="w-full max-w-4xl">
            {/* Label only above Start Date */}
            <label className="text-md font-semibold text-[#000000] mb-2 text-left block">
              Date wise Order
            </label>

            {/* Row with Start Date, End Date, and Search */}
            <div className="flex flex-wrap lg:flex-nowrap gap-4 items-center">
              <input
                type="date"
                className="px-3 py-2 border border-[#A09999] rounded-md outline-none"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
              <input
                type="date"
                className="px-3 py-2 border border-[#A09999] rounded-md outline-none"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
              <button
                className="px-3 py-2 bg-[#FF6584] text-white rounded-lg"
                onClick={searchOrders}
              >
                Search
              </button>
            </div>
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
                      <Eye size={30}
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
        {
          allProductsWithMeta.length > 0 ?    (<div className="flex justify-between items-center text-xl font-normal text-base text-[#262626] bg-white mt-5">
          <span className="text-xl text-gray-700 whitespace-nowrap">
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
        </div>):(<div></div>)
        }
      </div>
    </div >
  );
};

export default SeeAll;
