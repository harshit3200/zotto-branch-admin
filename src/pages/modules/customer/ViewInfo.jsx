import PagePath from "../../../components/PagePath";
import useCustomer from "../../../hooks/customer/useCustomer";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

const ViewInfo = ({ onClose }) => {
  const { fetchCustomerDetails, customerDetails, loading } = useCustomer();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      fetchCustomerDetails(id);
    }
  }, [id]);

  const profile = customerDetails?.customerDetails || {};

  return (
    <div className="w-full h-full flex flex-col bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text="View Customer Info" path="/customers" />
      </div>

      <div className="bg-white gap-4 p-6 flex-1">
        {loading ? (
          <div className="text-center text-xl text-gray-700 py-4">Loading...</div>
        ) : (
          <>
            {/* Profile Section */}
            <div className="flex flex-col mb-6">
              <img
                src={profile?.image}
                alt="Profile"
                className="lg:size-40 md:size-30 size-25 my-5 mx-4 rounded-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {[
                { label: "Full Name", value: profile.fullName },
                { label: "Gender", value: profile.gender },
                { label: "Email Address", value: profile.email },
                { label: "Phone Number", value: profile.phoneNumber },
                { label: "Address", value: profile.Address }, // changed from Address to address
              ].map(({ label, value }) => (
                <div key={label} className="gap-5 flex my-10">
                  <h2 className="font-medium">{label}:</h2>
                  <p className="text-md flex items-center font-[400]">{value || ""}</p>
                </div>
              ))}
            </div>

            {/* Latest Order Details */}
            <div className="mt-8">
              <div className="text-gray-700 mb-2 flex font-[500] text-[20px]">
                Latest Order Details:
              </div>
              <div className="border-[1.5px] border-[rgba(38,38,38,1)] overflow-hidden">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-[rgba(238,238,238,1)]">
                    <tr className="h-17">
                      {["SL.No", "Date", "Product Name", "Quantity", "Price", "Total Price"].map((header) => (
                        <th
                          key={header}
                          className="px-6 py-3 text-left text-sm font-medium text-gray-700"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {customerDetails?.LatestOrderDetails?.length > 0 ? (
                      customerDetails.LatestOrderDetails.map((order, index) => (
                        <tr key={order.id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF]">
                          <td className="px-6 py-4 text-sm text-gray-700 text-left">{index + 1}</td>
                          <td className="px-4 py-4 text-sm text-gray-700 text-left">{order?.date}</td>
                          <td className="px-2 py-4 text-sm text-gray-700 text-left">{order?.productName}</td>
                          <td className="px-10 py-4 text-sm text-gray-700 text-left">{order?.Quantity}</td>
                          <td className="px-6 py-4 text-sm text-gray-700 text-left">₹{order?.price}</td>
                          <td className="text-sm text-gray-700 text-left px-4">
                            ₹{order.totalPrice ?? order.price * order.Quantity}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                          No order details found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ViewInfo;
