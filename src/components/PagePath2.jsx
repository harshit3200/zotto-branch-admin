import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';

const PagePath2 = ({
  title,
  searchTerm,
  handleSearchTerm,
  showSearch,
  showAddButton = true,
  addButtonLink,
  addButtonText
}) => {
  return (
    <div className="flex justify-between items-center bg-white shadow-xs rounded-sm gap-4 px-6 py-6">
      <h2 className="text-2xl font-medium">{title}</h2>

      {showSearch && (
        <div className={`flex items-center gap-4 ${!showAddButton ? "w-[50vw]" : ""}`}>
          <label>Search:</label>
          <input
            type="text"
            placeholder="Search..."
            className="border p-2 rounded-lg"
            value={searchTerm}
            onChange={handleSearchTerm}
          />
        </div>
      )}

      {showAddButton && (
        <Link to={addButtonLink}>
          <button className="bg-[#FF6584] text-white px-6 py-2 rounded flex items-center gap-2 min-w-40 cursor-pointer">
            <FaPlus /> {addButtonText}
          </button>
        </Link>
      )}
    </div>
  );
};

export default PagePath2;
