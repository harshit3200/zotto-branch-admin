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
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newOrder);
    fetchDeliveryBoyList(limit, page, search, newOrder);
  };

  const onPageChange = (newPage) => {
    setPage(newPage);
    fetchDeliveryBoyList(limit, newPage, search, sortOrder);
  };

  const onItemsPerPageChange = (newLimit) => {
    setLimit(newLimit);
    setPage(1);
    fetchDeliveryBoyList(newLimit, 1, search, sortOrder);
  };

  const handleSearchTerm = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);
    fetchDeliveryBoyList(limit, page, newSearch, sortOrder);
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath2
          title="Delivery Boy List"
          showSearch={true}
          searchTerm={search}
          handleSearchTerm={handleSearchTerm}
          showAddButton={false}
        />
      </div>
      {/* Table */}
      <div className="bg-white gap-4 p-6 flex-1">
        <div className="min-h-auto border flex flex-1 flex-col gap-6 overflow-x-auto lg:max-w-full">
          <div className="w-full max-h-[600px] overflow-y-auto scrollbar-hide">
            <table className="w-full table-fixed">
              <thead className="bg-rose-400 text-white">
                <tr className="text-xl">
                  <th className="w-[10%] px-4 py-5 text-center">SR.No</th>
                  <th className="w-[40%] px-10 py-5 text-center">
                    <div className="flex items-center justify-center">
                      Full Name{" "}
                      <span className="ml-4 cursor-pointer">
                        <LuArrowUpDown onClick={handleSort} />
                      </span>
                    </div>
                  </th>
                  <th className="w-[19%] px-4 py-5 text-center">Phone Number</th>
                  <th className="w-[20%] px-4 py-5 text-center">User ID</th>
                  <th className="w-[10%] px-4 py-5 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-4 text-xl text-gray-700">
                      Loading...
                    </td>
                  </tr>
                ) : deliveryBoys?.deliveryBoys?.length > 0 ? (
                  deliveryBoys.deliveryBoys.map((item, index) => (
                    <tr key={item._id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-base">
                      <td className="w-[10%] px-19 py-4 text-center font-[500]">
                        {(page - 1) * limit + index + 1}
                      </td>
                      <td className="w-[40%] px-1 py-4 font-[500]">
                        <div className="flex items-center justify-center gap-8 pl-4">
                          <img
                            src={item.image}
                            alt={item.fullName}
                            className="w-12 h-12 object-cover rounded-full"
                          />
                          <p className="text-left min-w-[100px]">{item.fullName}</p>
                        </div>
                      </td>
                      <td className="w-[19%] px-4 py-5 text-center font-[500]">
                        {item.phoneNumber}
                      </td>
                      <td className="w-[20%] px-4 py-4 text-center font-[500]">
                        {item.userId}
                      </td>
                      <td className="w-[10%] px-4 py-4 text-center font-[500]">
                        <Link to={`/deliveryBoy/viewDetailInfo/${item._id}`}>
                          <button
                            onClick={resetDeliveryBoyDetails}
                            className="text-[#FF6584] hover:text-[#FF6586] flex justify-center items-center mx-auto"
                          >
                            <VscEye size={30} />
                          </button>
                        </Link>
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
        {/* Pagination */}
        {
          deliveryBoys?.deliveryBoys?.length > 0 ? (
            <div className="flex justify-between items-center text-xl font-normal text-base text-[#262626] bg-white mt-5">
              <p className="whitespace-nowrap">
                {deliveryBoys?.currentPage && deliveryBoys?.totalDeliveryBoys ? (
                  <>
                    Showing {(page - 1) * limit + 1} to{" "}
                    {Math.min(page * limit, deliveryBoys.totalDeliveryBoys)} of{" "}
                    {deliveryBoys.totalDeliveryBoys} Entries
                  </>
                ) : (
                  "N/A"
                )}
              </p>
              <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
                <Pagination
                  currentPage={page}
                  totalPage={Math.ceil((deliveryBoys?.totalDeliveryBoys || 0) / limit)}
                  onPageChange={onPageChange}
                  onItemsPerPageChange={onItemsPerPageChange}
                />
              </div>
            </div>
          ) : (<div></div>)
        }
      </div>
    </div>
  );
};

export default DeliveryBoy;
