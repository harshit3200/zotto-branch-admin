import { useState } from "react";
import { useRecoilState } from "recoil";
import useFetch from "../useFetch";
import conf from "../../config";
import {
  branchOrdersAtom,
  branchOrderDetailsAtom,
  orderStatusAtom,
  deliveryBoyListAtom,
} from "../../state/orderReceiveState/orderState";

export const useOrder = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);

  const [branchOrders, setBranchOrders] = useRecoilState(branchOrdersAtom);
  const [branchOrderDetails, setBranchOrderDetails] = useRecoilState(branchOrderDetailsAtom);
  const [orderStatuses, setOrderStatuses] = useRecoilState(orderStatusAtom);
  const [deliveryBoyList, setDeliveryBoyList] = useRecoilState(deliveryBoyListAtom);

  const fetchAllBranchOrders = async ({ limit, page, search, sortBy, sortOrder }) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit,
        page,
        search,
        sortBy,
        sortOrder,
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchOrder/all-branch-orders?${params}`,
      });

      if (res) {
        console.log("Fetched Orders:", res); // ✅ Debug
        setBranchOrders(res);
      }
    } catch (error) {
      console.error("Error fetching all branch orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchBranchOrderById = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchOrder/branch-order-details/${id}`,
      });

      if (res) {
        setBranchOrderDetails(res);
      }
    } catch (error) {
      console.error("Error fetching branch order by ID:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderStatuses = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchOrder/order-status`,
      });

      if (res) {
        setOrderStatuses(res);
      }
    } catch (error) {
      console.error("Error fetching order statuses:", error);
    } finally {
      setLoading(false);
    }
  };

  const assignDeliveryBoy = async (orderId, deliveryBoyId) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "PUT",
        url: `${conf.apiBaseUrl}branchOrder/assignDelivery/${orderId}`,
        body: { deliveryBoyId },
      });

      return res;
    } catch (error) {
      console.error("Error assigning delivery boy:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchDeliveryBoyDropdown = async () => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchOrder/DeliveryBoyDropdown`,
      });

      if (res) {
        setDeliveryBoyList(res);
      }
    } catch (error) {
      console.error("Error fetching delivery boy dropdown:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchAllBranchOrders,
    fetchBranchOrderById,
    fetchOrderStatuses,
    assignDeliveryBoy,
    fetchDeliveryBoyDropdown,
    loading,
    branchOrders,
    branchOrderDetails,
    orderStatuses,
    deliveryBoyList,
  };
};

export default useOrder;
