const OrderNotificationCard = ({
  user,
  date,
  isRead,
  title,
  description,
  image,
}) => {
  return (
    <div
      className="w-full flex justify-around items-center rounded-[10px] py-2.5 px-3 bg-[#FFFAFB]">
      {/* User Info */}
      <div className="flex items-center gap-2.5">
        <img
          className="h-[78px] w-[78px] border rounded-full object-cover"
          src={image}
          alt={`${user}'s avatar`}
        />
        <p className="text-xl font-medium">{user}</p>
      </div>

      {/* Order Content */}
      <div className="flex flex-col gap-2.5 w-3/6 text-start px-4 py-2 rounded-lg">
        <h3 className="text-xl leading-5 font-semibold text-[#000000]">
          {title}
        </h3>
        <p className="text-base leading-5 font-normal">{description}</p>

        <div className="flex gap-[100px]">
          <button className="text-xl leading-5 font-semibold py-[10px] px-5 rounded-[10px] text-white bg-[#FF6584]">
            View Order
          </button>
          <button className="text-xl leading-5 w-36 font-semibold py-2.5 px-5 rounded-[10px] text-white bg-[#FF6584]">
            Decline
          </button>
        </div>
      </div>

      {/* Date */}
      <div className="flex flex-col items-end text-sm text-gray-600">
        <p>{date}</p>
      </div>
    </div>
  );
};

export default OrderNotificationCard;
