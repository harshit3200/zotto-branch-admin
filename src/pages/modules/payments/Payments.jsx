import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { VscEye } from "react-icons/vsc";
import PagePath from "../../../components/PagePath"
import usePayments from "../../../hooks/payments/usePayments";
import Pagination from "../../../components/Pagination";


const Payments = () => {
  const navigate = useNavigate()

  const [page, setPage] = useState(1);
  const [selectedBranch, setSelectedBranch] = useState("Select");
  const [isOpen, setIsOpen] = useState(false);

  const {
    fetchPaymentList,
    loading,
    paymentList,
    fetchPaymentStatus,
    paymentStatus,
    resetViewPayment
  } = usePayments();
  const [limit, setLimit] = useState("10");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchPaymentList(limit, paymentMethod, date, page);
    fetchPaymentStatus();
  }, []);

  const branches = [...paymentStatus];


  const handleSelect = (status) => {
    setPaymentMethod(status);
    const formattedDate = date
      ? new Date(date).toLocaleDateString("en-GB")
      : "";
    fetchPaymentList(limit, status, formattedDate, page);
    setSelectedBranch(status);
    setIsOpen(false);

  };

  const handleDate = (date) => {
    const formattedDate = date
      ? new Date(date).toLocaleDateString("en-GB")
      : "";
    setDate(date);
    fetchPaymentList(limit, paymentMethod, formattedDate, page);
  };

  const onPageChange = (data) => {
    setPage(data);
    fetchPaymentList(limit, paymentMethod, date, data);
  };
  const onItemsPerPageChange = (data) => {
    setLimit(data);
    fetchPaymentList(data, paymentMethod, date, page);
  };

  return (

    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text="Payment" />
      </div>
      <div className="bg-white gap-4 p-6 flex-1">
        <div className="bg-white my-3 gap-4 text-gray-600 py-5 text-start">
          <div className="mx-auto bg-white w-full">
            <div className="flex flex-col lg:flex-row justify-between gap-4 py-2 rounded-sm items-stretch">

              {/* Payment Mode Filter */}
              <div className="relative w-full lg:w-[48%] flex flex-col">
                <h2 className="text-lg mb-1 font-medium text-[#262626] text-xl">Select Payment Mode</h2>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="w-full px-4 py-3 text-left font-semibold border border-[#999999] flex justify-between items-center text-[#262626]"
                >
                  {selectedBranch}
                  <span className="text-lg">
                    {isOpen ? (
                      <MdOutlineKeyboardArrowUp className="size-6" />
                    ) : (
                      <IoIosArrowDown />
                    )}
                  </span>

                  {/* Dropdown */}
                  {isOpen && (
                    <div className="absolute bg-white z-10 w-full border  border-[#acaaaa] top-14 right-0 mt-8 text-gray-700">
                      {branches.map((branch, index) => (
                        <div
                          key={branch}
                          className={`hover:text-blue-600 cursor-pointer border-b-[#acaaaa] px-4 py-2  ${index !== branches.length - 1 ? 'border-b' : ''}`}
                          onClick={() => handleSelect(branch)}
                        >
                          {branch}
                        </div>
                      ))}
                    </div>
                  )}
                </button>
              </div>

              {/* Date Filter */}
              <div className="relative w-full lg:w-[48%] flex flex-col">
                <h2 className="text-lg font-medium mb-1 text-[#262626] text-xl">
                  Select Date to View Payments List
                </h2>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => handleDate(e.target.value)}
                  className="w-full px-4 py-3 border border-[#acaaaa] text-[#262626] focus:outline-none focus:ring-2 focus:ring-[#FF6584]"
                />
              </div>
            </div>
          </div>
          <div className="my-7 ml-1 ">
            <h3 className="text=[#262626] text-xl font-medium mb-5">Payment List</h3>
            <div className="overflow-x-auto max-h-[600px] overflow-y-auto scrollbar-hide">
              <table className="min-w-full rounded-lg border">
                <thead className="text-lg">
                  <tr className="bg-[#FF6584] text-white">
                    <th className="py-5 px-5 text-center">SR.No.</th>
                    <th className="py-5 px-5 text-center">Date</th>
                    <th className="py-5 px-5 text-center">Product Name</th>
                    <th className="py-5 px-5 text-center  whitespace-nowrap">Delivery Boy Name</th>
                    <th className="py-5 px-5 text-center">Status</th>
                    <th className="py-5 px-5 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-xl text-gray-700">
                        Loading...
                      </td>
                    </tr>
                  ) : paymentList?.paymentHistory.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-xl text-gray-700">
                        No data available.
                      </td>
                    </tr>
                  ) :
                    paymentList?.paymentHistory?.map((item, index) => (
                      <tr
                        key={item._id}
                        className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-md"
                      >
                        <td className="py-2 px-4 text-center font-[500]">{(paymentList?.currentPage - 1) * limit + (index + 1)}</td>
                        <td className="py-2 px-4 text-center font-[500]">{item.date}</td>
                        <td className="py-2 px-4 text-center font-[500]">{item.productName}</td>
                        <td className="py-2 px-4 text-center font-[500]">{item.deliveryBoyName}</td>
                        <td className="py-2 px-4 text-center font-[500]">{item.status}</td>
                        <td className="py-2 px-4 text-center font-[500] flex items-center justify-center">
                          <button
                            className="flex items-center justify-center p-5"
                            onClick={() => {
                              navigate(`/payments/viewPayment/${item.deliveryBoyId}`)
                              resetViewPayment()
                            }}>
                            <VscEye className="text-2xl text-[#FF6584] cursor-pointer" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination controls */}
          {
            paymentList?.paymentHistory?.length > 0?(
          <div className="flex justify-between items-center text-xl font-normal text-base text-[#262626] bg-white mt-5">
            <span>
              Showing {(paymentList?.currentPage - 1) * limit + 1} to{" "}
              {Math.min(
                paymentList?.currentPage * limit,
                paymentList?.totalRecords
              )}{" "}
              of {paymentList?.totalRecords} Entries
            </span>
            <div className="flex flex-wrap justify-end gap-2 w-full lg:w-auto">
              <Pagination
                currentPage={paymentList?.currentPage}
                totalPage={paymentList?.totalPages}
                onPageChange={onPageChange}
                onItemsPerPageChange={onItemsPerPageChange}
              />
            </div>
          </div>
          ):(<div></div>)
          }

        </div>
      </div>
    </div>
  );
};

export default Payments;