
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import useDashboard from "../../../hooks/dashboard/useDashboard";
import { useEffect, useState } from "react";
import useAdminProfile from "../../../hooks/auth/useAdminProfile";

const Dashboard = () => {
  const { getOrderCount, totalOrder, getDeliveryBoyCount, getProductCount, getRecentOrders, getSellingBrands,
    getTotalIncome, totalDelivery, totalIncome, totalProduct, sellingBrand, recentOrders } = useDashboard();
  const [branchName, setBranchName] = useState("Trakin Park");
  const { fetchAdminProfile } = useAdminProfile();
  const id = sessionStorage.getItem("superAdminId");

  useEffect(() => {
    fetchAdminProfile();
    getOrderCount();
    getDeliveryBoyCount();
    getProductCount();
    getRecentOrders(branchName);
    getSellingBrands();
    getTotalIncome();
  }, []);

  // console.log(totalOrder, totalDelivery, totalIncome, totalProduct, sellingBrand, recentOrders);
  const stats = [
    {
      title: "Total Product in Branch",
      value: totalProduct?.totalProducts,
      percentage: totalProduct?.percentIncrease,
      extra: totalProduct?.thisMonthProducts
    },
    {
      title: "Total Delivery Boy",
      value: totalDelivery?.totalDeliveryBoys,
      percentage: totalDelivery?.changePercent,
      extra: totalDelivery?.thisMonthDeliveryBoys
    },
    {
      title: "Total Order",
      value: totalOrder?.totalOrders,
      percentage: totalOrder?.changePercent,
      extra: totalOrder?.thisMonthOrders
    },
    {
      title: "Total Sales",
      value: totalIncome?.totalIncome,
      percentage: totalIncome?.changePercent,
      extra: totalIncome?.thisMonthIncome
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "OrderCancelled":
        return "text-red-500";
      case "In Process":
        return "text-yellow-500";
      case "Announced":
        return "text-green-500";
      default:
        return "text-gray-600";
    }
  };

  return (
    <div className="p-5 bg-[#FFFFFF] ">
      <header className="">
        <h1 className="flex text-2xl font-bold mb-2">Hi,{totalProduct?.branchId?.branchManagerName}</h1>
        <h2 className="flex text-2xl font-bold">
          Welcome To Zotto (Chhatrapati Square) Branch Admin
        </h2>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 ">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-5 rounded-lg shadow-sm border border-[#096DD9] mt-4"
          >
            <h3 className="text-[#212529BF] text-sm text-left">{stat.title}</h3>
            <div className="flex justify-between items-center my-4">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="text-green-600 bg-green-100 border-green-300 text-base">
                {stat.percentage}
              </span>
            </div>
            <p className="text-sm text-[#212529BF]">
              You made an extra{" "}
              <span className="text-green-500">{stat.extra}</span> this month
            </p>
          </div>
        ))}
      </div>

      <div className="w-full p-4">
        <h2 className="text-xl font-medium mb-4 text-left">Top selling Brands</h2>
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
            data={sellingBrand}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="brand" />
            <YAxis domain={[0, 30]} tickCount={5} />
            <Tooltip />
            <Bar dataKey="salesThisMonth" fill="#F7B928" barSize={30} />
            <Bar dataKey="salesLastMonth" fill="#3270CD" barSize={30} />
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
              {/* <th className="pb-3">TRACKING NO.</th> */}
              <th className="pb-3">PRODUCT NAME</th>
              <th className="pb-3">TOTAL ORDER</th>
              <th className="pb-3">STATUS</th>
              <th className="pb-3">TOTAL AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders?.recentOrders?.map((order, index) => (
              <tr key={index} className="border-b border-gray-200">
                {/* <td className="py-3">{order.tracking}</td>  */}
                <td className="py-3">{order.productName}</td>
                <td className="py-3">{order.totalOrder}</td>
                <td className={`py-3 ${getStatusColor(order.status)}`}>
                  {order.status}
                </td>
                <td className="py-3">{order.totalAmount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
