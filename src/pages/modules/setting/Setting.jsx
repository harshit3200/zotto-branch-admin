import React from 'react'
import LeftArrow from '../../../assets/LeftArrow.svg'
import { Link } from 'react-router-dom'
const Setting = () => {


  return (
    <div className="min-h-screen bg-gray-50 p-4   ">
      {/* Header */}
      <div className="heading flex gap-4 items-center bg-white py-4 px-4 mx-4 mb-2 mr-3">
    
            
            {/* <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />         */}
            <div className='flex flex-row justify-between items-center w-full'>
           
            <h1 className="text-3xl my-4 font-[500]">Setting</h1>
           <Link  to='/settings/terms&conditions'> <button className=  "text-[#FF6584] mr-4 border border-[#FF6584]  px-4 py-1 rounded hover:bg-pink-50 transition ml">
              View all
            </button>
            </Link>
            </div>
          </div>
    

      {/* Content wrapper */}
      <div className="space-y-6 max-w-8xl mx-4 mr-5">

        {/* Privacy Policy Section */}
        <div className="bg-white   border border-gray-200 p-6 mb-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Privacy Policy</h2>
            
          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify"> 
            <li>Lorem ipsum dolor sit amet consectetur. Id eleifend diam facilisis 
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat quam, modi corporis eos aspernatur quia animi necessitatibus maiores libero dolorem deleniti rerum nesciunt laudantium perferendis quaerat provident sunt error. Suscipit.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente itaque aspernatur accusamus praesentium ea dignissimos ex minus delectus dolor beatae libero quasi expedita, debitis magni pariatur molestiae iure, similique iste!
            </li>
            <li>Ut egestas ac vulputate aliquam eget. Lobortis quis aliquam nulla egestas...
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis odio dolorem ratione rem qui perferendis consectetur, exercitationem at hic omnis quod inventore aspernatur ipsam sunt rerum nostrum natus voluptates facere!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime quidem dolor quam sapiente corporis similique voluptate quod! Magnam possimus laborum doloribus atque exercitationem minus iste corporis facere sit temporibus.
            </li>
          </ul>
          <div className="flex justify-end mt-4">
          <Link  to='/settings/privacypolicy'><button className="text-pink-600 border mt-3   border-pink-600 px-4 py-1 rounded hover:bg-pink-50 transition">
              View all
            </button>
            </Link>
            </div>
        </div>

        {/* About Us Section */}
        <div className="bg-white   border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">About Us</h2>
            
          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify"> 
            <li>Lorem ipsum dolor sit amet consectetur. Id eleifend diam facilisis 
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat quam, modi corporis eos aspernatur quia animi necessitatibus maiores libero dolorem deleniti rerum nesciunt laudantium perferendis quaerat provident sunt error. Suscipit.
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente itaque aspernatur accusamus praesentium ea dignissimos ex minus delectus dolor beatae libero quasi expedita, debitis magni pariatur molestiae iure, similique iste!
            </li>
            <li>Ut egestas ac vulputate aliquam eget. Lobortis quis aliquam nulla egestas...
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis odio dolorem ratione rem qui perferendis consectetur, exercitationem at hic omnis quod inventore aspernatur ipsam sunt rerum nostrum natus voluptates facere!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo maxime quidem dolor quam sapiente corporis similique voluptate quod! Magnam possimus laborum doloribus atque exercitationem minus iste corporis facere sit temporibus.
            </li>
          </ul>
          <div className="flex justify-end mt-4">
          <Link to='/settings/aboutus'><button className="text-pink-600 border mt-3   border-pink-600 px-4 py-1 rounded hover:bg-pink-50 transition">
              View all
            </button>
            </Link>
            </div>
        </div>

        

      </div>
    




    </div>
  )
}

export default Setting

