
import React from 'react'
import { useNavigate } from 'react-router-dom'
// import LeftArrow from "../../src/assets/LeftArrow.svg";
import { FaRegArrowAltCircleLeft } from "react-icons/fa";

const PagePath = ({ text , path, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(); // Execute custom function if provided
    } else if (path) {
      navigate(path);
    }
  };

  return (
    <div className="flex justify-start gap-5 bg-white shadow-xs rounded-sm text-center items-center px-6 py-3">
      {path && (
        <FaRegArrowAltCircleLeft
          className="scale-150 cursor-pointer"
          onClick={handleClick}
        />
      )}
      <h2 onClick={handleClick} className="text-2xl font-medium cursor-pointer">
        {text}
      </h2>
    </div>
  );
};

export default PagePath;


