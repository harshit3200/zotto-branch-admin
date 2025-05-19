import React, { useEffect, useState } from "react";
import { VscEye } from "react-icons/vsc";
import { LuArrowUpDown } from "react-icons/lu";
import { Link } from "react-router-dom";
import PagePath2 from "../../../components/PagePath2";
import useDeliveryBoy from "../../../hooks/deliveryBoyData/useDeliveryBoy";
import Pagination from "../../../components/Pagination";

const DeliveryBoy = () => {
  const { deliveryBoys, loading, fetchDeliveryBoyList, resetDeliveryBoyDetails } = useDeliveryBoy();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    fetchDeliveryBoyList(limit, page, search, sortOrder);
  }, [limit, page, search, sortOrder]);

  const handleSort = () => {
    const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newSortOrder);
  }

  const totalPages = Math.ceil((deliveryBoys?.totalDeliveryBoys || 0) / limit);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const handleItemsPerPageChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
  };
  console.log(deliveryBoys);
  return (
    <div className="h-full w-full flex flex-col  bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-8 flex-none bg-[#FFFAFB]">
        <PagePath2
          title="Delivery Boy List"
          showSearch={true}
          searchTerm={search}
          handleSearchTerm={(e) => setSearch(e.target.value)}
          showAddButton={false}
        />
      </div>
      <div className="bg-[#FFFFFF] flex p-6 flex-col gap-6 text-gray-600 font-semibold mt-5">
        <div className="overflow-x-auto">
          <div className="overflow-y-auto border rounded-lg scrollbar-hide">
            <table className="min-w-full table-fixed">
              <thead className="sticky top-0 bg-[#FF6584] text-white text-lg z-10">
                <tr>
                  <th className="w-[19%] py-3 px-4 text-center">SR.No</th>
                  <th className="w-[24%] py-3 px-4 text-left">
                    <span className="inline-flex items-center gap-1">
                      Full Name <LuArrowUpDown onClick={handleSort} className="cursor-pointer" />
                    </span>
                  </th>
                  <th className="w-[19%] py-3 px-4 text-center">Phone Number</th>
                  <th className="w-[19%] py-3 px-4 text-center">User ID</th>
                  <th className="w-[19%] py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="space-y-2">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4 text-xl text-gray-700">
                      Loading...
                    </td>
                  </tr>
                ) : deliveryBoys?.deliveryBoys?.length > 0 ? (
                  deliveryBoys.deliveryBoys.map((item, index) => (
                    <tr key={item._id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-md">
                      <td className="py-3 px-4 text-center font-[500]">
                        {(page - 1) * limit + index + 1}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.fullName}
                            className="w-10 h-10 rounded-full object-cover shrink-0"
                          />
                          <span className="font-medium">{item.fullName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center font-[500]">
                        {item.phoneNumber}
                      </td>
                      <td className="py-3 px-4 text-center font-[500]">
                        {item.userId}
                      </td>
                      <td className="py-3 px-4 text-center font-[500]">
                        <div className="flex items-center justify-center">
                          <Link to={`/deliveryBoy/viewDetailInfo/${item._id}`}>
                            <button onClick={resetDeliveryBoyDetails}>
                              <VscEye className="text-xl text-[#FF6584]" />
                            </button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-4 text-xl text-gray-700">
                      No data available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        {
          deliveryBoys?.deliveryBoys?.length > 0 ? (
            <div className="flex justify-between items-center text-base font-normal text-[#262626]">
              <span className="text-xl text-gray-700 whitespace-nowrap">
                Showing{" "}
                {(deliveryBoys?.deliveryBoys?.length || 0) === 0
                  ? 0
                  : (page - 1) * limit + 1}{" "}
                to{" "}
                {Math.min(page * limit, deliveryBoys?.totalDeliveryBoys || 0)} of{" "}
                {deliveryBoys?.totalDeliveryBoys || 0} entries
              </span>

              <Pagination
                currentPage={page}
                totalPage={totalPages}
                onPageChange={handlePageChange}
                onItemsPerPageChange={handleItemsPerPageChange}
              />
            </div>
          ) : (<div></div>)
        }

      </div>
    </div>
  );
};

export default DeliveryBoy;