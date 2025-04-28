import React from "react";
import PagePath from "../../../components/PagePath"

const ViewPayment = () => {
  const paymentData = [
    { id: 1, product: "Whisper Ultra Soft", customer: "Swati Kesharvani", amount: 7000 },
    { id: 2, product: "Whisper Ultra Soft", customer: "Vaishnavi R", amount: 10000 },
    { id: 3, product: "Whisper Ultra Soft", customer: "Rekha P", amount: 15000 },
  ];

  const grandTotal = paymentData.reduce((total, item) => total + item.amount, 0);

  return (
    <div className="min-h-screen p-6 md:p-12 bg-white text-gray-800 font-sans">
      {/* Header */}
      {/* <div className="flex items-center mb-6">
        <Link to='/payments'>
          <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer mr-4" />                
        </Link>
        <h1 className="text-2xl font-semibold">View Payment</h1>
      </div> */}
      <PagePath text="View Payment" path="/payments" />

      {/* Info */}
      <div className="mb-8 grid grid-cols-2 grid-rows-2 gap-x-4 gap-y-2 max-w-md">
  <div className="text-base font-semibold">Delivery Boy Name:</div>
  <div className="text-base">Aditya Nikam</div>

  <div className="text-base font-semibold">Date:</div>
  <div className="text-base">08/05/2024</div>
</div>


      {/* Table */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-5">Payment History (Cash):</h2>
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
              {paymentData.map((item, index) => (
                <tr
                  key={item.id}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-4 py-2">{item.id}</td>
                  <td className="px-4 py-2">{item.product}</td>
                  <td className="px-4 py-2">{item.customer}</td>
                  <td className="px-4 py-2">₹{item.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status & Total */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Status Dropdown */}
        <div>
          <h3 className="font-semibold text-base mb-2">Status</h3>
          <div className="relative">
            <select className="w-full p-3 pr-10 border border-gray-300 rounded text-gray-700 bg-white appearance-none">
              <option>Select</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Failed</option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm">
              ▼
            </div>
          </div>
        </div>

        {/* Grand Total Box */}
        <div>
          <h3 className="font-semibold text-base mb-2">Grand Total</h3>
          <div className="border border-gray-300 rounded p-3 bg-gray-50 text-gray-800">
            ₹{grandTotal.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPayment;
