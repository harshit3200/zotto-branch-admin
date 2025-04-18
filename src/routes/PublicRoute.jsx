/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";
//dashbord
import Dashbord from "../pages/modules/dashboard/Dashboard.jsx"

//coustomer
import CustomerList from '../pages/modules/customer/CustomerList.jsx'
// product import
import ProductList from "../pages/modules/product/ProductList.jsx";
import ViewProduct from "../pages/modules/product/ViewProduct.jsx";

// order receive import
import OrderReceive from '../pages/modules/orderReceive/OrderReceive.jsx'
import ViewOrder from '../pages/modules/orderReceive/ViewOrder.jsx'

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route path="/" element={ <Login /> }/>
      //dashboard
      <Route path="/dashboard" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <Dashbord /> </Layout> 
      }/>
      {/* customers routes */}
      <Route path="/customers" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <CustomerList /> </Layout> 
      }/>


      {/* product routes */}
      <Route path="/products" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ProductList /> </Layout> 
      }/>
      <Route path="/products/view-product" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewProduct /> </Layout> 
      }/>


      {/* order receive routes */}
      <Route path="/orderreceive" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <OrderReceive /> </Layout> 
      }/>
      <Route path="/orderreceive/vieworder" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewOrder /> </Layout> 
      }/>
      
      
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
