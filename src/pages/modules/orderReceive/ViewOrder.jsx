import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
// import ViewImg from '../../../assets/ViewImg.svg';
import productImg from "../../../assets/product1.png";
import { FaPlus } from "react-icons/fa";

import { MdOutlineKeyboardArrowUp } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import PagePath from "../../../components/PagePath";

const ViewProductDetails = () => {
  const [isBranchOpen, setIsBranchOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState("Select ");
  const branch = ["delivery1 ", "delivery2", "delivery3", "delivery4"];

  const handleSelectBrand = (brand) => {
    setSelectedBranch(brand);
    setIsBranchOpen(false);
  };

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4">
      {/* <PagePath to="/orderreceive" title="View Order / Assign Delivery" /> */}
      <PagePath path="/orderreceive" text="View Order / Assign Delivery" />

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* img */}
        <div className="img flex px-6">
          <img src={productImg} alt="" className="size-30" />
        </div>

        {/* First row */}
        <div className="px-6 text-start">
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Order ID:</h2>
            <p className="text-base flex items-center font-[400] ">
              9BDHJBDD158456
            </p>
          </div>
          <div className="flex gap-7 my-10">
            <h2 className="font-medium text-xl capitalize ">Customer Info:</h2>
            <p className="text-base flex items-center font-[400] w-90">
              Brooklyn Simmons +919876543210 example@gmail.com Address: 2715 Ash
              Dr. San Jose, South Dakota 83475
            </p>
          </div>
          <div className="flex gap-7 my-10">
            <h2 className="font-medium text-xl capitalize ">Branch Info:</h2>
            <p className="text-base flex items-center font-[400] w-90">
              Brooklyn Simmons Supply Wing +919876543210 example@gmail.com5
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Product Code:</h2>
            <p className="text-base flex items-center font-[400] ">WH8746</p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Product Brand:</h2>
            <p className="text-base flex items-center font-[400] ">Whisper</p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Product Name:</h2>
            <p className="text-base flex items-center font-[400] ">
              Whisper Ultra Soft
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">
              Product Sub Type:
            </h2>
            <p className="text-base flex items-center font-[400] ">
              Ultra Soft Air Fresh
            </p>
          </div>
          <div className="gap-7 my-10">
            <h2 className="font-medium text-xl capitalize text-left">
              Product Description:
            </h2>
            <p className="text-base flex items-center font-[400] text-left">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam
              ab quaerat ea laudantium sint, eius fugiat at eveniet
              perspiciatis, nulla accusamus aut illo sapiente? Facilis
              exercitationem molestias consectetur autem officia!
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Size:</h2>
            <p className="text-base flex items-center font-[400] ">XL</p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Order Quantity:</h2>
            <p className="text-base flex items-center font-[400] ">15</p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Price:</h2>
            <p className="text-base flex items-center font-[400] ">123</p>
          </div>
          <div className="gap-7 flex my-5">
            <h2 className="font-medium text-xl capitalize">Delivery Type:</h2>
            <p className="text-base flex items-center font-[400] ">
              Emergency(40 Extra)
            </p>
          </div>
          <div className="gap-7 flex my-5">
            <h2 className="font-medium text-xl capitalize">Grand Total:</h2>
            <p className="text-base flex items-center font-[400] ">1865</p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Order Status:</h2>
            <p className="text-base flex items-center font-[400] ">Delivered</p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Payment Mode:</h2>
            <p className="text-base flex items-center font-[400] ">
              Cash On Delivery
            </p>
          </div>
          <div className="gap-7 flex my-10">
            <h2 className="font-medium text-xl capitalize">Reason:</h2>
            <p className="text-base flex items-center font-[400] ">
              Order cancelled from delivery boy
            </p>
          </div>

          <div className="gap-2 flex flex-col my-10">
            <h2 className="font-medium text-xl capitalize text-left">
              Assign Delivery
            </h2>
            <div className="border w-full rounded-base border-zinc-200 bg-white">
              <button
                onClick={() => setIsBranchOpen(!isBranchOpen)}
                className="w-full px-4 py-3 text-left font-semibold text-gray-800 flex justify-between items-center"
              >
                {selectedBranch}
                <span className="text-lg">
                  {isBranchOpen ? (
                    <MdOutlineKeyboardArrowUp className="size-6" />
                  ) : (
                    <IoIosArrowDown />
                  )}
                </span>
              </button>

              {isBranchOpen && (
                <div className="px-4 py-2 border-t text-gray-700 space-y-2">
                  {branch.map((branch) => (
                    <p
                      key={branch}
                      className="hover:text-blue-600 cursor-pointer text-left"
                      onClick={() => handleSelectBrand(branch)}
                    >
                      {branch}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* buttons */}
          <div className="flex gap-5">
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
