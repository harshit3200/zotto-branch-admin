import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useDeliveryBoy from "../../../hooks/deliveryBoyData/useDeliveryBoy";

const BranchDetails = () => {
  const { loading, branchDetails, fetchBranchDetails } = useDeliveryBoy();
  const navigate = useNavigate();

  const goBack = () => {
    navigate('/refer-and-earn');
  };

  useEffect(() => {
    fetchBranchDetails();
  }, []);

  return (
    <div className="w-full flex flex-col py-4 bg-grey-100 min-h-full">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4 mb-3">
        <h1 className="text-2xl my-4 font-medium ml-3 text-[#262626]">Branch Details</h1>
      </div>

      {loading ? (
        <div className="w-full h-[60vh] flex items-center justify-center text-2xl text-gray-700">
          Loading...
        </div>
      ) : branchDetails ? (
        <div className="Body flex-1 text-left bg-white min-h-full w-full shadow-xs px-2 py-4 flex flex-col gap-2 mt-3">
          <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
            <div className="flex flex-col gap-5 min-w-[70%]">
              <div className="flex gap-2 w-full">
                <h2 className="font-medium text-xl capitalize min-w-[70%] mt-8">Branch Name:</h2>
                <div className="relative min-w-[70%]">
                  <p className="text-lg my-4 font-[400] mb-0">{branchDetails?.branch?.BranchName || "N/A"}</p>
                </div>
              </div>
              <div className="flex gap-2 w-full">
                <h2 className="font-medium text-xl capitalize min-w-[70%] mt-8">Branch Manager Name:</h2>
                <div className="relative min-w-[70%]">
                  <p className="text-lg my-4 font-[400]">{branchDetails?.branch?.BranchManagerName || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between px-6 w-full">
            <div className="flex gap-2 min-w-[70%]">
              <h2 className="font-medium text-xl capitalize min-w-[70%] mt-8">Email Address:</h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400]">{branchDetails?.branch?.Email || "N/A"}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
            <div className="flex gap-2 min-w-[70%]">
              <h2 className="font-medium text-xl capitalize min-w-[70%] mt-8">Password:</h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400]">{branchDetails?.branch?.Password || "N/A"}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
            <div className="flex gap-2 min-w-[70%]">
              <h2 className="font-medium text-xl capitalize min-w-[70%] mt-8">Phone Number:</h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400]">{branchDetails?.branch?.PhoneNumber || "N/A"}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
            <div className="flex gap-2 min-w-[70%]">
              <h2 className="font-medium text-xl capitalize min-w-[70%] mt-8">Address:</h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400]">{branchDetails?.branch?.Address || "N/A"}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
            <div className="flex gap-2 min-w-[70%]">
              <h2 className="font-semibold text-xl capitalize min-w-[70%] mt-8">Service Pin Code:</h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400]">{branchDetails?.branch?.ServicePinCode || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-[60vh] flex items-center justify-center text-2xl text-gray-700">
          No Branch Data Found...
        </div>
      )}
    </div>
  );
};

export default BranchDetails;
