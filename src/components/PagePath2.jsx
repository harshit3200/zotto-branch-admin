// components/PageHeader.jsx
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';

const PagePath2 = ({ title, searchTerm, handleSearchTerm, showSearch , showAddButton = true, addButtonLink , addButtonText ,styles=""  }) => {
  return (
    <div className="flex lg:flex justify-between p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
      <h2 className="text-xl font-semibold ">{title}</h2>

      {showSearch ? (
        <div className={!styles? "flex lg:flex lg:flex-row flex-col items-center gap-2" :styles}>
          <div className="flex gap-2 items-center">
            <label>Search:</label>
            <input
              type="text"
              placeholder="Search..."
              className="border p-2 rounded-lg"
              value={searchTerm}
              onChange={handleSearchTerm}
            />
          </div>
        </div>
      ) : null}

      {showAddButton && (
        <Link to={addButtonLink}>
          <button className="bg-[#FF6584] text-white px-6 py-1 rounded flex justify-center min-w-40 items-center gap-2 cursor-pointer my-4 lg:my-0">
            <FaPlus /> {addButtonText}
          </button>
        </Link>
      )}
    </div>
  );
};

export default PagePath2