import { useState } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from 'react-toastify';
import { deliveryBoyCountState, recentOrderState, sellingBrandState,
     totalIncomeState, totalOrderState, totalProductState } from "../../state/dashboardState/dashboardState";

const useDashboard = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [totalOrder, setTotalOrder] = useRecoilState(totalOrderState);
    const [totalDelivery, setTotalDelivery] = useRecoilState(deliveryBoyCountState);
    const [totalIncome, setTotalIncome] = useRecoilState(totalIncomeState);
    const [totalProduct, setTotalProduct] = useRecoilState(totalProductState);
    const [sellingBrand, setSellingBrand] = useRecoilState(sellingBrandState);
    const [recentOrders, setRecentOrders] = useRecoilState(recentOrderState);

  const getDeliveryBoyCount = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdmin/dashboard/deliveryBoyCount`,
      });
      if (res) {
        setLoading(false);
        setTotalDelivery(res);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

    const getOrderCount = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdmin/dashboard/totalOrderCount`
      });
      console.log(res.success);
      if (res.success) {
        setLoading(false);
        setTotalOrder(res);
      } 
    } catch (error) {
        console.log(error);
      toast.error(error.message);
    }
  };

    const getTotalIncome = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdmin/dashboard/delivered-income`,
      });
      if (res) {
        setLoading(false);
        setTotalIncome(res);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

    const getProductCount = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdmin/dashboard/totalProductCount`,
      });
      if (res) {
        setLoading(false);
        setTotalProduct(res);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

    const getSellingBrands = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdmin/dashboard/top-sellingBrands`,
      });
      if (res) {
        setLoading(false);
        setSellingBrand(res?.topDeliveredBrands);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

    const getRecentOrders = async (data) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchAdmin/dashboard/recent-orders?branchName=${data}`,
      });
      if (res) {
        setLoading(false);
        setRecentOrders(res);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return {
   getOrderCount, totalOrder, getDeliveryBoyCount, getProductCount, getRecentOrders, getSellingBrands,
   getTotalIncome, totalDelivery, totalIncome, totalProduct, sellingBrand, recentOrders
  }
}

export default useDashboard;