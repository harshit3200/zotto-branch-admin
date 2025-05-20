import { useState } from "react";
const Pagination = ({
  currentPage,
  totalPage,
  itemsPerPageOptions = [10, 15, 20],
  onPageChange,
  onItemsPerPageChange,
}) => {
  const [pageInput, setPageInput] = useState(currentPage);
  const [itemsPerPage, setItemsPerPage] = useState(itemsPerPageOptions[0]);

  const noPages = totalPage <= 0;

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
    <div className="flex items-center justify-center px-2 gap-2 rounded-lg py-2 hide-scrollbar bg-transparent">
      {/* Previous Button */}
      <button
        className="bg-white border px-3 py-2 border-[#FF6584] text-[#FF6584] flex items-center justify-center rounded-lg cursor-pointer"
        onClick={handlePrevClick}
        disabled={noPages || currentPage === 1}  // disabled if no pages or first page
      >
        Previous
      </button>

      {/* Page Numbers */}
      <div className="flex space-x-6 mx-4">
        {!noPages &&
          Array.from({ length: totalPage }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                className={`flex items-center justify-center rounded-lg text-sm font-medium px-4 py-3
                ${page === currentPage ? "bg-[#FF6584] text-white" : "bg-white text-[#FF6584]"}
                hover:bg-[#FF6584] hover:text-white`}
                onClick={() => handlePageClick(page)}
              >
                {page}
              </button>
            )
          )}
      </div>

      {/* Next Button */}
      <button
        className="bg-white border px-6 py-2 border-[#FF6584] text-[#FF6584] flex items-center justify-center rounded-lg cursor-pointer"
        onClick={handleNextClick}
        disabled={noPages || currentPage === totalPage} // disabled if no pages or last page
      >
        Next
      </button>
    </div>
  );
};

export default Pagination
