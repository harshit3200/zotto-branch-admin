import React,{useEffect} from "react";
import PagePath from "../../../components/PagePath"
import usePayments from "../../../hooks/payments/usePayments";
import { useParams } from "react-router-dom";

const ViewPayment = () => {
  const {fetchPaymentDetails, paymentDetails} = usePayments();
  const { id } = useParams();
  
  useEffect(() => {
    if(id)
    fetchPaymentDetails(id);
  },[id]);
  console.log(id,paymentDetails);
   console.log("boy",paymentDetails.deliveryBoy);


  const paymentData = [
    { id: 1, product: "Whisper Ultra Soft", customer: "Swati Kesharvani", amount: 7000 },
    { id: 2, product: "Whisper Ultra Soft", customer: "Vaishnavi R", amount: 10000 },
    { id: 3, product: "Whisper Ultra Soft", customer: "Rekha P", amount: 15000 },
  ];

  const grandTotal = paymentData.reduce((total, item) => total + item.amount, 0);

  return (
    <div className="min-h-screen  text-gray-800 font-sans">
      <PagePath text="View Payment" path="/payments" />
      {/* Info */}
      <div className="bg-white p-5  mb-6 mt-4 ">
        <div className="mb-8 grid grid-cols-2 grid-rows-2 gap-x-2 gap-y-2 max-w-md ml-0 mt-7">
          <div className="text-base font-semibold mr-17">Delivery Boy Name:</div>
          <div className="text-base mr-8">{paymentDetails?.deliveryBoy?.fullName}</div>

          <div className="text-base font-semibold mr-43">Date:</div>
          <div className="text-base mr-11">{paymentDetails?.deliveryBoy?.Date}</div>
        </div>


        {/* Table */}
        <div className="mb-6 ml-1 mr-1">
          <h2 className="grid text-lg font-semibold mb-5 text-left">Payment History (Cash):</h2>
          <div className="overflow-x-auto border border-gray-400">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-gray-100 text-gray-700 h-13">
                <tr>
                  <th className="px-4 py-2">SR.No</th>
                  <th className="px-4 py-2">Product Name</th>
                  <th className="px-4 py-2">Customer Name</th>
                  <th className="px-4 py-2">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {paymentDetails?.paymentHistory?.map((item, index) => (
                  <tr
                    key={item.id}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-4 py-2">{index+1}</td>
                    <td className="px-4 py-2">{item?.productName}</td>
                    <td className="px-4 py-2">{item?.customerName}</td>
                    <td className="px-4 py-2">₹{item?.totalAmount?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Status & Total */}
        <div className="flex flex-row justify-between  gap-8">
          {/* Status Dropdown */}
          <div>
            <h3 className="font-semibold text-base mb-2 mt-3 mr-47">Status</h3>

            <select className="w-60 p-3 pr-10 border border-gray-300 rounded text-gray-700 bg-white appearance-none">
              <option>Select</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Failed</option>
            </select>



          </div>



          {/* Grand Total Box */}
          <div className="mr-12">
            <h3 className="font-semibold text-base mb-2 mt-4 ">Grand Total</h3>
            <div className="border ml-39 w-60 border-gray-300 rounded p-3 bg-white text-gray-800">
              ₹{paymentDetails.grandTotal.toLocaleString()}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ViewPayment;
