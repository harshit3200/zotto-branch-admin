import { GrHomeRounded } from "react-icons/gr";
import { MdKeyboardBackspace } from "react-icons/md";
import { BsShop } from "react-icons/bs";
import { PiMapPinAreaFill } from "react-icons/pi";
import { IoSettingsOutline, IoAlertCircle, IoLogOut } from "react-icons/io5";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { useNavigate, useLocation } from "react-router-dom";
// import logo from "../../assets/logo.png";
import { useSetRecoilState } from "recoil";
import { adminAuthState } from "../../state/authenticatedState/authenticatedState";
import useLogin from "../../hooks/auth/useLogin";
// import GeoLocation from "../../assets/GeoLocation.svg"

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const setAdminInfo = useSetRecoilState(adminAuthState);
  const {resetAdmin} = useLogin()


  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogout = () => {
    setAdminInfo({ isAuthenticated: false }); // Update state first
    sessionStorage.clear(); // Clear session storage
    resetAdmin()
    navigate("/"); // Navigate afterward
};


  return (
    <aside
      className={`bg-[#EDDFE1] h-full transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-[300px]"
      } text-white flex flex-col pb-4`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between h-14 border-b-2 px-2 relative ">
        {!isCollapsed && (
          <img
            // src={logo}
            className="m-2 flex justify-center items-center p-2 w-[176px] h-[52px]"
          />
        )}
        <div
          className={`absolute transition-transform duration-300  ${
            isCollapsed ? "left-1/2 -translate-x-1/2" : "right-3"
          }`}
        >
          <MdKeyboardBackspace
            className={`text-[#C02727] cursor-pointer transform transition-transform duration-300  ${
              isCollapsed ? "rotate-180" : "rotate-0"
            }`}
            size={24}
            onClick={toggleSidebar}
          />
        </div>
      </div>

      {/* Sidebar Menu */}
      <section className="space-y-4 bg-[#FF95AA] px-4 text-[20px] flex-grow">
        {[
          {
            icon: <GrHomeRounded size={20} />,
            label: "DashBoard",
            path: "/dashboard",
          },
          {
            icon: <BsShop size={20} />,
            label: "Customers",
            path: "/customers",
          },
          {
            icon: <PiMapPinAreaFill size={25} />,
            label: "Products",
            path: "/products",
          },
          {
            icon: <IoSettingsOutline size={20} />,
            label: "Order Receive",
            path: "/orderreceive",
          },
          {
            icon: <MdOutlinePrivacyTip size={20} />,
            label: "Delivery Boy",
            path: "/deliveryboy",
          },
          {
            icon: <IoAlertCircle size={20} />,
            label: "Branch Details",
            path: "/branchdetails",
          },
          {
            icon: <IoAlertCircle size={20} />,
            label: "Payments",
            path: "/payments",
          },
          {
            icon: <IoAlertCircle size={20} />,
            label: "Setting",
            path: "/settings",
          },
        ].map((item, index) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <div
              key={index}
              onClick={() => item.path && handleNavigation(item.path)}
              className={`flex items-center gap-3 text-sm rounded-lg p-1 cursor-pointer transition-all duration-300 ${
                isActive
                  ? "bg-white text-[#FF95AA] "
                  : "text-white"
              } ${isCollapsed ? "justify-center px-0" : "justify-start"}`}
            >
              <div className="w-6 h-6 flex justify-center items-center">
                {item.icon}
              </div>
              {!isCollapsed && <h1>{item.label}</h1>}
            </div>
          );
        })}
        {/* Logout Button (Moved Up) */}
        <div onClick={()=>handleLogout()}
          className={`flex items-center gap-3 text-sm rounded-lg p-1 cursor-pointer transition-all duration-300 ${
            isCollapsed ? "justify-center px-0" : "justify-start"
          } bg-[#C02727] text-white hover:bg-white hover:text-[#C02727]  mt-32`}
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
