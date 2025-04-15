/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";

import CustomerList from '../pages/modules/customer/CustomerList.jsx'

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route path="/" element={ <Login /> }/>
      
      <Route path="/customers" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <CustomerList /> </Layout> }/>
      
      
      {/* <Route element={<ProtectedRoute />}>
    
        <Route
          path="/example"
          element={
            <Layout
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            >
              <UserManagementPanel />
            </Layout>
          }
        />

      </Route> */}
    </Routes>
  )
};

export default PublicRoute;
