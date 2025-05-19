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

  if (loading) {
    return (
      <div className="flex items-center h-96">
        <span className="text-rose-400 text-xl font-semibold">Loading...</span>
      </div>
    );
  }

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
      <PagePath path={"/products"} text="View Product" />

      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* First row */}
        <div className="px-6">
          <div className="flex gap-2 my-10 flex-col">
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
              <div
                key={index}
                className="border border-zinc-300 flex items-center w-[40%] py-6 px-5 "
              >
                <img
                  src={img}
                  alt={productDetails?.productName}
                  className="size-30"
                />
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
      </div>
    </div>
  );
};

export default ViewProductDetails;
