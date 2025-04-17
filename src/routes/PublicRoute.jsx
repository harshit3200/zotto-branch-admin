/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";
import CustomerList from "../pages/modules/customer/CustomerList.jsx";
import DeliveryBoy from "../pages/modules/DeliveryBoyData/DeliveryBoy.jsx";
import BranchDetails from "../pages/modules/DeliveryBoyData/BranchDetails.jsx";
import ViewDetailInfo from "../pages/modules/DeliveryBoyData/ViewDetailInfo.jsx";
import SeeAll from "../pages/modules/DeliveryBoyData/SeeAll.jsx";

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      {/* <Route
        path="/"
        element={
          <Login />
        }
      /> */}
      {/* <Route element={<ProtectedRoute />}> */}
      <Route>

        {/* User Management  */}
        <Route
          path="/"
          element={
            <Layout>
             <CustomerList/>
            </Layout>
          }
        />
        <Route
          path="/deliveryBoy"
          element={
            <Layout>
             <DeliveryBoy/>
            </Layout>
          }
        />
        <Route
          path="/branchDetails"
          element={
            <Layout>
             <BranchDetails/>
            </Layout>
          }
        />
        <Route
          path="/seeAll"
          element={
            <Layout>
             <SeeAll/>
            </Layout>
          }
        />
        <Route
          path="/viewDetailInfo"
          element={
            <Layout>
             <ViewDetailInfo/>
            </Layout>
          }
        />

      </Route>
    </Routes>
  )
};

export default PublicRoute;
