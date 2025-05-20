import React, {useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import productImg from "../../../assets/product1.png";
import PagePath from "../../../components/PagePath";
import useOrder from "../../../hooks/orderReceive/useOrder";

const ViewProductDetails = () => {
  const { id } = useParams();

  const {
    fetchBranchOrderById,
    deliveryBoyList,
    branchOrderDetails,
    fetchDeliveryBoyDropdown,
    loading,
  } = useOrder();
  const [selectedStatus, setSelectedStatus] = useState("");
console.log(deliveryBoyList);
  useEffect(() => {
    if (id) {
      fetchBranchOrderById(id);
    }
    fetchDeliveryBoyDropdown();
  }, [id]);
  console.log(branchOrderDetails);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <span className="text-rose-400 text-xl font-semibold">Loading...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4">
      <PagePath path="/orderreceive" text="View order / Assign Delivery" />

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        <div className="img flex p-3   border-gray-300  ">
          <img src={branchOrderDetails?.data?.image || productImg} alt="Product" className="size-30" />
        </div>

        <div className="px-6 text-start">
          <div className="gap-39 flex my-4">
            <h2 className="font-medium text-xl capitalize">Order ID:</h2>
            <p className="text-base ">{branchOrderDetails?.data?.OrderID}</p>
          </div>

          <div className="flex gap-24 my-4">
            <h2 className="font-medium text-xl capitalize">Customer Info:</h2>
            <p className="text-base w-90">
              {branchOrderDetails?.data?.customerInfo?.name} +{branchOrderDetails?.data?.customerInfo?.phone}{" "}
              {branchOrderDetails?.data?.customerInfo?.email} Address: {branchOrderDetails?.data?.customerInfo?.address}
            </p>
          </div>

          <div className="flex gap-30 my-4">
            <h2 className="font-medium text-xl capitalize">Branch Info:</h2>
            <p className="text-base w-90">
              {branchOrderDetails?.data?.branchInfo?.name} {branchOrderDetails?.data?.branchInfo?.phone}{" "}
              {branchOrderDetails?.data?.branchInfo?.email} Address: {branchOrderDetails?.data?.branchInfo?.address}
            </p>
          </div>

          <div className="gap-23 flex my-4">
            <h2 className="font-medium text-xl capitalize">Product Name:</h2>
            <p className="text-base">{branchOrderDetails?.data?.ProductName || "No product name available"}</p>
          </div>

          <div className="gap-15 flex my-4">
            <h2 className="font-medium text-xl capitalize">Product Sub Type:</h2>
            <p className="text-base">{branchOrderDetails?.data?.ProductSubType || "No sub type available"}</p>
          </div>

          <div className="gap-10 flex my-4">
            <h2 className="font-medium text-xl capitalize">Product Description:</h2>
            <p className="text-base">
              {branchOrderDetails?.data?.ProductDescription || "No description available"}
            </p>
          </div>

          <div className="gap-50 flex my-4">
            <h2 className="font-medium text-xl capitalize">Size:</h2>
            <p className="text-base">{branchOrderDetails?.data?.Size}</p>
          </div>

          <div className="gap-23 flex my-4">
            <h2 className="font-medium text-xl capitalize">Order Quantity:</h2>
            <p className="text-base">{branchOrderDetails?.data?.OrderQuantity}</p>
          </div>

          <div className="gap-47 flex my-4">
            <h2 className="font-medium text-xl capitalize">Price:</h2>
            <p className="text-base">{branchOrderDetails?.data?.Price}</p>
          </div>

          <div className="gap-26 flex my-4">
            <h2 className="font-medium text-xl capitalize">Delivery Type:</h2>
            <p className="text-base">{branchOrderDetails?.data?.DeliveryType || "Standard Delivery"}</p>
          </div>

          <div className="gap-29 flex my-4">
            <h2 className="font-medium text-xl capitalize">Grand Total:</h2>
            <p className="text-base">{branchOrderDetails?.data?.GrandTotal}</p>
          </div>

          <div className="gap-28 flex my-4">
            <h2 className="font-medium text-xl capitalize">Order Status:</h2>
            <p className="text-base">{branchOrderDetails?.data?.OrderStatus}</p>
          </div>

          <div className="gap-21 flex my-4">
            <h2 className="font-medium text-xl capitalize">Payment Mode:</h2>
            <p className="text-base">{branchOrderDetails?.data?.PaymentMode || "Cash on Delivery"}</p>
          </div>

          <div className="gap-40 flex my-4">
            <h2 className="font-medium text-xl capitalize">Reason:</h2>
            <p className="text-base">{branchOrderDetails?.data?.reason || "No reason provided"}</p>
          </div>
         

 {/* Order Status Filter */}
        <div className="flex items-center gap-2">
          <label className="font-semibold"> Delivery BoyList</label>
         <select
  value={selectedStatus}
  onChange={(e) => setSelectedStatus(e.target.value)}
  className="border-3 ml-15 border-gray-300 rounded-lg px-2 py-1"
>
  <option value="" className="">Select</option>
  {deliveryBoyList.deliveryBoys.map((status, idx) => (
    <option key={idx} value={status}>
      {status}
    </option>
  ))}
</select>

        </div>

          {/* buttons */}
          
          <div className="flex gap-5 mt-10">
            <button className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 hover:bg-[#FF7698] my-4 lg:my-0">
              Send a Lead
            </button>
            <button className="text-[#FF6584] border border-[#FF6584] px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 hover:bg-[#FF6584] hover:text-white my-4 lg:my-0">
              Cancel Lead
            </button>
          </div> 
        </div>
      </div>
    </div>
  );
};

export default ViewProductDetails;
