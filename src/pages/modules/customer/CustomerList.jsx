import React, { useEffect, useState } from "react";
import { VscEye } from "react-icons/vsc";
import PagePath2 from "../../../components/PagePath2"
import useCustomer from "../../../hooks/customer/useCustomer";
import ViewInfo from "./ViewInfo";
import { useNavigate } from "react-router-dom";
import Pagination from "../../../components/Pagination";
import { LuArrowUpDown } from "react-icons/lu";


const CustomerList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewCustomer, setViewCustomer] = useState(null);
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [sortOrder, setSortOrder] = useState("asc");

  const {
    fetchCustomers,
    fetchCustomerDetails,
    branchcustomers,
    loading,
    resetCustomer
  } = useCustomer();

  useEffect(() => {
    fetchCustomers(limit, page, searchQuery, sortOrder);
  }, [limit, page, searchQuery])

  const onPageChange = (data) => {
    setPage(data);
    fetchCustomers(limit, data, searchQuery, sortOrder);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchCustomers(data, page, searchQuery, sortOrder);
  };


  // view customer
  if (viewCustomer) {
    return <ViewInfo onClose={() => setViewCustomer(false)} />;
  }

  const handleSearchTerm = (e) => {
    const newSearch = e.target.value;
    setSearchQuery(newSearch);
    fetchCustomers(limit, page, newSearch, sortOrder);
  };

  const handleSort = () => {

    const newSortOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(newSortOrder);
    fetchCustomers(limit, page, search, newSortOrder);

    //   setSortOrder("asc");
    //   fetchAllProducts(limit, page, search, column, "asc");

  }

  return (
    <div className="w-[100%] bg-[#FFFAFB] h-full">

      <PagePath2
        title="Customer List"
        showSearch={true}
        searchTerm={searchQuery}
        handleSearchTerm={handleSearchTerm}
        showAddButton={false}
        styles="pr-90"
      />

      <div className="min-h-auto  flex flex-col gap-6 overflow-x-auto lg:max-w-full ">
        <div className="w-full max-h-[599px] overflow-x-auto border">
          <table className="w-full min-w-[700px]">
            <thead className="bg-[#FF6584] text-[#FFFFFF]">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="pl-7">
                  <div className="flex min-w-30 items-center gap-1 j">
                    Full Name {" "}
                    <LuArrowUpDown
                      className={`ml-2 cursor-pointer ${sortOrder === "desc" ? "text-black" : ""
                        }`}
                      onClick={() => handleSort()}
                    />
                  </div>

                </th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Full Address</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center p-4">Loading...</td>
                </tr>
              ) : branchcustomers?.customers?.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4">No customers found.</td>
                </tr>
              ) : (
                branchcustomers?.customers?.map((customer, index) => (
                  <tr
                    key={customer._id}
                    className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                  >
                    <td className="w-[19%] py-1 px-6  font-[500]">
                      {(branchcustomers?.currentPage - 1) * limit + (index + 1)}
                    </td>

                    <td className="w-[24%] py-4 px-4 font-[500]">
                      <div className="flex items-center justify-start gap-8">
                        <img
                          src={customer.image}
                          alt={customer.fullName}
                          className="w-14 h-14 rounded-full object-cover"
                        />
                        <span className="text-sm text-left font-medium text-gray-800">
                          {customer.fullName}
                        </span>
                      </div>
                    </td>

                    <td className="p-4 text-center">
                      {customer.phoneNumber}
                    </td>

                    <td className="p-4 max-w-xs text-center">
                      {customer.fullAddress}
                    </td>

                    <td className="p-4">
                      <div className="flex justify-center items-center h-20 gap-3">
                        <button
                          onClick={() => {
                            fetchCustomerDetails(customer._id);
                            navigate(`/customers/viewInfo/${customer._id}`);
                            setViewCustomer(true);
                            resetCustomer();
                          }}
                          className="text-red-500 cursor-pointer hover:text-red-700"
                        >
                          <VscEye />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>


        {/* Pagination */}
        <div className="flex justify-between items-center text-xl text-gray-700 bg-white">
          <p className="whitespace-nowrap">
            {branchcustomers?.currentPage && branchcustomers?.totalCustomers ? (
              <>
                Showing {(branchcustomers?.currentPage - 1) * limit + 1} to{" "}
                {Math.min(
                  branchcustomers?.currentPage * limit,
                  branchcustomers?.totalCustomers
                )}{" "}
                of {branchcustomers?.totalCustomers} Entries
              </>
            ) : (
              "N/A"
            )}
          </p>
          <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
            <Pagination
              currentPage={branchcustomers?.currentPage}
              totalPage={branchcustomers?.totalPages}
              onPageChange={onPageChange}
              onItemsPerPageChange={onItemsPerPageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerList;
