import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import productImg from "../../../assets/product1.png";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import PagePath from "../../../components/PagePath";
import useOrder from "../../../hooks/orderReceive/useOrder";

const ViewProductDetails = () => {
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select Delivery Boy");
  const [selectedBranchId, setSelectedBranchId] = useState(null);
  const [assignMessage, setAssignMessage] = useState("");

  const { id } = useParams();
  const {
    fetchBranchOrderById,
    orderDetails,
    loading,
    fetchDeliveryBoyDropdown,
    deliveryBoyList,
    assignDeliveryBoy,
  } = useOrder();

  useEffect(() => {
    fetchBranchOrderById(id);
    fetchDeliveryBoyDropdown();
  }, [id]);

  const handleSelectBranch = (boy) => {
    setSelectedBranch(boy.name);
    setSelectedBranchId(boy.id);
    setIsBranchOpen(false);
  };

  const handleAssignDelivery = async () => {
    if (!selectedBranchId) {
      alert("Please select a delivery boy.");
      return;
    }

    try {
      const res = await assignDeliveryBoy(id, selectedBranchId);
      setAssignMessage("Delivery assigned successfully!"+res);
    } catch (err) {
      setAssignMessage("Failed to assign delivery."+err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center h-96">
        <span className="text-rose-400 text-xl font-semibold">Loading...</span>
      </div>
    );
  }

  return (
    <div className="h-full mx-auto container min-w-[75vw] flex flex-col gap-4">
      <PagePath path="/orderreceive" text="View Order / Assign Delivery" />

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* Image */}
        <div className="img flex px-6">
          <img src={orderDetails?.image || productImg} alt="" className="size-30" />
        </div>

        {/* Details */}
        <div className="px-6 text-start">
          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Order ID:</h2>
            <p className="text-base">{orderDetails?.orderID}</p>
          </div>

          <div className="flex gap-7 my-4">
            <h2 className="font-medium text-xl capitalize">Customer Info:</h2>
            <p className="text-base w-90">
              {orderDetails?.customerInfo?.name} +{orderDetails?.customerInfo?.phone}{" "}
              {orderDetails?.customerInfo?.email} Address: {orderDetails?.customerInfo?.address}
            </p>
          </div>

          <div className="flex gap-7 my-4">
            <h2 className="font-medium text-xl capitalize">Branch Info:</h2>
            <p className="text-base w-90">
              {orderDetails?.branchInfo?.name} {orderDetails?.branchInfo?.phone}{" "}
              {orderDetails?.branchInfo?.email} Address: {orderDetails?.branchInfo?.address}
            </p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Product Name:</h2>
            <p className="text-base">{orderDetails?.ProductName || "No product name available"}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Product Sub Type:</h2>
            <p className="text-base">{orderDetails?.ProductSubType || "No sub type available"}</p>
          </div>

          <div className="gap-7 my-4">
            <h2 className="font-medium text-xl capitalize">Product Description:</h2>
            <p className="text-base">
              {orderDetails?.ProductDescription || "No description available"}
            </p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Size:</h2>
            <p className="text-base">{orderDetails?.Size}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Order Quantity:</h2>
            <p className="text-base">{orderDetails?.OrderQuantity}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Price:</h2>
            <p className="text-base">{orderDetails?.Price}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Delivery Type:</h2>
            <p className="text-base">{orderDetails?.DeliveryType || "Standard Delivery"}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Grand Total:</h2>
            <p className="text-base">{orderDetails?.GrandTotal}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Order Status:</h2>
            <p className="text-base">{orderDetails?.PrderStatus}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Payment Mode:</h2>
            <p className="text-base">{orderDetails?.PaymentMode || "Cash on Delivery"}</p>
          </div>

          <div className="gap-7 flex my-4">
            <h2 className="font-medium text-xl capitalize">Reason:</h2>
            <p className="text-base">{orderDetails?.reason || "No reason provided"}</p>
          </div>

          {/* Assign Delivery */}
          <div className="gap-2 flex flex-col my-10">
            <h2 className="font-medium text-xl capitalize text-left">Assign Delivery</h2>
            <div className="border w-full rounded-base border-zinc-200 bg-white">
              <button
                onClick={() => setIsBranchOpen(!isBranchOpen)}
                className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {selectedBranch}
                <span className="text-lg">
                  {isBranchOpen ? <MdOutlineKeyboardArrowUp /> : <IoIosArrowDown />}
                </span>
              </button>

              {isBranchOpen && (
                <div className="px-4 py-2 border-t text-gray-700 space-y-2 max-h-60 overflow-y-auto">
                  {deliveryBoyList?.map((boy) => (
                    <p
                      key={boy.id}
                      className="hover:text-blue-600 cursor-pointer text-left"
                      onClick={() => handleSelectBranch(boy)}
                    >
                      {boy.name}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-5">
            <button
              onClick={handleAssignDelivery}
              className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 hover:bg-[#FF7698] my-4 lg:my-0"
            >
              Send a Lead
            </button>
            <button className="text-[#FF6584] border border-[#FF6584] px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 hover:bg-[#FF6584] hover:text-white my-4 lg:my-0">
              Cancel Lead
            </button>
          </div>

          {assignMessage && (
            <div className="text-green-600 font-medium mt-2">{assignMessage}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewProductDetails;
