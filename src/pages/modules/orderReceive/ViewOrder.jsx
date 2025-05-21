import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import productImg from "../../../assets/product1.png";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import PagePath from "../../../components/PagePath";
import useOrder from "../../../hooks/orderReceive/useOrder";
import { useNavigate } from "react-router-dom";

const ViewProductDetails = () => {
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select Delivery Boy");
  const [selectedBranchId, setSelectedBranchId] = useState(null);
  const [assignMessage, setAssignMessage] = useState("");
  const navigate = useNavigate();

  const { id } = useParams();
  const {
    order,
    fetchBranchOrderById,
    branchOrderDetails,
    loading,
    fetchDeliveryBoyDropdown,
    deliveryBoyList,
    assignDeliveryBoy,
  } = useOrder();

  useEffect(() => {
    fetchBranchOrderById(id);
    fetchDeliveryBoyDropdown();
  }, [id]);
  console.log(branchOrderDetails)
  console.log(deliveryBoyList)

  // console.log('view',branchOrderDetails?.data)

  const handleSelectBranch = (boy) => {
    setSelectedBranch(boy.fullName);
    setSelectedBranchId(boy._id);
    setIsBranchOpen(false);
  };

  const handleAssignDelivery = async () => {
    if (!selectedBranchId) {
      alert("Please select a delivery boy.");
      return;
    }

    try {
      console.log(selectedBranchId)
      const res = await assignDeliveryBoy(id, selectedBranchId);
      setAssignMessage("Delivery assigned successfully!");
    } catch (err) {
      setAssignMessage("Failed to assign delivery.");
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath path="/orderreceive" text="View Order / Assign Delivery" />
      </div>
      <div className="bg-white gap-4 p-6 flex-1">
        {
          loading ? (<div className="text-center text-xl text-gray-700 py-4">Loading...</div>) : (<div className=" bg-white min-w-[75vw] rounded-xl shadow-xs py-4 flex flex-col gap-6">
            {/* Image */}
            <div className="img flex justify-center border border-[#BABABA] w-[180px] items-center p-4">
              <img src={branchOrderDetails?.data?.image || productImg} alt="" className="size-30" />
            </div>

            {/* Details */}
            <div className="mr-12 text-left">
              <div className="text-start">
                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Order ID:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.OrderID}</p>
                </div>
                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Customer Info:</h2>
                  <p className="text-base flex-1">
                    {branchOrderDetails?.data?.customerInfo?.name}<br />
                    +{branchOrderDetails?.data?.customerInfo?.phone} {branchOrderDetails?.data?.customerInfo?.email}<br />
                    Address: {branchOrderDetails?.data?.customerInfo?.address}
                  </p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Branch Info:</h2>
                  <p className="text-base flex-1">
                    {branchOrderDetails?.data?.branchInfo?.name}<br />
                    {branchOrderDetails?.data?.branchInfo?.phone} {branchOrderDetails?.data?.branchInfo?.email}<br />
                    Address: {branchOrderDetails?.data?.branchInfo?.fullAddress}
                  </p>
                </div>
                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Product Code:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.ProductCode || "NA"}</p>
                </div>
                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Product Brand:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.ProductBrand || "NA"}</p>
                </div>
                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Product Name:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.ProductName || "NA"}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Product Sub Type:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.ProductSubType || "No sub type available"}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Product Description:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.ProductDescription || "No description available"}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Size:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.Size || "NA"}</p>
                </div>

                <div className="flex my-4  mt-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Order Quantity:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.OrderQuantity}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Price:</h2>
                  <p className="text-base flex-1">₹ {branchOrderDetails?.data?.Price}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Delivery Type:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.DeliveryType || "Standard Delivery"}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Grand Total:</h2>
                  <p className="text-base flex-1">₹ {branchOrderDetails?.data?.GrandTotal}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Order Status:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.OrderStatus}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Payment Mode:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.PaymentMode || "Cash on Delivery"}</p>
                </div>

                <div className="flex my-10">
                  <h2 className="font-medium text-xl capitalize w-[300px]">Reason:</h2>
                  <p className="text-base flex-1">{branchOrderDetails?.data?.reason || "No reason provided"}</p>
                </div>
              </div>




              {branchOrderDetails?.data?.OrderStatus == "In Process" && (
                <>
                  <div className="gap-2 flex flex-col my-10">
                    <h2 className="font-medium text-xl capitalize text-left">Assign Delivery</h2>
                    <div className="border w-[70%] rounded-base border-zinc-200 bg-white">
                      <button
                        onClick={() => setIsBranchOpen(!isBranchOpen)}
                        className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center mt-2"
                      >
                        {selectedBranch}
                        <span className="text-lg">
                          {isBranchOpen ? <MdOutlineKeyboardArrowUp /> : <IoIosArrowDown />}
                        </span>
                      </button>

                      {isBranchOpen && (
                        <div className="px-4 py-2 border-t text-gray-700 space-y-2 max-h-60 overflow-y-auto">
                          {deliveryBoyList.deliveryBoys?.map((boy) => (
                            <p
                              key={boy._id}
                              className="hover:text-blue-600 cursor-pointer text-left"
                              onClick={() => handleSelectBranch(boy)}
                            >
                              {boy.fullName}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-5">
                    <button
                      onClick={handleAssignDelivery}
                      className="bg-[#FF6584] text-white px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 rounded-lg my-4 cursor-pointer"
                    >
                      Send a Lead
                    </button>
                    <button className="text-[#FF6584] border border-[#FF6584] px-4 py-2 rounded flex justify-center min-w-40 items-center gap-2 rounded-lg my-4 cursor-pointer"
                      onClick={() => { navigate('/orderreceive') }}

                    >
                      Cancel Lead
                    </button>
                  </div>
                  {assignMessage && (
                    <div className="text-green-600 font-medium mt-5">{assignMessage}</div>
                  )}
                </>)}
              {branchOrderDetails?.data?.OrderStatus !== "In Process" && (
                <span
                  className={`${branchOrderDetails?.data?.OrderStatus === "Delivered"
                    ? "text-green-500"
                    : order?.orderStatus === "In Process"
                      ? "text-yellow-500"
                      : order?.orderStatus === "Pending"
                        ? "text-blue-500"
                        : order?.orderStatus === "Cancelled"
                          ? "text-red-500"
                          : order?.orderStatus === "Returned"
                            ? "text-orange-500"
                            : order?.orderStatus === "Refunded"
                              ? "text-purple-500"

                              : "text-red-500"
                    } text-2xl`}
                >
                  {branchOrderDetails?.data?.OrderStatus}
                </span>
              )}
            </div>
          </div>)
        }
      </div>

    </div>

  );
};

export default ViewProductDetails;
