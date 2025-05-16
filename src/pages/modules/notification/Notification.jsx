import { useState } from "react";
import OrderNotificationCard from "../../../components/OrderNotificationCard";
import PagePath from "../../../components/PagePath";
import useNotification from "../../../hooks/notification/useNotification";

const notifications = [
  {
    id: 1,
    user: "Priya S",
    date: "06-Jan-2025",
    isRead: false,
    title: "Order Receive",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },
  {
    id: 2,
    user: "Priya S",
    date: "06-Jan-2025",
    isRead: false,
    title: "Order Receive",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },

  {
    id: 3,
    user: "Priya S",
    date: "06-Jan-2025",
    isRead: false,
    title: "Order Receive",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },

  {
    id: 4,
    user: "Priya S",
    date: "06-Jan-2025",
    isRead: false,
    title: "Order Receive",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },

  {
    id: 6,
    user: "Priya S",
    date: "06-Jan-2025",
    isRead: false,
    title: "Order Receive",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },

  {
    id: 5,
    user: "Alex T",
    date: "10-Jan-2025",
    isRead: true,
    title: "Order Delivered",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },

  {
    id: 6,
    user: "Alex T",
    date: "10-Jan-2025",
    isRead: true,
    title: "Order Delivered",
    description:
      "Lorem ipsum dolor sit amet consectetur. Massa cursus ipsum sed etiam vel imperdiet feugiat luctus.",
  },
];

const Notification = () => {
  const [activeTab, setActiveTab] = useState("unread");

  const { loading, readNotification, unReadNotification } = useNotification();
  
  const filtered = notifications.filter((n) =>
    activeTab === "unread" ? !n.isRead : n.isRead
  );

  return (
    <div className="w-full flex flex-col gap-6">
      {/* <div className="flex lg:flex lg:flex-row flex-col gap-30 p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-2xl font-semibold ">Notification</h2>
      </div> */}
      <PagePath
        title="Notification"
        arrowhiddenClass="hidden"
      />

      <div className="grid gap-7 p-3 bg-[#FFFFFF]">
        <div className="flex gap-16  border-b border[#9A9A9A] px-9">
          {["unread", "read"].map((tab) => (
            <button
              className={`text-xl leading-5 font-bold pb-2.5 text-[#000000] capitalize transition-colors duration-200 relative`}
              key={tab}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute left-0 -bottom-0.5 h-[3px] w-full bg-[#FF6584]"></span>
              )}
            </button>
          ))}
        </div>

        <div className=" grid gap-6">
          {filtered.length === 0 ? (
            <p className="text-gray-500 text-center">
              No {activeTab} notifications.
            </p>
          ) : (
            filtered.map((n) => (
              <OrderNotificationCard
                key={n.id}
                user={n.user}
                title={n.title}
                description={n.description}
                date={n.date}
                isRead={n.isRead}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notification;