import React, { useState } from "react";
import { Link } from "react-router-dom";
import LeftArrow from '../../../assets/LeftArrow.svg';
import productImg1 from '../../../assets/product2.png'
import productImg from '../../../assets/product.png'
import PagePath from "../../../components/PagePath";

const ViewProductDetails = () => {
  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
    
          {/* <div className="heading flex gap-4 items-center bg-white py-4 px-4">
    
            <Link to='/products'>
            <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />        
            </Link>
            <h1 className="text-3xl my-4 font-[500]">View Product Details</h1>
          </div> */}

          <PagePath
            to="/products"
            title="View Product"
          />
    
    
          <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
            {/* First row */}
            <div className="px-6">
                <div className="flex gap-2 my-10 flex-col">
                  <h2 className="font-medium text-xl capitalize text-left">Product Name</h2>
                  <p className="text-base flex items-center font-normal border border-zinc-300 p-3">Whisper Ultra Soft</p>
                </div>
                <div className="flex gap-2 my-10 flex-col">
                  <h2 className="font-medium text-xl capitalize text-left">Image</h2>
                  <div className="border border-zinc-300 flex items-center w-[64%]">
                    <img src={productImg1} alt="" className="size-30"/>
                    <img src={productImg} alt="" className="size-26"/>
                    <img src={productImg1} alt="" className="size-30"/>
                  </div>
                </div>
                <div className="flex gap-5">
                    <div className="flex gap-2 my-10 flex-col w-[30%]">
                      <h2 className="font-medium lg:text-xl text-left capitalize ">Brand Name</h2>
                      <p className="text-base flex items-center font-normal border border-zinc-300 p-3">Whisper </p>
                    </div>
                    <div className="flex gap-2 my-10 flex-col w-[30%]">
                      <h2 className="font-medium lg:text-xl text-left capitalize ">Size</h2>
                      <p className="text-base flex items-center font-normal border border-zinc-300 p-3">XL</p>
                    </div>
                    <div className="flex gap-2 my-10  flex-col w-[30%]">
                      <h2 className="font-medium lg:text-xl text-left capitalize ">Quantity In Each Pack</h2>
                      <p className="text-base flex items-center font-normal border border-zinc-300 p-3">8 Pads</p>
                    </div>
                </div>
                <div className="flex gap-2 my-10  flex-col w-[30%]">
                    <h2 className="font-medium lg:text-xl capitalize text-left">Product Code</h2>
                    <p className="text-base flex items-center font-normal border border-zinc-300 p-3">WH8746</p>
                </div>
                <div className="flex gap-2 my-10  flex-col w-[30%]">
                    <h2 className="font-medium lg:text-xl capitalize text-left">Price</h2>
                    <p className="text-base flex items-center font-normal border border-zinc-300 p-3">123</p>
                </div>
                <div className="flex gap-2 my-10 flex-col w-[30%]">
                    <h2 className="font-medium lg:text-xl capitalize text-left">Sub Type</h2>
                    <p className="text-base flex items-center font-normal border border-zinc-300 p-3">Ultra Soft Air Fresh</p>
                </div>
                {/* <div className="flex gap-2 my-10 flex flex-col w-[30%]">
                    <h2 className="font-medium lg:text-2xl capitalize ">Sub Type</h2>
                    <p className="text-md flex items-center font-[400] border border-zinc-300 p-3">Ultra Soft Air Fresh</p>
                </div> */}
                <div className="flex gap-2 my-10 flex-col ">
                    <h2 className="font-medium lg:text-xl capitalize text-left">Product Description</h2>
                    <p className="text-base flex items-center font-normal border text-left border-zinc-300 p-3">Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem ducimus libero, temporibus, excepturi asperiores atque eaque ipsam vero vel eos tempore quis voluptatibus fugiat dolore beatae earum accusantium placeat? Provident!
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem ducimus libero, temporibus, excepturi asperiores atque eaque ipsam vero vel eos tempore quis voluptatibus fugiat dolore beatae earum accusantium placeat? Provident!
                    </p>
                </div>
            </div>
    
          </div>
        </div>
  )
}

export default ViewProductDetails