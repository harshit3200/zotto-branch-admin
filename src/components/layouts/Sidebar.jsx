import React from "react";
import { MdKeyboardBackspace } from "react-icons/md";
import { IoPeopleOutline } from "react-icons/io5";
import { MdOutlineDashboard } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { FiShoppingBag } from "react-icons/fi";
import { GiScooter } from "react-icons/gi";
import { MdOutlineWarehouse } from "react-icons/md";
import { IoIosCard } from "react-icons/io";
import { IoSettingsOutline, IoLogOut } from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";
import { useSetRecoilState } from "recoil";
import { adminAuthState } from "../../state/authenticatedState/authenticatedState";
import useLogin from "../../hooks/auth/useLogin";
import logo from '../../assets/logo.png'

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const setAdminInfo = useSetRecoilState(adminAuthState);
  const { resetAdminLogin } = useLogin();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    setAdminInfo({ isAuthenticated: false });
    sessionStorage.clear();
    localStorage.clear();
    resetAdminLogin();
    navigate("/");
  };

  return (
    <aside
      className={`h-full relative transition-all duration-300 ${isCollapsed ? "w-20" : "w-[300px]"
        } text-white flex flex-col`}
    >
      {/* Sidebar Header */}
      <div className="shadow-[10px_0_8px_-8px_rgba(0,0,0,0.1)] flex bg-white items-center justify-between h-14 border-b-2 px-2 relative ">
        {!isCollapsed && (
          <img
            src={logo}
            className="m-2 flex justify-center items-center p-2 h-[62px]"
          />
        )}
        <div
          className={`absolute transition-transform duration-300  ${isCollapsed ? "left-1/2 -translate-x-1/2" : "right-3"
            }`}
        >
          <MdKeyboardBackspace
            className={`text-[#FF6584] cursor-pointer transform transition-transform duration-300  ${isCollapsed ? "rotate-180" : "rotate-0"
              }`}
            size={24}
            onClick={toggleSidebar}
          />
        </div>
      </div>

      {/* Sidebar Menu */}
      <section className="space-y-4 bg-[#FF6584] pl-4 pt-5 text-[20px] flex-grow flex flex-col justify-between">
        <div className="flex flex-col gap-5">
          {[
            {
              icon: <MdOutlineDashboard size={20} />,
              label: "DashBoard",
              path: "/dashboard",
            },
            {
              icon: <IoPeopleOutline size={20} />,
              label: "Customers",
              path: "/customers",
            },
            {
              icon: <BsBoxSeam size={25} />,
              label: "Products",
              path: "/products",
            },
            {
              icon: <FiShoppingBag size={20} />,
              label: "Order Receive",
              path: "/orderreceive",
            },
            {
              icon: <GiScooter size={20} />,
              label: "Delivery Boy",
              path: "/deliveryboy",
            },
            {
              icon: <MdOutlineWarehouse size={20} />,
              label: "Branch Details",
              path: "/branchdetails",
            },
            {
              icon: <IoIosCard size={20} />,
              label: "Payments",
              path: "/payments",
            },
            {
              icon: <IoSettingsOutline size={20} />,
              label: "Settings",
              path: "/settings",
            },
          ].map((item, index) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <div
                key={index}
                onClick={() => item.path && handleNavigation(item.path)}
                className={`flex items-center gap-3 text-lg rounded-l-2xl p-1.5 cursor-pointer transition-all duration-300 ${isActive
                  ? "bg-white text-[#FF6584] z-50 shadow-[10px_0_8px_-8px_rgba(0,0,0,0.1)]"
                  : "text-white"
                  } ${isCollapsed ? "justify-center px-0" : "justify-start"}`}
              >
                <div className="w-6 h-6 flex ml-1 justify-center items-center ">
                  {item.icon}
                </div>
                {!isCollapsed && <h1>{item.label}</h1>}
              </div>
            );
          })}
        </div>

        {/* Logout Button */}
        <div onClick={() => handleLogout()}
          className={`flex items-center gap-3 text-lg rounded-l-2xl p-1 cursor-pointer transition-all duration-300 ${isCollapsed ? "justify-center px-0" : "justify-start"
            } text-white hover:bg-white hover:text-[#FF6584] mb-4`}
        >
          <div className="w-6 h-6 flex justify-center items-center">
            <IoLogOut size={20} />
          </div>
          {!isCollapsed && <h1>Logout</h1>}
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;
