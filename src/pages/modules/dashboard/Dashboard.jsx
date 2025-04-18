import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Product in Branch",
      value: "20,520",
      percentage: "59.3%",
      extra: "35,000",
    },
    {
      title: "Total Delivery Boy",
      value: "700",
      percentage: "70.5%",
      extra: "8,900",
    },
    {
      title: "Total Order",
      value: "18,800",
      percentage: "27.4%",
      extra: "1,943",
    },
    {
      title: "Total Sales",
      value: "¥35,078",
      percentage: "27.4%",
      extra: "$20,395",
    },
  ];
const data = [
    {
      name: 'Whisper',
      thisMonth: 195,
      previousMonth: 125
    },
    {
      name: 'Stayfree',
      thisMonth: 90,
      previousMonth: 40
    },
    {
      name: 'Nine',
      thisMonth: 140,
      previousMonth: 80
    },
    {
      name: 'Proeasy',
      thisMonth: 120,
      previousMonth: 150
    },
    {
      name: 'Sofy',
      thisMonth: 130,
      previousMonth: 170
    },
    {
      name: 'Stay Sure',
      thisMonth: 145,
      previousMonth: 98
    }
  ];
  const brands = [
    { name: "Whisper", current: 125, previous: 90 },
    { name: "Stayfree", current: 90, previous: 40 },
    { name: "Nine", current: 40, previous: 30 },
    { name: "Processy", current: 30, previous: 20 },
    { name: "Sofy", current: 25, previous: 15 },
    { name: "Stay Sure", current: 15, previous: 10 },
  ];

  const orders = [
    {
      tracking: "84564564",
      product: "Whisper Ultra",
      quantity: 2,
      status: "Rejected",
      amount: "¥240",
    },
    {
      tracking: "84564564",
      product: "Stayfree",
      quantity: 2,
      status: "Pending",
      amount: "¥240",
    },
    {
      tracking: "84564564",
      product: "Nine",
      quantity: 9,
      status: "Announced",
      amount: "¥240",
    },
    {
      tracking: "84864864",
      product: "TOTAL ORDER",
      quantity: 13,
      status: "TOTAL AMOUNT",
      amount: "¥720",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Rejected":
        return "text-red-500";
      case "Pending":
        return "text-orange-500";
      case "Announced":
        return "text-green-500";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="p-5 font-sans ">
      <header className="">
        <h1 className="flex text-2xl font-bold mb-2">Hi, Ayush</h1>
        <h2 className="flex text-2xl font-bold">
          Welcome To Zotto (Chhatrapati Square) Branch Admin
        </h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-gray-100 p-5 rounded-lg shadow-sm border-green-400"
          >
            <h3 className="text-gray-600 text-sm">{stat.title}</h3>
            <div className="flex justify-between items-center my-4">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="text-green-600 bg-green-100 border-green-300 text-base">
                {stat.percentage}
              </span>
            </div>
            <p className=" text-sm">
              You made an extra{" "}
              <span className="text-green-500">{stat.extra}</span> this month
            </p>
          </div>
        ))}
      </div>

      {/* <div className="bg-white p-5 rounded-lg shadow-sm mb-8">
        <h2 className="text-xl font-bold mb-5">Top selling Brands</h2>
        <div className="flex gap-5 mb-3">
          <span className="text-green-600 font-bold">This Month</span>
          <span className="text-gray-500 font-bold">Previous Month</span>
        </div>
        {brands.map((brand, index) => (
          <div key={index} className="flex items-center mb-3">
            <div className="flex-1 flex gap-1">
              <div
                className="h-5 bg-green-500 rounded"
                style={{ width: `${brand.current}px` }}
              ></div>
              <div
                className="h-5 bg-gray-300 rounded"
                style={{ width: `${brand.previous}px` }}
              ></div>
            </div>
            <span className="w-32 ml-5">{brand.name}</span>
          </div>
        ))}
      </div> */}

      <div className="w-full p-4">
        <h2 className="text-xl font-medium mb-4">Top selling Brands</h2>
        <div className="flex items-center mb-4">
          <div className="flex items-center mr-6">
            <div className="w-4 h-4 bg-yellow-400 mr-2"></div>
            <span>This Month</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-blue-500 mr-2"></div>
            <span>Previous Month</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis domain={[0, 200]} tickCount={5} />
            <Tooltip />
            <Bar dataKey="thisMonth" fill="#F7B928" barSize={30} />
            <Bar dataKey="previousMonth" fill="#3270CD" barSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <h2 className="text-xl font-bold mb-5 justify-self-start">
        Recent Orders
      </h2>
      <div className="bg-white p-5 rounded-lg shadow-sm border-black">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="pb-3 text-left">TRACKING NO.</th>
              <th className="pb-3 text-left">PRODUCT NAME</th>
              <th className="pb-3 text-left">TOTAL ORDER</th>
              <th className="pb-3 text-left">STATUS</th>
              <th className="pb-3 text-left">TOTAL AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="py-3">{order.tracking}</td>
                <td className="py-3">{order.product}</td>
                <td className="py-3">{order.quantity}</td>
                <td className={`py-3 ${getStatusColor(order.status)}`}>
                  {order.status}
                </td>
                <td className="py-3">{order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
