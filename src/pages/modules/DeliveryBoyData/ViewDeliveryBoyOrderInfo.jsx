import React from 'react'
import { useEffect } from 'react';
import PagePath from '../../../components/PagePath'
import { useParams } from 'react-router-dom';
import useDeliveryBoy from '../../../hooks/deliveryBoyData/useDeliveryBoy';
import product from "../../../assets/product1.png";

const ViewDeliveryBoyOrderInfo = () => {
  const { id } = useParams();
  const { fetchDeliveryBoyOrderInfo, deliveryBoyOrderInfo, resetDeliveryBoyOrderInfo, loading } = useDeliveryBoy();
  useEffect(() => {
    if (id) {
      fetchDeliveryBoyOrderInfo(id);
    }
  }, [id]);

  console.log(deliveryBoyOrderInfo);
  return (
    <div className='min-h-screen w-full flex flex-col bg-[#FFFAFB]'>
      <div className="w-full sticky top-0 z-10 pb-8 bg-[#FFFAFB]">
        <PagePath to="/deliveryBoy" title="View Delivery Boy Order Info" text="View Delivery Boy Order Info" path={`/deliveryboy/seeAll/${deliveryBoyOrderInfo?.orderDetails?.DeliveryBoyId}`} />
      </div>
      <div className="flex-1 bg-white w-full mt-6 overflow-y-auto max-h-[70%]">
        {
          loading ? (<div className="w-full h-[60vh] flex items-center justify-center text-center text-2xl text-gray-700">Loading...</div>) :
            (<div className='p-4 '>
              <div className="flex flex-wrap gap-12 h-auto">
                {
                  deliveryBoyOrderInfo?.orderDetails?.products.map((product, index) => (
                    <div
                      key={index}
                      className="flex flex-col border border-[#919191] items-center justify-center gap-5 rounded-xl sm:min-w-[250px] w-[250px] h-[350px] p-4"
                    >
                      <img
                        src={product.image}
                        alt="Product Image"
                        className="mt-4 h-48 w-48 object-cover"
                      />
                      <div className="flex flex-col gap-2 items-center flex-1 w-full">
                        <p className="text-base font-medium text-center">{product.productName}</p>
                        <div className="flex justify-between text-base font-light w-full p-2">
                          <p>{product.quantity}{product.quantity === 1? " Pad":" Pads"}</p>
                          <p>₹{product.price}</p>
                        </div>
                      </div>

                    </div>
                  ))
                }
              </div>
              <div className="flex flex-col w-full border border-[#919191] mt-6 rounded-xl py-5 px-6 text-xl">
                <div className="w-[80%] justify-start">
                  <div className="flex w-full gap-15 items-center justify-between">
                    <div className='text-xl font-medium tracking-[0.56px] text-left w-[300px] '>Order Placed on :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.orderPlacedOn}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] text-left w-[300px] '>Order Delivered on :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.orderDeliveredOn}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[300px] text-left'>Order Number :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.orderNumber}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[300px] text-left'>User ID :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.userId}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[300px] text-left'>Shipping Address :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.shippingAddress}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[300px] text-left'>Payment Method :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.paymentMethod}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[300px] text-left'>Total Amount :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.totalAmount}</div>
                  </div>
                  <div className="flex w-full gap-15 justify-between items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[300px] text-left'>Delivery Boy Earning :</div>
                    <div className='flex-1 bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>{deliveryBoyOrderInfo?.orderDetails?.deliveryBoyEarning}</div>
                  </div>
                </div>
              </div>


            </div>
            )
        }
      </div>
    </div >
  )
}

export default ViewDeliveryBoyOrderInfo