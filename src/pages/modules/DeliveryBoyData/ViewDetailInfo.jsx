import React, { useState } from "react";
import LeftArrow from "../../../assets/LeftArrow.svg";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import PagePath from "../../../components/PagePath";

const ViewDetailInfo = () => {
  const navigate = useNavigate();

  const [rows] = useState([
    {
      id: "01",
      date: "12/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 2,
      price: 60,
      totalPrice: "₹120 (Online)",
      deliveryAddress: "123 Main St, Delhi",
    },
    {
      id: "02",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 3,
      price: 60,
      totalPrice: "₹180 (Cash)",
      deliveryAddress: "456 Park Avenue, Mumbai",
    },
    {
      id: "03",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 1,
      price: 60,
      totalPrice: "₹60 (Cash)",
      deliveryAddress: "789 Residency Road, Bangalore",
    },
    {
      id: "04",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 4,
      price: 60,
      totalPrice: "₹240 (Cash)",
      deliveryAddress: "22 Model Town, Chandigarh",
    },
    {
      id: "05",
      date: "14/04/2025",
      product: "Whisper Ultra Soft",
      quantity: 5,
      price: 60,
      totalPrice: "₹300 (Cash)",
      deliveryAddress: "9 Civil Lines, Jaipur",
    },
  ]);

  const [deliveryBoyInfo, setDeliveryBoyInfo] = useState({
    fullName: "John Doe",
    email: "example@gmail.com",
    phone: "+911234567890",
    userId: "UK Rider",
    password: "example@123",
    address: "456 Park Avenue, Mumbai",
    branch: "234 Main St, Delhi",
  });

  const goToSeeAll = () => {
    navigate("/seeAll");
  };

  return (
    <div className="container">
      <div className="bg-white ">
        <PagePath to="/deliveryBoy" title="View Delivery Boy Info" />
      </div>

      <div className="my-3 gap-4 bg-[#FFFFFF] text-gray-600 font-semibold ">
        <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl px-2 py-2 flex flex-col">
          <div className="flex items-center justify-center w-full my-4">
            <img
              src={"https://randomuser.me/api/portraits/men/7.jpg"}
              alt="Back"
              className="w-32 font-bold cursor-pointer rounded-full "
              title="pic"
            />
          </div>
          {/* Input Fields */}
          {[
            { label: "Full Name", value: "fullName" },
            { label: "Email Address", value: "email" },
            { label: "Phone Number", value: "phone" },
            { label: "User ID", value: "userId" },
            { label: "Password", value: "password" },
            { label: "Address", value: "address" },
            { label: "Branch", value: "branch" },
          ].map((field) => (
            <div
              className="flex flex-wrap items-center justify-center px-6 w-full my-3"
              key={field.value}
            >
              <div className="flex w-full lg:w-[65%]">
                <div className="w-[40%] ">
                  <h2 className="font-semibold text-start text-md capitalize">
                    {field.label}:
                  </h2>
                </div>
                <div className="w-[50%]">
                  <input
                    type="text"
                    value={deliveryBoyInfo[field.value]}
                    onChange={(e) =>
                      setDeliveryBoyInfo({
                        ...deliveryBoyInfo,
                        [field.value]: e.target.value,
                      })
                    }
                    className="border px-2 py-1 rounded bg-[#D9D9D9] w-full"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="p-6">
          <div className="overflow-x-auto">
            <div className="flex items-center justify-between  w-full my-4">
              <h2 className="font-semibold text-md text-[#262626] capitalize">
                Previous Delivery Details
              </h2>
              <Link to="/deliveryBoy/seeAll">
                <h3 className="font-semibold text-sm text-[#FF6584] underline capitalize cursor-pointer">
                  See all
                </h3>
              </Link>
            </div>
            <table className="min-w-full rounded-lg border">
              <thead className="text-md">
                <tr className="bg-[#EEEEEE]">
                  <th className="py-3 px-4 text-center">SL.No</th>
                  <th className="py-3 px-4 text-center">Date</th>
                  <th className="py-3 px-4 text-center">Product Name</th>
                  <th className="py-3 px-4 text-center">Quantity</th>
                  <th className="py-3 px-4 text-center">Price</th>
                  <th className="py-3 px-4 text-center">Total Price</th>
                  <th className="py-3 px-4 text-center">Delivery Address</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-sm"
                  >
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.id}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.date}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.product}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.quantity}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      ₹{item.price}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.totalPrice}
                    </td>
                    <td className="py-3 px-4 text-center font-[500]">
                      {item.deliveryAddress}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailInfo;
