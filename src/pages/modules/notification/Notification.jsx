import { useEffect, useState } from "react";
import OrderNotificationCard from "../../../components/OrderNotificationCard";
import PagePath from "../../../components/PagePath";
import useNotification from "../../../hooks/notification/useNotification";
import PagePath2 from "../../../components/PagePath2";

const Notification = () => {
  const [activeTab, setActiveTab] = useState("unread");

  const {
    fetchReadNotification,
    fetchUnReadNotification,
    readNotification,
    unReadNotification,
  } = useNotification();

  useEffect(() => {
    fetchReadNotification();
    fetchUnReadNotification();

  }, []);

  const rawList =
    activeTab === "unread"
      ? unReadNotification?.notifications || []
      : readNotification?.notifications || [];

  return (
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text="Notification" />
      </div>
      <div className="bg-white gap-4 p-6 flex-1">
        <div className="grid gap-7 p-3 bg-[#FFFFFF]">
          {/* Tab Buttons */}
          <div className="flex gap-16 border-b border-[#9A9A9A] px-9">
            {["unread", "read"]?.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-xl leading-5 font-bold pb-2.5 text-[#000000] capitalize transition-colors duration-200 relative`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute left-0 -bottom-0.5 h-[3px] w-full bg-[#FF6584]"></span>
                )}
              </button>
            ))}
          </div>

          {/* Notifications */}
          <div className="grid gap-6">
            {rawList?.length === 0 ? (
              <p className="text-gray-500 text-center">
                No {activeTab} notifications.
              </p>
            ) : (
              rawList?.map((n) => (
                <OrderNotificationCard
                  key={n?._id}
                  id={n?._id}
                  image={n?.image}
                  fullName={n?.fullName}
                  title={n?.title}
                  description={n?.message}
                  date={new Date(n?.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                  isRead={n?.isRead}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
