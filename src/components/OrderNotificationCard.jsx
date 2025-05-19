import { useNavigate } from "react-router-dom";
import useNotification from "../hooks/notification/useNotification";
import { useState } from "react";

const OrderNotificationCard = ({
  id,
  date,
  fullName,
  isRead,
  title,
  description,
  image,

}) => {

  const navigate = useNavigate();
  const { markNotification, fetchNotifiCount } = useNotification();
  const [showDialog, setShowDialog] = useState(false);

  const handleViewOrder = async () => {
    try {
      await markNotification(id);
      await fetchNotifiCount();
      navigate("/orderreceive/vieworder") // Replace with your desired route
    } catch (error) {
      console.error("Error updating notification:", error);
    }
  };

  const handleDecline = async () => {

    try {

      setShowDialog(true);
      // Auto-close dialog after 3 seconds
      setTimeout(() => {
        setShowDialog(false);
      }, 3000);
    } catch (error) {
      console.error("Error updating notification:", error);
    }
    finally {
      await markNotification(id);
      await fetchNotifiCount();
    }
  };


  const formatDate = (dateInput) => {
    const dateObj = new Date(dateInput);
    const day = String(dateObj.getDate()).padStart(2, '0');
    const month = dateObj.toLocaleString('default', { month: 'long' }); // "April"
    const year = dateObj.getFullYear();
    return `${day}-${month}-${year}`;
  };
  return (
    <>
      {/* Card */}
      <div className="w-full flex flex-col md:flex-row justify-between md:justify-around items-start md:items-center rounded-[10px] py-4 px-4 bg-[#FFFAFB] gap-4 md:gap-0 relative z-0">
        {/* User Info */}
        <div className="flex items-center gap-3">
          <img
            className="h-14 w-14 md:h-[78px] md:w-[78px] border rounded-full object-cover"
            src={image}
            alt={`${fullName}'s avatar`}
          />
          <p className="text-lg md:text-xl font-medium">{fullName}</p>
        </div>

        {/* Order Content */}
        <div className="flex flex-col gap-2 w-full md:w-3/6 text-start px-1 md:px-4 py-2">
          <h3 className="text-lg md:text-xl leading-5 font-semibold text-[#000000]">
            {title}
          </h3>
          <p className="text-sm md:text-base leading-5 font-normal">{description}</p>

          {/* Buttons only if NOT read */}
          {!isRead && (
            <div className="flex flex-col md:flex-row gap-3 md:gap-[100px] mt-2">
              <button
                className="text-base md:text-xl font-semibold rounded-[10px] text-white bg-[#FF6584] w-36 h-7"
                onClick={handleViewOrder}
              >
                View Order
              </button>
              <button
                className="text-base md:text-xl font-semibold rounded-[10px] text-white bg-[#FF6584] w-36 h-7"
                onClick={handleDecline}
              >
                Decline
              </button>
            </div>

          )}
        </div>

        {/* Date */}
        <div className="flex flex-col items-end mb-6 text-xs md:text-sm text-gray-600 w-full md:w-auto text-end">
          <p className="text-md">{formatDate(date)}</p>
        </div>
      </div>

      {/* Dialog Box Overlay */}
      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
        >
          <div className="bg-white border border-[#FF6584] px-10 py-8 rounded-xl shadow-md text-center max-w-md w-full flex items-center justify-center h-50">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800"
            >
              Order Has Been Declined !
            </h2>
          </div>
        </div>
      )}
    </>
  );
}

export default OrderNotificationCard;
