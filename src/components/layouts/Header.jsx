/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useRef } from "react";
import { FaRegBell, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { RiArrowDropDownLine } from "react-icons/ri";
import { adminAuthState } from "../../state/authenticatedState/authenticatedState";
import useLogin from "../../hooks/auth/useLogin";
import { useSetRecoilState } from "recoil";
import useNotification from "../../hooks/notification/useNotification";
import useAdminProfile from "../../hooks/auth/useAdminProfile";

const Header = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const imageRef = useRef(null);
  const setAdminInfo = useSetRecoilState(adminAuthState);
  const { resetAdminLogin } = useLogin()
  const { adminProfile } = useAdminProfile()
  console.log("adminProfile", adminProfile)

  const { NotifiCount, fetchNotifiCount } = useNotification()

  useEffect(() => {
    fetchNotifiCount()
  }, [])

  const handleNavigation = (path) => {
    navigate(path);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(event.target) &&
        imageRef.current && !imageRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isOpen]);

  const handleLogout = () => {
    setAdminInfo({ isAuthenticated: false });
    sessionStorage.clear();
    localStorage.clear();
    resetAdminLogin()
    navigate("/");
  };

  return (
    <div className="bg-white  p-4 flex justify-between items-center w-full h-14 px-6 border-gray-200 border-b-2 ">
      {/* Left Section - Search Bar */}
      <div className="relative w-96 ">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="border border-gray-300 bg-white rounded-lg px-4 py-2 w-full pl-10 
                      focus:outline-none focus:ring-2 focus:ring-blue-300 text-black"
            autoComplete="off"
            style={{
              backgroundColor: "white",
            }}
          />
          <CiSearch
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-900"
            size={20}
          />
        </div>
      </div>
      {/* Right Section - Notification & User Profile */}
      <div className="flex items-center">
        {/* Notification Icon */}
        <div className="relative mr-6 cursor-pointer" onClick={() => handleNavigation("/notification/all")}>
          <FaRegBell className="text-black" size={35} />
          {NotifiCount > 0 && (
            <div className="absolute -top-0.5 -right-0.5 text-white bg-red-500 rounded-full w-5 h-5 flex justify-center items-center text-xs">
              {NotifiCount}
            </div>
          )}
        </div>
        {/* Full-Height Divider */}
        <div className="h-[54px] w-[1px] bg-gray-400"></div>
        <div className="flex items-center gap-3 pl-6"
          onClick={() => { setIsOpen(!isOpen); }}
        >
          <img
            src={adminProfile?.profileImage || <FaUser />}
            alt="User"
            className="w-10 h-10 rounded-full border border-gray-300 cursor-pointer"
          />
          <div className="user-info">
            <p className="user-name mb-0">{adminProfile?.fullName}</p>
          </div>
        </div>

        <div className="px-4 cursor-pointer" ref={dropdownRef}>
          <div className="flex" onClick={() => setIsOpen(!isOpen)}>
            <span className="text-black text-sm font-medium"></span>
            <RiArrowDropDownLine
              className={`text-2xl ${isOpen ? " " : "invisible"} `}

            />
          </div>
          {isOpen && (
            <div className="absolute z-50 right-6 top-14 w-35 mr-4 bg-white border border-[#8C8C8C] rounded-b-lg shadow-lg">
              <ul className="">
                <li onClick={() => { navigate("/adminprofile"), setIsOpen(!isOpen) }} className="px-4 py-1 hover:bg-gray-100 text-center cursor-pointer border-b-1 border-[#8C8C8C] ">
                  Account
                </li>
                <li onClick={() => handleLogout()} className="px-4 py-1 hover:bg-gray-100 rounded-b-2xl text-center cursor-pointer">
                  Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
