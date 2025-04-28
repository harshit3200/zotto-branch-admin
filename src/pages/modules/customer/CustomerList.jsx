import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import EditCustomer from "./EditCustomer";
// import { LuArrowUpDown } from "react-icons/lu";
import { VscEye } from "react-icons/vsc";
import PagePath from "../../../components/PagePath";
import PagePath2 from "../../../components/PagePath2"

const customersData = [
  {
    id: 1,
    name: "Jane Cooper",
    phone: "+91999999999",
    address: "lorem25jbFASEUAWrfjjqe",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: 2,
    name: "Devon Lane",
    phone: "+91999999999",
    address: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: 3,
    name: "Jenny Wilson",
    phone: "+91999999999",
    address: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: 4,
    name: "Savannah Nguyen",
    phone: "+91999999999",
    address: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
  },
  {
    id: 5,
    name: "Jacob Jones",
    phone: "+91999999999",
    address: "Lorem ipsum dolor sit amet, consectetur adipisicing elit...",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
];

const CustomerList = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [addCustomer, setAddCustomer] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewCustomer, setViewCustomer] = useState(null);
  // const [ViewCustomerOrder, setViewCustomerOrder] = useState(null);
  const [blockedUsers, setBlockedUsers] = useState({});

  const blockUserHandler = (id) => {
    setBlockedUsers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  console.log(blockedUsers);


  // view customer
  if (viewCustomer) {
    return <EditCustomer onClose={() => setViewCustomer(false)} />;
  }

  const handleSearchTerm = (e) => {
    setSearchTerm(e.target.value);
    // optionally: do filtering or API calls here
  };

  return (
    <div className="w-[100%] bg-[#FFFAFB] ">
      {/* <div className="flex lg:flex lg:flex-row flex-col p-4 shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-xl font-semibold ">Customer List</h2>
        <div className="flex  items-center">
        
        </div>
        
      </div> */}
       <PagePath2
              title="Customer List"
              // showSearch={true}
              searchTerm={searchTerm}
              handleSearchTerm={handleSearchTerm}
              addButtonLink="/customer/addProduct"
              addButtonText="Add "
            />



      <div className="min-h-screen flex flex-col gap-6 rounded-lg shadow-md overflow-x-auto lg:max-w-full bg-white ">
   
      <div className="flex gap-2 items-center">
            <label>Search:</label>
            <input
              type="text"
              placeholder=""
             className="border px-2 py-1 rounded"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden">
            <thead className="bg-[#FF95AA] text-[#FFFFFF]">
              <tr>
                <th className="p-4">SR.No</th>
                <th className="">Full Name</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Full Address</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer, index) => (
                <tr
                  key={customer.id}
                  className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] "
                >
                  <td className="p-4 text-center">{index + 1}</td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <img
                        src={customer.image}
                        alt={customer.name}
                        className="w-15 h-15 rounded-full"
                      />
                      <p className="p-4 text-center">{customer.name}</p>
                    </div>
                  </td>

                  <td className="p-4 text-center">{customer.phone}</td>
                  <td className="p-4 truncate max-w-xs text-center">
                    {customer.address}
                  </td>

                  <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                    <button
                      onClick={() => setViewCustomer(true)}
                      className="text-red-500 cursor-pointer hover:text-red-700"
                    >
                      <VscEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center">
          <span>
            Showing {filteredCustomers.length} of {customersData.length} Entries
          </span>
          <div className="flex gap-2">
            <button className="border px-3 py-1 rounded bg-[#FF95AA] text-white hover:bg-red-600">
              Previous
            </button>
            <span className="border px-3 py-1 rounded bg-[#FF95AA] text-white">1</span>
            <button className="border px-3 py-1 rounded bg-[#FF95AA]  text-white hover:bg-red-600">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerList;
