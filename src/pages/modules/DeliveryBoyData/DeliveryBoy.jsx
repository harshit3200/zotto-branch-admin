import React, { useState } from "react";
import { VscEye } from "react-icons/vsc";
import { LuArrowUpDown } from "react-icons/lu";
import { Link } from "react-router-dom";
import PagePath from "../../../components/PagePath";

const DeliveryBoy = () => {
  const [rows] = useState([
    {
      id: "01",
      img: "https://randomuser.me/api/portraits/women/1.jpg",
      fullName: "John Doe",
      phoneNumber: "+911234567890",
      userId: "UK Rider",
    },
    {
      id: "02",
      img: "https://randomuser.me/api/portraits/women/2.jpg",
      fullName: "Jane Smith",
      phoneNumber: "+911234567891",
      userId: "UK Rider",
    },
    {
      id: "03",
      img: "https://randomuser.me/api/portraits/men/3.jpg",
      fullName: "Michael Johnson",
      phoneNumber: "+911234567892",
      userId: "UK Rider",
    },
    {
      id: "04",
      img: "https://randomuser.me/api/portraits/men/4.jpg",
      fullName: "Emily Davis",
      phoneNumber: "+911234567893",
      userId: "UK Rider",
    },
    {
      id: "05",
      img: "https://randomuser.me/api/portraits/men/5.jpg",
      fullName: "David Brown",
      phoneNumber: "+911234567894",
      userId: "UK Rider",
    },
    {
      id: "06",
      img: "https://randomuser.me/api/portraits/women/6.jpg",
      fullName: "Sophia Wilson",
      phoneNumber: "+911234567895",
      userId: "UK Rider",
    },
    {
      id: "07",
      img: "https://randomuser.me/api/portraits/men/7.jpg",
      fullName: "Daniel Lee",
      phoneNumber: "+911234567896",
      userId: "UK Rider",
    },
    {
      id: "08",
      img: "https://randomuser.me/api/portraits/women/8.jpg",
      fullName: "Olivia White",
      phoneNumber: "+911234567897",
      userId: "UK Rider",
    },
  ]);
  

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [rowsPerPage] = useState(10);

  const filteredRows = rows.filter((row) =>
    row.fullName.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

  const paginatedRows = filteredRows.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="w-full grid gap-6">
      {/* Search Bar */}
      <div className="flex items-center bg-white">
        <PagePath
          title="Delivery Boy List"
          arrowhiddenClass="hidden"
        />
      </div>

      <div className="bg-[#FFFFFF] flex p-6 flex-col gap-6 text-gray-600 font-semibold">

      <div className="flex gap-2 items-center">
          <label>Search:</label>
          <input
            type="text"
            className="border px-2 py-1 rounded"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full rounded-lg border table-fixed">
            <thead className="text-lg">
              <tr className="bg-[#FF6584] text-white">
                <th className="w-[19%] py-3 px-4 text-center">SL.No</th>
                <th className="w-[24%] py-3 px-4 text-center">
                  <span className="flex min-w-30 items-center gap-1 justify-center">
                    Full Name <LuArrowUpDown />
                  </span>
                </th>
                <th className="w-[19%] py-3 px-4 text-center">Phone Number</th>
                <th className="w-[19%] py-3 px-4 text-center">User ID</th>
                <th className="w-[19%] py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedRows.length > 0 ? (
                paginatedRows.map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-md"
                  >
                    <td className="w-[19%] py-3 px-4 text-center font-[500]">
                      {item.id}
                    </td>
                    <td className="w-[24%] py-3 px-4 font-[500]">
                      <div className="flex items-center justify-start gap-8">
                        <img
                          src={item.img}
                          alt={item.fullName}
                          className="w-10 h-10 rounded-full"
                        />
                        <span>{item.fullName}</span>
                      </div>
                    </td>
                    <td className="w-[19%] py-3 px-4 text-center font-[500]">
                      {item.phoneNumber}
                    </td>
                    <td className="w-[19%] py-3 px-4 text-center font-[500]">
                      {item.userId}
                    </td>
                    <td className="w-[19%] py-3 px-4 text-center font-[500]">
                      <div className="flex items-center justify-center">
                        <Link to='/deliveryBoy/viewDetailInfo'>
                          <VscEye className="text-xl text-[#FF6584]" />
                        </Link>
                        
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500 italic">
                    No results found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-between items-center text-xl text-gray-700">
          <span>
            Showing{" "}
            {filteredRows.length === 0
              ? 0
              : (page - 1) * rowsPerPage + 1}{" "}
            to{" "}
            {Math.min(page * rowsPerPage, filteredRows.length)} of{" "}
            {filteredRows.length} entries
          </span>

          <div className="flex flex-wrap gap-2 text-[#FF6584] text-lg">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-4 py-2 border border-[#FF6584] rounded-lg disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`p-2 border rounded-lg w-[40px] ${page === idx + 1
                    ? "bg-[#FF6584] text-white"
                    : "text-[#FF6584]"
                  }`}
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages || totalPages === 0}
              className="px-4 py-2 border border-[#FF6584] rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryBoy;
