import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import profileImg from "../../../assets/profileImg.png";

const EditCustomer = ({ onClose }) => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
    image: null,
  });

const customerData = {
  fullName: "Jane Cooper",
  gender: "Male",
  email: "example@gmail.com",
  phone: "+919876543210",
  address: "4517 Washington Ave. Manchester, Kentucky 39495",
  orders: [
    {
      id: 1,
      date: "10/01/2025",
      productName: "Whisper Ultra Soft",
      quantity: 10,
      price: "₹123",
      totalPrice: "₹1230 (Cash)",
    },
    {
      id: 1,
      date: "10/01/2025",
      productName: "Whisper Ultra Soft",
      quantity: 10,
      price: "₹123",
      totalPrice: "₹1230 (Cash)",
    },
    {
      id: 1,
      date: "10/01/2025",
      productName: "Whisper Ultra Soft",
      quantity: 10,
      price: "₹123",
      totalPrice: "₹1230 (Cash)",
    },
  ],
};


  return (
    <div className="">
      {/* Header */}
      <div className="p-4 bg-white shadow-xs rounded-sm mb-3 flex gap-2 py-3">
        <button
          onClick={onClose}
          className="cursor-pointer text-lg mr-3 rounded-full border-2 p-1"
        >
          <MoveLeft />
        </button>
        <p className="lg:text-2xl md:text-xl text-sm font-semibold">
          View Customer Info
        </p>
      </div>
      {/* <div className="bg-white p-4"> */}
       

        <div className="p-6  bg-white rounded-lg shadow">
          <div className="space-y-6">
             <img
          src={profileImg}
          alt=""
          className="lg:size-40 md:size-30 size-25 my-5 mx-4"
        />
            <div className="flex items-center">
              <div className="mr-25 font-semibold text-gray-700">
                Full Name:
              </div>
              <div className="">{customerData.fullName}</div>
            </div>

            <div className="flex items-center ">
              <div className="mr-25 font-semibold text-gray-700">Gender</div>
              <div className="">{customerData.gender}</div>
            </div>

            <div className="flex items-center">
              <div className="mr-25 font-semibold text-gray-700">
                Email Address:
              </div>
              <div className="">{customerData.email}</div>
            </div>

            <div className="flex items-center">
              <div className="mr-25 font-semibold text-gray-700">
                Phone Number:
              </div>
              <div className="">{customerData.phone}</div>
            </div>

            <div className="flex items-center">
              <div className="mr-25 font-semibold text-gray-700">Address:</div>
              <div className="">{customerData.address}</div>
            </div>

            <div>
              <div className="font-semibold text-gray-700 mb-2">
                Latest Order Details:
              </div>
              <div className="border border-gray-300 rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-400">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                        SL.No
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                        Product Name
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                        Quantity
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                        Total Price
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {customerData.orders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {order.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {order.date}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {order.productName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {order.quantity}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {order.price}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {order.totalPrice}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            {/* </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditCustomer;
