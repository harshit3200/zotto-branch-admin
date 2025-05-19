import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useDeliveryBoy from "../../../hooks/deliveryBoyData/useDeliveryBoy";
import PagePath from "../../../components/PagePath";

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
    <div className="w-full h-full flex flex-col h-full bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-8 flex-none bg-[#FFFAFB]">
        {/* <div className="heading flex gap-4 items-center bg-white py-4 px-4 mb-3">
          <h1 className="text-2xl my-4 font-medium ml-3 text-[#262626]">Branch Details</h1>
        </div> */}
         <PagePath title="Branch Details" text="Branch Details" />
      </div>
      {
        loading ? (
          <div className="w-full h-[60vh] flex items-center justify-center text-2xl text-gray-700">
            Loading...
          </div>
        ) : branchDetails ? (
          <div className="Body flex-1 text-left bg-white w-full shadow-xs px-6 py-4 flex flex-col gap-4 mt-3 overflow-auto scrollbar-hide">

            {[
              { label: "Branch Name", value: branchDetails?.branch?.BranchName },
              { label: "Branch Manager Name", value: branchDetails?.branch?.BranchManagerName },
              { label: "Email Address", value: branchDetails?.branch?.Email },
              { label: "Password", value: branchDetails?.branch?.Password },
              { label: "Phone Number", value: branchDetails?.branch?.PhoneNumber },
              { label: "Address", value: branchDetails?.branch?.Address },
              { label: "Service Pin Code", value: branchDetails?.branch?.ServicePinCode },
            ].map((item, idx) => (
              <div key={idx} className="flex w-full items-start gap-4 mt-6">
                <h2 className="font-medium text-xl capitalize w-[30%]">{item.label}:</h2>
                <div className="w-[70%]">
                  <p className="text-lg font-[400]">{item.value || "N/A"}</p>
                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="w-full h-[60vh] flex items-center justify-center text-2xl text-gray-700">
            No Branch Data Found...
          </div>
        )
      }
    </div >
  );
};

export default BranchDetails;
