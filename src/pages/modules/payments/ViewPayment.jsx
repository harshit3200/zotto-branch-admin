import React, { useEffect } from "react";
import PagePath from "../../../components/PagePath"
import usePayments from "../../../hooks/payments/usePayments";
import { useParams } from "react-router-dom";

const ViewPayment = () => {
  const { fetchPaymentDetails, paymentDetails, loading } = usePayments();
  const { id } = useParams();

  useEffect(() => {
    if (id)
      fetchPaymentDetails(id);
  }, [id]);

  return (
    <div className="h-full text-gray-800 font-sans">
      <PagePath text="View Payment" path="/payments" />
      {/* Info */}
      <div className="bg-white p-5  mb-6 mt-6 ">
        <div className="mb-8 grid grid-cols-2 grid-rows-2 gap-x-2 gap-y-2 max-w-md ml-0 mt-7">
          <div className="text-base font-semibold text-left text-[19px] ">Delivery Boy Name:</div>
          <div className="text-base mr-11 text-left text-[19px] text-[#262626]  ml-15 font-[400]">{paymentDetails?.deliveryBoy?.fullName}</div>

          <div className="text-base font-semibold mr-43 text-[19px]">Date:</div>
          <div className="text-base mr-11 text-left text-[18px] text-[#262626] ml-15 font-[400]">{paymentDetails?.deliveryBoy?.Date}</div>
        </div>


        {/* Table */}
        <div className="mb-6 ml-1 mr-1">
          <h2 className="grid text-lg font-semibold mb-5 text-left ">Payment History :</h2>
          <div className="overflow-x-auto border border-gray-400">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-700 h-13">
                <tr>
                  <th className="px-4 py-2">SR.No</th>
                  <th className="px-4 py-2">Product Name</th>
                  <th className="px-4 py-2">Customer Name</th>
                  <th className="px-4 py-2">Payment Method</th>
                  <th className="px-4 py-2">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="text-center p-4">
                      Loading...
                    </td>
                  </tr>
                ) :
                  paymentDetails?.paymentHistory?.map((item, index) => (
                    <tr
                      key={item._id}
                      className={index % 2 === 0 ? "bg-[#FFFAFB]" : "bg-white"}
                    >
                      <td className="px-4 py-2">{index + 1}</td>
                      <td className="px-4 py-2">{item?.productName}</td>
                      <td className="px-4 py-2">{item?.customerName}</td>
                      <td className="px-8 py-2">{item?.paymentMethod}</td>
                      <td className="px-4 py-2">₹{item?.totalAmount?.toLocaleString()}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Status & Total */}
        <div className="flex flex-row justify-end ">
          {/* Grand Total Box */}
          <div >
            <h3 className="font-semibold text-base mb-2 mt-4">Grand Total</h3>
            <div className="border ml-39 w-60 border-gray-300 rounded p-3 bg-white text-gray-800  text-left">
              ₹{paymentDetails?.grandTotal?.toLocaleString()}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewPayment;
