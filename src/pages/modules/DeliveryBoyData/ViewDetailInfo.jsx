import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PagePath from "../../../components/PagePath";
import useDeliveryBoy from "../../../hooks/deliveryBoyData/useDeliveryBoy";
import { useParams } from "react-router-dom";

const ViewDetailInfo = () => {
  const { id } = useParams();
  const { deliveryBoyDetails, loading, fetchDeliveryBoyDetails, resetDeliveryBoyDetails } = useDeliveryBoy();
  useEffect(() => {
    if (id) {
      fetchDeliveryBoyDetails(id);
    }
  }, [id]);
  const fields =
  {
    "Full Name": deliveryBoyDetails?.deliveryBoy?.fullName,
    "Email": deliveryBoyDetails?.deliveryBoy?.email,
    "Phone Number": deliveryBoyDetails?.deliveryBoy?.phoneNumber,
    "User ID": deliveryBoyDetails?.deliveryBoy?.userId,
    "Password": deliveryBoyDetails?.deliveryBoy?.password,
    "Address": deliveryBoyDetails?.deliveryBoy?.address,
    "Branch": deliveryBoyDetails?.deliveryBoy?.branch,
  }
  console.log(deliveryBoyDetails);
  return (
    <div className="w-full min-h-screen flex flex-col bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-8 flex-none bg-[#FFFAFB]">
        <PagePath to="/deliveryBoy" title="View Delivery Boy Info" text="View Delivery Boy Info" path="/deliveryboy" />
      </div>

      <div className="w-full bg-white flex-1 overflow-auto px-4 scrollbar-hide mt-6">
        {
          loading ? (<div className="w-full h-[60vh] flex items-center justify-center text-center text-2xl text-gray-700">Loading...</div>) : (<div className="gap-4 bg-[#FFFFFF] text-gray-600 font-semibold w-full max-h-[60vh] rounded-lg p-4">
            <div className="Body bg-white min-h-[40vh] w-full mx-auto rounded-xl px-3 py-2 flex flex-col">
              <div className="flex items-center justify-center w-full my-4">
                {
                  deliveryBoyDetails?.deliveryBoy?.image && (<div className="w-32 h-32 rounded-full overflow-hidden cursor-pointer">
                    <img
                      src={deliveryBoyDetails?.deliveryBoy?.image}
                      alt="image"
                      className="w-full h-full object-cover"
                      title="pic"
                    />
                  </div>
                  )}

              </div>
              {/* Input Fields */}
              {fields && Object.entries(fields).map(([key, value]) => (
                <div
                  className="flex flex-wrap text-left items-center justify-center px-6 w-full my-3"
                  key={key}
                >
                  <div className="flex items-center w-full lg:w-[65%]">
                    <div className="w-[40%]">
                      <h2 className="font-medium text-xl capitalize text-[#262626]">
                        {key}:
                      </h2>
                    </div>
                    <div className="w-[50%]">
                      <div className="px-4 py-3 rounded bg-[#D9D9D9] w-full">
                        {value || "—"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

            </div>

            {/* Table */}

            <div className="overflow-x-auto w-full">
              <div className="flex items-center justify-between w-full my-4">
                <h2 className="font-semibold text-md text-[#262626] capitalize">
                  Previous Delivery Details
                </h2>
                <Link to={`/deliveryBoy/seeAll/${id}`}>
                  <h3 className="font-normal text-xl text-[#FF6584] underline capitalize cursor-pointer">
                    See all
                  </h3>
                </Link>
              </div>
              <table className="w-full rounded-lg border table-auto">
                <thead className="text-md">
                  <tr className="bg-[#EEEEEE]">
                    <th className="py-3 px-4 text-center">SR.No</th>
                    <th className="py-3 px-4 text-center">Date</th>
                    <th className="py-3 px-4 text-center">Product Name</th>
                    <th className="py-3 px-4 text-center">Quantity</th>
                    <th className="py-3 px-4 text-center">Price</th>
                    <th className="py-3 px-4 text-center">Total Price</th>
                    <th className="py-3 px-4 text-center">Delivery Address</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    deliveryBoyDetails?.previousDeliveryDetails?.length > 0 ?
                      (deliveryBoyDetails?.previousDeliveryDetails?.slice(0, 3)?.map((item, index) => (
                        <tr
                          key={item._id}
                          className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-sm"
                        >
                          <td className="py-3 px-4 text-center font-[500]">
                            {index + 1}
                          </td>
                          <td className="py-3 px-4 text-center font-[500]">
                            {item.Date}
                          </td>
                          <td className="py-3 px-4 text-center font-[500]">
                            {item.products[0].productName}
                          </td>
                          <td className="py-3 px-4 text-center font-[500]">
                            {item.products[0].quantity}
                          </td>
                          <td className="py-3 px-4 text-center font-[500]">
                            ₹{item.products[0].price}
                          </td>
                          <td className="py-3 px-4 text-center font-[500]">
                            {item.products[0].totalPrice}
                          </td>
                          <td className="py-3 px-4 text-center font-[500]">
                            {item.deliveryAddress}
                          </td>
                        </tr>
                      ))) : (<tr>
                        <td colSpan="7" className="text-center py-4 text-lg text-gray-600">
                          There are no previous order records.
                        </td>
                      </tr>
                      )
                  }
                </tbody>
              </table>
            </div>
          </div>
          )
        }

      </div>
    </div>
  );
};

export default ViewDetailInfo;
