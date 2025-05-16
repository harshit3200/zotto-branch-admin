// src/hooks/useOrder.js
import { useEffect, useState } from "react";
import axios from "axios";

const useOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch order list
  const fetchOrders = async () => {
    try {
      const response = await axios.get("https://womens-care-be.onrender.com/api/order/getAllOrders");
      setOrders(response.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  // Assign delivery to order
  const assignDelivery = async (orderId, deliveryPerson) => {
    try {
      const response = await axios.post(`/api/orders/${orderId}/assign`, {
        deliveryPerson,
      });
      return response.data;
    } catch (error) {
      console.error("Error assigning delivery:", error);
      throw error;
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    loading,
    fetchOrders,
    assignDelivery,
  };
};

export default useOrder;
