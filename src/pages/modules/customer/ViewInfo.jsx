import React, { useState } from "react";
import profileImg from "../../../assets/profileImg.png";
import PagePath from "../../../components/PagePath";
import useCustomer from "../../../hooks/customer/useCustomer";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

const ViewInfo = ({ onClose }) => {
  const { fetchCustomerDetails, customerDetails } = useCustomer();
  const { id } = useParams();

  useEffect(() => {
    if(id){
    fetchCustomerDetails(id);
    }
  }, [id]);

  const [profile] = useState({
    fullName: customerDetails?.customerDetails?.fullName || "",
    gender: customerDetails?.customerDetails?.gender || "",
    email: customerDetails?.customerDetails?.email || "",
    phone: customerDetails?.customerDetails?.phoneNumber || "",
    address: customerDetails?.customerDetails?.Address || "",
  });


  return (
    <>
      <div className="bg-[#FFFAFB] rounded-lg shadow">
        <PagePath text="View Customer Info" path="/customers" />
        <div className="p-6">
          <div className="flex flex-col mb-6">
            <img
              src={customerDetails?.customerDetails?.image || profileImg}
              alt=""
              className="lg:size-40 md:size-30 size-25 my-5 mx-4"
            />
          </div>
          <div>
            <div className="space-y-4 ">

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Full Name:</h2>
                <p className="text-md flex items-center font-[400] ">{profile.fullName}</p>
              </div>

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Gender</h2>
                <p className="text-md flex items-center font-[400] ">{profile.gender}</p>
              </div>

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Email Address:</h2>
                <p className="text-md flex items-center font-[400] ">{profile.email}</p>
              </div>


              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Phone Number:</h2>
                <p className="text-md flex items-center font-[400] ">{profile.phone}</p>
              </div>

              <div className="gap-5 flex my-10">
                <h2 className="font-medium">Address:</h2>
                <p className="text-md flex items-center font-[400] ">{profile.address}</p>
              </div>


            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="font-semibold text-gray-700 mb-2 flex">
            Latest Order Details:
          </div>
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-400">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    SL.No
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Product Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                    Total Price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {customerDetails?.LatestOrderDetails?.map((order, index) => (
                  <tr key={order.id}>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {order.productName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {order.Quantity}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {order.price}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {order.totalPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewInfo;
