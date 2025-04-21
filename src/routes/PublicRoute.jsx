/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";
//dashbord
import Dashbord from "../pages/modules/dashboard/Dashboard.jsx"

//coustomer
// product import
import ProductList from "../pages/modules/product/ProductList.jsx";
import ViewProduct from "../pages/modules/product/ViewProduct.jsx";

// order receive import
import OrderReceive from '../pages/modules/orderReceive/OrderReceive.jsx'
import ViewOrder from '../pages/modules/orderReceive/ViewOrder.jsx'
import MyProfile from "../pages/modules/myprofile/MyProfile.jsx";
import Notification from "../pages/modules/notification/Notification.jsx";
import Payments from "../pages/modules/payments/Payments.jsx";

import CustomerList from "../pages/modules/customer/CustomerList.jsx";
import DeliveryBoy from "../pages/modules/DeliveryBoyData/DeliveryBoy.jsx";
import BranchDetails from "../pages/modules/DeliveryBoyData/BranchDetails.jsx";
import ViewDetailInfo from "../pages/modules/DeliveryBoyData/ViewDetailInfo.jsx";
import SeeAll from "../pages/modules/DeliveryBoyData/SeeAll.jsx";
import ProductList from "../pages/modules/product/ProductList.jsx";
import ViewProduct from "../pages/modules/product/ViewProduct.jsx";
import OrderReceive from '../pages/modules/orderReceive/OrderReceive.jsx';
import ViewOrder from '../pages/modules/orderReceive/ViewOrder.jsx';
// import UserManagementPanel from "..." // If needed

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
      <Route path="/" element={<Login />} />

      {/* Customer routes */}
      <Route
        path="/customers"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <CustomerList />
          </Layout>
        }
      />

      {/* Product routes */}
      <Route
        path="/products"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <ProductList />
          </Layout>
        }
      />
      <Route
        path="/products/view-product"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <ViewProduct />
          </Layout>
        }
      />

      {/* Order Receive routes */}
      <Route
        path="/orderreceive"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <OrderReceive />
          </Layout>
        }
      />
      <Route
        path="/orderreceive/vieworder"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <ViewOrder />
          </Layout>
        }
      />


      {/* order receive routes */}
      <Route path="/orderreceive" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <OrderReceive /> </Layout> 
      }/>
      <Route path="/orderreceive/vieworder" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewOrder /> </Layout> 
      }/>

     {/* Admin Profile routes */}
     <Route path="/adminprofile" element={
        <Layout> <MyProfile/> </Layout>
     }/>
      
       {/* All Notification routes */}
     <Route path="/notification/all" element={
        <Layout> <Notification/> </Layout>
     }/>

      <Route path="/payments" element={
        <Layout> <Payments/> </Layout>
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
      {/* Delivery Boy / Branch Details / Info */}
      <Route
        path="/deliveryBoy"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <DeliveryBoy />
          </Layout>
        }
      />
      <Route
        path="/branchDetails"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <BranchDetails />
          </Layout>
        }
      />
      <Route
        path="/seeAll"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <SeeAll />
          </Layout>
        }
      />
      <Route
        path="/viewDetailInfo"
        element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
            <ViewDetailInfo />
          </Layout>
        }
      />
    </Routes>
  );
};

export default PublicRoute;
