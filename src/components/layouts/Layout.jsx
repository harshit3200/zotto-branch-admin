import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = ({ children, hideSidebarAndHeader = false }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className=" flex h-screen w-full bg-[#FFFAFB] relative overflow-y-auto scrollbar-hide">
      {/* bg-[#F2F3F5] */}
      {!hideSidebarAndHeader && (
        <Sidebar
          isCollapsed={isCollapsed}
          toggleSidebar={() => setIsCollapsed(!isCollapsed)}
        />
      )}

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {!hideSidebarAndHeader && <Header />}

        <main className="flex-1 overflow-y-auto scrollbar-hide m-6 bg-[#FFFAFB]">

          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
