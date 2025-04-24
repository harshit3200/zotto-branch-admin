import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Pagination = ({
  currentPage,
  totalPage,
  itemsPerPageOptions = [10, 15, 20],
  onPageChange,
  onItemsPerPageChange,
}) => {
  const [pageInput, setPageInput] = useState(currentPage);
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[0]);

  const handlePrevClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
      setPageInput(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPage) {
      onPageChange(currentPage + 1);
      setPageInput(currentPage + 1);
    }
  };

  const handleItemsPerPageChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setItemsPerPage(value);
    onItemsPerPageChange(value);
  };

  const handlePageClick = (pageNumber) => {
    onPageChange(pageNumber);
  };

  return (
    <div className="flex items-center justify-center bg-white p-2 gap-2 rounded-lg shadow-md mt-6 w-[500px] h-[50px] hide-scrollbar
">
      {/* Previous Button */}
      <button className="bg-[#C02727] text-white w-[30px] h-[30px] flex items-center justify-center rounded-lg hover:bg-red-700"
        onClick={handlePrevClick}
        disabled={currentPage === 1}
      >
        <IoIosArrowBack size={16} />
      </button>

      {/* Page Numbers */}
      <div className="flex space-x-6 mx-4">
        {/* {[1, 2, "...", 9, 10].map((page, index) => (
          <button
            key={index}
            className={`w-[30px] h-[30px] flex items-center justify-center rounded-lg text-sm font-medium ${
              page === 1 ? "bg-white text-[#C02727]" : "bg-[#C02727] text-white"
            } hover:bg-red-700 hover:text-white`}
          >
            {page}
          </button>
        ))} */}
        {Array.from({ length: totalPage }, (_, index) => index + 1).map(
          (page) => (
            <button
              key={page}
              className={`w-[30px] h-[30px] flex items-center justify-center rounded-lg text-sm font-medium 
                ${page === currentPage ? "bg-white text-[#C02727]" : "bg-[#C02727] text-white"
                } hover:bg-red-700 hover:text-white`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          ))}
      </div>
      {/* Next Button */}
      <button className="bg-[#C02727] text-white w-[30px] h-[30px] flex items-center justify-center rounded-lg hover:bg-red-700"
        onClick={handleNextClick}
        disabled={currentPage === totalPage}
      >
        <IoIosArrowForward size={16} />
      </button>
    </div>
  );
};

export default Pagination;