import PagePath from "../../../components/PagePath";
import useCustomer from "../../../hooks/customer/useCustomer";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

const ViewInfo = ({ onClose }) => {
  const { fetchCustomerDetails, customerDetails } = useCustomer();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      fetchCustomerDetails(id);
    }
  }, [id]);

  const profile = customerDetails?.customerDetails || {};


  return (
    <>
      <div className="bg-[#FFFFFF] rounded-lg shadow h-full">
        <PagePath text="View Customer Info" path="/customers" />
        </div>
        <div className="mt-6">
        <div className="p-6 bg-[#FFFFFF] ">
          <div className="flex flex-col mb-6  ">
            <img
              src={customerDetails?.customerDetails?.image}
              alt=""
              className="lg:size-40 md:size-30 size-25 my-5 mx-4 rounded-full object-cover"
            />
          </div>
          <div>
            <div className="space-y-4 ">

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Full Name:</h2>
                <p className="text-md flex items-center font-[400] ">{profile?.fullName || ""}</p>
              </div>

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Gender:</h2>
                <p className="text-md flex items-center font-[400] ">{profile?.gender || ""}</p>
              </div>

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Email Address:</h2>
                <p className="text-md flex items-center font-[400] ">{profile?.email || ""}</p>
              </div>


              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Phone Number:</h2>
                <p className="text-md flex items-center font-[400] ">{profile?.phoneNumber || ""}</p>
              </div>

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Address:</h2>
                <p className="text-md flex items-center font-[400] ">{profile?.Address || ""}</p>
              </div>


            </div>
          </div>
        </div>

        <div className="p-6">
          <div className=" text-gray-700 mb-2 flex font-[500] text-[20px] ">
            Latest Order Details:
          </div>
          <div className="border-[1.5px] border-[rgba(38,38,38,1)] overflow-hidden ">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-[rgba(238,238,238,1)] ">

                <tr className="h-17" >
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">SL.No</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Date</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Product Name</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Quantity</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Price</th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Total Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {customerDetails?.LatestOrderDetails?.length > 0 ? (
                  customerDetails.LatestOrderDetails.map((order, index) => (
                    <tr key={order.id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF]">
                      <td className="px-6 py-4 text-sm text-gray-700 text-left">{index + 1}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 text-left">{order.date}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 text-left">{order.productName}</td>
                      <td className="px-10 py-4 text-sm text-gray-700 text-left">{order.Quantity}</td>
                      <td className="px-6 py-4 text-sm text-gray-700 text-left">₹{order.price}</td>
                      <td className="px-10 py-4 text-sm text-gray-700 text-left">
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
      </div>
    </>
  );
};

export default ViewInfo;
