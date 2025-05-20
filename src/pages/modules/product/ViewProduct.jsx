import React, { useState, useEffect, use } from "react";
import { Link, useParams } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import productImg1 from "../../../assets/product2.png";
import productImg from "../../../assets/product.png";
import PagePath from "../../../components/PagePath";
import useProduct from "../../../hooks/product/useProduct";

const ViewProductDetails = () => {
  const { id } = useParams();
  const { fetchProductById, productDetails, loading } = useProduct();

  useEffect(() => {
    fetchProductById(id);
  }, [id]);
  console.log("productDetails", productDetails);


  return (
    <div className="w-full h-full flex flex-col bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath path={"/products"} text="View Product" />
      </div>
      <div className="bg-white gap-4 p-6 flex-1">
        {
          loading?(<div className="text-center text-xl text-gray-700 py-4">Loading...</div>):
          (
            <div className = "Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs  flex flex-col gap-6">
          {/* First row */ }
          <div className="flex gap-2 my-5 flex-col">
          <h2 className="font-medium text-xl capitalize text-left">
            Product Name
          </h2>
          <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
            {productDetails?.productName}
          </p>
        </div>
        <div className="flex gap-2 my-10 flex-col">
          <h2 className="font-medium text-xl capitalize text-left">Image</h2>
          {productDetails?.image?.map((img, index) => (
            <div className="flex flex-wrap gap-4">
              {productDetails?.image?.map((img, index) => (
                <div
                  key={index}
                  className="border border-zinc-300 flex items-center justify-center p-4 max-w-full max-w-full rounded"
                >
                  <img
                    src={img}
                    alt={`${productDetails?.productName}-${index}`}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              ))}
            </div>

          ))}
        </div>
        <div className="flex gap-5">
          <div className="flex gap-2 my-10 flex-col w-[30%]">
            <h2 className="font-medium lg:text-xl text-left capitalize ">
              Brand Name
            </h2>
            <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
              {productDetails?.brandName}
            </p>
          </div>
          <div className="flex gap-2 my-10 flex-col w-[30%]">
            <h2 className="font-medium lg:text-xl text-left capitalize ">
              Size
            </h2>
            <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
              {productDetails?.size}
            </p>
          </div>
          <div className="flex gap-2 my-10  flex-col w-[30%]">
            <h2 className="font-medium lg:text-xl text-left capitalize ">
              Quantity In Each Pack
            </h2>
            <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
              {productDetails?.quantityInEachPack}
            </p>
          </div>
        </div>
        <div className="flex gap-2 my-10  flex-col w-[30%]">
          <h2 className="font-medium lg:text-xl capitalize text-left">
            Product Code
          </h2>
          <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
            {productDetails?.productCode}
          </p>
        </div>
        <div className="flex gap-2 my-10  flex-col w-[30%]">
          <h2 className="font-medium lg:text-xl capitalize text-left">
            Price
          </h2>
          <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
            {productDetails?.price}
          </p>
        </div>
        <div className="flex gap-2 my-10 flex-col w-[30%]">
          <h2 className="font-medium lg:text-xl capitalize text-left">
            Sub Type
          </h2>
          <p className="text-base flex items-center font-normal border border-zinc-300 p-3">
            {productDetails?.subType}
          </p>
        </div>
        {/* <div className="flex gap-2 my-10 flex flex-col w-[30%]">
                    <h2 className="font-medium lg:text-2xl capitalize ">Sub Type</h2>
                    <p className="text-md flex items-center font-[400] border border-zinc-300 p-3">Ultra Soft Air Fresh</p>
                </div> */}
        <div className="flex gap-2 my-10 flex-col ">
          <h2 className="font-medium lg:text-xl capitalize text-left">
            Product Description
          </h2>
          <p className="text-base flex items-center font-normal border text-left border-zinc-300 p-3">
            {productDetails?.productDescription}
          </p>
        </div>

      </div>
      )
        }
    </div>

    </div >
  );
};

export default ViewProductDetails;
