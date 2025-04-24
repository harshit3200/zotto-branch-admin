const OrderNotificationCard = ({
  user,
  date,
  isRead,
  title,
  description,
  image,
}) => {
  return (
    <div className="w-full flex flex-col md:flex-row justify-between md:justify-around items-start md:items-center rounded-[10px] py-4 px-4 bg-[#FFFAFB] gap-4 md:gap-0">
      {/* User Info */}
      <div className="flex items-center gap-3">
        <img
          className="h-14 w-14 md:h-[78px] md:w-[78px] border rounded-full object-cover"
          src={image}
          alt={`${user}'s avatar`}
        />
        <p className="text-lg md:text-xl font-medium">{user}</p>
      </div>

      {/* Order Content */}
      <div className="flex flex-col gap-2 w-full md:w-3/6 text-start px-1 md:px-4 py-2">
        <h3 className="text-lg md:text-xl leading-5 font-semibold text-[#000000]">
          {title}
        </h3>
        <p className="text-sm md:text-base leading-5 font-normal">
          {description}
        </p>

        <div className="flex flex-col md:flex-row gap-3 md:gap-[100px] mt-2">
          <button className="text-base md:text-xl font-semibold py-2 md:py-2.5 px-4 md:px-5 rounded-[10px] text-white bg-[#FF6584]">
            View Order
          </button>
          <button className="text-base md:text-xl font-semibold py-2 md:py-2.5 px-4 md:px-5 rounded-[10px] text-white bg-[#FF6584] w-full md:w-36">
            Decline
          </button>
        </div>
      </div>

      {/* Date */}
      <div className="flex flex-col items-end text-xs md:text-sm text-gray-600 w-full md:w-auto text-end">
        <p>{date}</p>
      </div>
    </div>
  );
};

export default OrderNotificationCard;
