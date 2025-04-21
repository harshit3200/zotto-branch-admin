/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Layout from "../components/layouts/Layout.jsx";
import Login from "../pages/auth/Login.jsx";
/*Setting import */
import Setting from "../pages/modules/setting/Setting.jsx";
import TermsCondition from "../pages/modules/setting/TermsCondition.jsx";
import PrivacyPolicy from "../pages/modules/setting/PrivacyPolicy.jsx";
import AboutUs from "../pages/modules/setting/AboutUs.jsx";
import CustomerList from '../pages/modules/customer/CustomerList.jsx'

// product import
import ProductList from "../pages/modules/product/ProductList.jsx";
import ViewProduct from "../pages/modules/product/ViewProduct.jsx";

// order receive import
import OrderReceive from '../pages/modules/orderReceive/OrderReceive.jsx'
import ViewOrder from '../pages/modules/orderReceive/ViewOrder.jsx'
//Payment import
import ViewPayment from "../pages/modules/payment/ViewPayment.jsx";

const PublicRoute = () => {
  const [activeTab, setActiveTab] = useState("/");

  return (
    <Routes>
      <Route path="/" element={ <Login /> }/>
      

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
      <Route path="/settings" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <Setting /> </Layout> 
      }/>
      <Route path="/settings/terms&conditions" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <TermsCondition /> </Layout> 
      }/>
      <Route path="/settings/privacypolicy" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <PrivacyPolicy /> </Layout> 
      }/>
      <Route path="/settings/aboutus" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <AboutUs /> </Layout> 
      }/>
       <Route path="/payments/viewpayment" element={ 
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}> <ViewPayment /> </Layout> 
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
