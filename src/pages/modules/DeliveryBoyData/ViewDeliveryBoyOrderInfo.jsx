import React from 'react'
import { useEffect } from 'react';
import PagePath from '../../../components/PagePath'
import { useParams } from 'react-router-dom';
import useDeliveryBoy from '../../../hooks/deliveryBoyData/useDeliveryBoy';
import product from "../../../assets/product1.png";

const ViewDeliveryBoyOrderInfo = () => {
  const { id } = useParams();
  const { deliveryBoyDetails, loading, fetchDeliveryBoyDetails } = useDeliveryBoy();
  useEffect(() => {
    // if (deliveryBoyDetails?.previousDeliveryDetails) {
    //   setFilteredOrders(deliveryBoyDetails.previousDeliveryDetails);
    // }
  }, [deliveryBoyDetails]);
  return (
    <div className='min-h-screen w-full flex flex-col bg-[#FFFAFB]'>
      <div className="w-full sticky top-0 z-10 pb-8 bg-[#FFFAFB]">
        <PagePath to="/deliveryBoy" title="View Delivery Boy Order Info" text="View Delivery Boy Order Info" path={`/deliveryboy/seeAll/${id}`} />
      </div>
      <div className="flex-1 bg-white w-full mt-6 overflow-y-auto max-h-[70%]">
        {
          loading ? (<div className="w-full h-[60vh] flex items-center justify-center text-center text-2xl text-gray-700">Loading...</div>) :
            (<div className='p-4 '>
              <div className="flex flex-wrap gap-12 h-auto">
                <div className="flex flex-col border border-[#919191] items-center rounded-xl sm:min-w-[250px] aspect-square py-2">
                  <img src={product} alt="Product Image" className='w-48 object-cover border-none mx-auto' />
                  <div className="flex mt-4 gap-2 flex-col text-[#000000]">
                    <p className='text-base font-medium'>Softcare Sanitary Pads</p>
                    <div className="flex gap-6 justify-between font-normal text-base">
                      <p>15 Pads</p>
                      <p>$123</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border border-[#919191] items-center rounded-xl sm:min-w-[250px] aspect-square py-2">
                  <img src={product} alt="Product Image" className='w-48 object-cover border-none mx-auto' />
                  <div className="flex mt-4 gap-2 flex-col text-[#000000]">
                    <p className='text-base font-medium'>Softcare Sanitary Pads</p>
                    <div className="flex gap-6 justify-between font-normal text-base">
                      <p>15 Pads</p>
                      <p>$123</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border border-[#919191] items-center rounded-xl sm:min-w-[250px] aspect-square py-2">
                  <img src={product} alt="Product Image" className='w-48 object-cover border-none mx-auto' />
                  <div className="flex mt-4 gap-2 flex-col text-[#000000]">
                    <p className='text-base font-medium'>Softcare Sanitary Pads</p>
                    <div className="flex gap-6 justify-between font-normal text-base">
                      <p>15 Pads</p>
                      <p>$123</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border border-[#919191] items-center rounded-xl sm:min-w-[250px] aspect-square py-2">
                  <img src={product} alt="Product Image" className='w-48 object-cover border-none mx-auto' />
                  <div className="flex mt-4 gap-2 flex-col text-[#000000]">
                    <p className='text-base font-medium'>Softcare Sanitary Pads</p>
                    <div className="flex gap-6 justify-between font-normal text-base">
                      <p>15 Pads</p>
                      <p>$123</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col border border-[#919191] items-center rounded-xl sm:min-w-[250px] aspect-square py-2">
                  <img src={product} alt="Product Image" className='w-48 object-cover border-none mx-auto' />
                  <div className="flex mt-4 gap-2 flex-col text-[#000000]">
                    <p className='text-base font-medium'>Softcare Sanitary Pads</p>
                    <div className="flex gap-6 justify-between font-normal text-base">
                      <p>15 Pads</p>
                      <p>$123</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full border border-[#919191] mt-6 rounded-xl py-5 px-6 text-xl">
                <div className="w-[70%] justify-start">
                  <div className="flex w-full gap-15 items-center">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Order Placed on :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>10 January 2025</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Order Delivered on :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>12 January 2025</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Order Number :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>0123456789</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>User ID :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>UK_RIDER</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Shipping Address :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>Rosa Baumbach 09755 MacGyver Neck, New
                      Lavinafurt 50850-0995</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Payment Method :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>UPI</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Total Amount :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>$350</div>
                  </div>
                  <div className="flex w-full gap-15 items-center mt-6">
                    <div className='text-xl font-medium tracking-[0.56px] w-[20%] text-left'>Delivery Boy Earning :</div>
                    <div className='w-[80%] bg-[#D9D9D9] text-left px-6 py-4 rounded-xl'>$30</div>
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