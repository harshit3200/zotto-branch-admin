import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";

const BranchDetails = () => {
  const navigate = useNavigate();

  const goBack = () => {
    navigate('/refer-and-earn');
  };

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col py-4 bg-white">
      <div className="heading flex gap-4 items-center  py-4 px-4 mx-6">
        <h1 className="text-2xl my-4 font-[500]">Branch Details</h1>
      </div>
      <div className="Body text-left bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-2 py-4 flex flex-col gap-2 mx-6">
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
          <div className="flex flex-col gap-5 min-w-[70%]">
            <div className="flex gap-2 w-full">
              <h2 className="font-semibold text-xl capitalize min-w-[70%]">Branch Name:</h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400] mx-4">Supply Wing </p>
              </div>
            </div>
            <div className="flex gap-2 w-full">
              <h2 className="font-semibold text-xl capitalize min-w-[70%]">Branch Manager Name: </h2>
              <div className="relative min-w-[70%]">
                <p className="text-lg my-4 font-[400] mx-4">Wade Warren </p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-wrap items-center justify-between px-6 w-full">
          <div className="flex gap-2 min-w-[70%]">
            <h2 className="font-semibold text-xl capitalize min-w-[70%]">Email Address: </h2>
            <div className="relative min-w-[70%]">
              <p className="text-lg my-4 font-[400] mx-4">example@gmail.com </p>
            </div>
          </div>
        </div>

        {/* Points Left */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
          <div className="flex gap-2 min-w-[70%]">
            <h2 className="font-semibold text-xl capitalize min-w-[70%]">Password: </h2>
            <div className="relative min-w-[70%]">
              <p className="text-lg my-4 font-[400] mx-4">Example@123 </p>
            </div>
          </div>
        </div>

        {/* Amount Receive */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
          <div className="flex gap-2 min-w-[70%]">
            <h2 className="font-semibold text-xl capitalize min-w-[70%]">Phone Number: </h2>
            <div className="relative min-w-[70%]">
              <p className="text-lg mx-4 my-4 font-[400]">+919876543210 </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
          <div className="flex gap-2 min-w-[70%]">
            <h2 className="font-semibold text-xl capitalize min-w-[70%]">Address: </h2>
            <div className="relative min-w-[70%]">
              <p className="text-lg mx-4 my-4 font-[400]">4517 Washington Ave. Manchester, Kentucky 39495</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6 w-full">
          <div className="flex gap-2 min-w-[70%]">
            <h2 className="font-semibold text-xl capitalize min-w-[70%]">Service Pin Code: </h2>
            <div className="relative min-w-[70%]">
              <p className="text-lg mx-4 my-4 font-[400]">39495, 32564, 54698, 48744</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchDetails;
