import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoveLeft } from "lucide-react";
import profileImg from "../../../assets/profileImg.png";
import PagePath from "../../../components/PagePath";

const EditCustomer = ({ onClose }) => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
    image: null,
  });
  const [profile] = useState({
    fullName: "Jane Cooper",
    gender: "Male",
    email: "example@gmail.com",
    phone: "+919876543210",
    address: "4517 Washington Ave. Manchester, Kentucky 39495"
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
    <>
      <div className="bg-[#FFFAFB] rounded-lg shadow">
        {/* Header */}
        {/* <div className="p-4 shadow-xs rounded-sm mb-3 flex gap-2 py-3 bg-white m-4">
          <button
            onClick={onClose}
            className="cursor-pointer text-lg mr-3 rounded-full border-2 p-1"
          >
            <MoveLeft />
          </button>
          <p className="lg:text-2xl md:text-xl text-sm font-semibold">
            View Customer Info
          </p>
        </div> */}
        <PagePath text="View Customer Info" path="/customers" />

        {/* <div className="bg-white p-4"> */}

        <div className="p-6">
          <div className="flex flex-col mb-6">
            <img
              src={profileImg}
              alt=""
              className="lg:size-40 md:size-30 size-25 my-5 mx-4"
            />
          </div>
          <div>
            <div className="space-y-4 ">
       
                <div className="gap-5 flex my-10">
                  <h2 className="font-medium">Full Name:</h2>
                  <p className="text-md flex items-center font-[400] ">{profile.fullName}</p>
              </div>

              <div className="gap-5 flex my-10">
                  <h2 className="font-medium">Gender</h2>
                  <p className="text-md flex items-center font-[400] ">{profile.gender}</p>
              </div>

              <div className="gap-5 flex my-10">
                  <h2 className="font-medium">Email Address:</h2>
                  <p className="text-md flex items-center font-[400] ">{profile.email}</p>
              </div>


              <div className="gap-5 flex my-10">
                  <h2 className="font-medium">Phone Number:</h2>
                  <p className="text-md flex items-center font-[400] ">{profile.phone}</p>
              </div>

              <div className="gap-5 flex my-10">
                  <h2 className="font-medium">Address:</h2>
                  <p className="text-md flex items-center font-[400] ">{profile.address}</p>
              </div>


            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="font-semibold text-gray-700 mb-2 flex">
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

    </>



  );
};

export default EditCustomer;
