/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";
//dashbord
import Dashbord from "../pages/modules/dashboard/Dashboard.jsx"

// product import
import ProductList from "../pages/modules/product/ProductList.jsx";
import ViewProduct from "../pages/modules/product/ViewProduct.jsx";

// order receive import
import OrderReceive from '../pages/modules/orderReceive/OrderReceive.jsx'
import ViewOrder from '../pages/modules/orderReceive/ViewOrder.jsx'
//Payment import

import MyProfile from "../pages/modules/myprofile/MyProfile.jsx";
import Notification from "../pages/modules/notification/Notification.jsx";

//payment import
import Payments from "../pages/modules/payments/Payments.jsx";
import ViewPayment from "../pages/modules/payments/ViewPayment.jsx";

// customer 
import CustomerList from "../pages/modules/customer/CustomerList.jsx";
import CustomerViewInfo from "../pages/modules/customer/ViewInfo.jsx"
import DeliveryBoy from "../pages/modules/DeliveryBoyData/DeliveryBoy.jsx";
import BranchDetails from "../pages/modules/DeliveryBoyData/BranchDetails.jsx";
import ViewDetailInfo from "../pages/modules/DeliveryBoyData/ViewDetailInfo.jsx";
import SeeAll from "../pages/modules/DeliveryBoyData/SeeAll.jsx";
import ViewDeliveryBoyOrderInfo from "../pages/modules/DeliveryBoyData/ViewDeliveryBoyOrderInfo.jsx";

// setting import 
import Setting from '../pages/modules/setting/Setting.jsx'
import PrivacyPolicy from '../pages/modules/setting/PrivacyPolicy.jsx'
import AboutUs from '../pages/modules/setting/AboutUs.jsx'
import TermsCondition from '../pages/modules/setting/TermsCondition.jsx'
import ViewInfo from "../pages/modules/customer/ViewInfo.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <Dashbord /> </Layout>
        } />
        {/* customers routes */}
        <Route path="/customers" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <CustomerList /> </Layout>
        } />

        <Route path="/customers/viewInfo/:id"element={
          <Layout activeTab={activeTab}setActiveTab={setActiveTab}><CustomerViewInfo/></Layout>
        }/>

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
          path="/products/view-product/:id"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <ViewProduct />
            </Layout>
          }
        />
        <Route
          path="/products/addproduct"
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
        } />
        <Route path="/orderreceive/vieworder" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewOrder /> </Layout>
        } />
        <Route path="/settings" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <Setting /> </Layout>
        } />
        <Route path="/settings/terms&conditions" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <TermsCondition /> </Layout>
        } />
        <Route path="/settings/privacypolicy" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <PrivacyPolicy /> </Layout>
        } />
        <Route path="/settings/aboutus" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <AboutUs /> </Layout>
        } />
        <Route path="/payments/viewpayment" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewPayment /> </Layout>
        } />

        {/* Admin Profile routes */}
        <Route path="/adminprofile" element={
          <Layout> <MyProfile /> </Layout>
        } />

        {/* All Notification routes */}
        <Route path="/notification/all" element={
          <Layout> <Notification /> </Layout>
        } />

        <Route path="/payments" element={
          <Layout> <Payments /> </Layout>
        } />
        <Route path="/payments/viewPayment/:id" element={
          <Layout> <ViewPayment /> </Layout>
        } />

        <Route
          path="/products"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <ProductList />
            </Layout>
          }
        />
        <Route
          path="/products/view-product/:id"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <ViewProduct />
            </Layout>
          }
        />
        <Route
          path="/products/addproduct"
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
        } />
        <Route path="/orderreceive/vieworder" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewOrder /> </Layout>
        } />
        <Route path="/settings" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <Setting /> </Layout>
        } />
        <Route path="/settings/terms&conditions" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <TermsCondition /> </Layout>
        } />
        <Route path="/settings/privacypolicy" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <PrivacyPolicy /> </Layout>
        } />
        <Route path="/settings/aboutus" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <AboutUs /> </Layout>
        } />
        <Route path="/payments/viewpayment" element={
          <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewPayment /> </Layout>
        } />

        {/* Admin Profile routes */}
        <Route path="/adminprofile" element={
          <Layout> <MyProfile /> </Layout>
        } />

        {/* All Notification routes */}
        <Route path="/notification/all" element={
          <Layout> <Notification /> </Layout>
        } />

        <Route path="/payments" element={
          <Layout> <Payments /> </Layout>
        } />
        <Route path="/payments/viewPayment" element={
          <Layout> <ViewPayment /> </Layout>
        } />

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
          path="/deliveryBoy/seeAll/:id"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <SeeAll />
            </Layout>
          }
        />
        <Route
          path="/deliveryBoy/viewDetailInfo/:id"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <ViewDetailInfo />
            </Layout>
          }
        />
        <Route
          path="/deliveryBoy/viewDeliveryBoyOrderInfo/:id"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              < ViewDeliveryBoyOrderInfo/>
            </Layout>
          }
        />

        {/* setting routes */}
        <Route
          path="/settings"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <Setting />
            </Layout>
          }
        />
        <Route
          path="/settings/privacypolicy"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <PrivacyPolicy />
            </Layout>
          }
        />
        <Route
          path="/settings/aboutus"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <AboutUs />
            </Layout>
          }
        />
        <Route
          path="/settings/terms&conditions"
          element={
            <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
              <TermsCondition />
            </Layout>
          }
        />
      </Route>
    </Routes>
  );
};

export default PublicRoute;