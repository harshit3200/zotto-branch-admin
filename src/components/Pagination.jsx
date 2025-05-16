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
    <div className="flex items-center justify-center p-2 gap-2 rounded-lg mt-6 hide-scrollbar bg-transparent
">
      {/* Previous Button */}
      <button className="bg-white border px-3 py-2 border-[#FF6584] text-[#FF6584] flex items-center justify-center rounded-lg cursor-pointer"
        onClick={handlePrevClick}
        disabled={currentPage === 1}
      >
        Previous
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
              className={`flex items-center justify-center rounded-lg text-sm font-medium px-4 py-3
        ${page === currentPage ? "bg-[#FF6584] text-white" : "bg-white text-[#FF6584]"
                } hover:bg-[#FF6584] hover:text-white`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          )
        )}

      </div>
      {/* Next Button */}
      <button className="bg-white border px-6 py-2 border-[#FF6584] text-[#FF6584] flex items-center justify-center rounded-lg cursor-pointer"
        onClick={handleNextClick}
        disabled={currentPage === totalPage}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;