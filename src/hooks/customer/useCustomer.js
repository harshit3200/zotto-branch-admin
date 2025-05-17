import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import {
  customersAtom,
  customerDetailsAtom,
} from "../../state/customerState/customerState";
import { toast } from "react-toastify";

const useCustomer = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const [branchcustomers, setBranchcustomers] = useRecoilState(customersAtom);
  const [customerDetails, setCustomerDetails] =
    useRecoilState(customerDetailsAtom);

    const fetchCustomers = async (limit, page, search,sortOrder) => {
    setCustomerDetails(null);
    setLoading(true);

    try {
      const params = new URLSearchParams({
        limit: limit,
        page: page,
        search: search,
        sortOrder: sortOrder,
      });

      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchCustomer/getAll-customers?${params}`,
      });
      if (res) {
        console.log(res);
        setBranchcustomers(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching customers:", error);
      setLoading(false);
    }
}

  const fetchCustomerDetails = async (id) => {
    setLoading(true);
    try {
      const res = await fetchData({
        method: "GET",
        url: `${conf.apiBaseUrl}branchCustomer/customer/${id}`,
      });
      if (res) {
        setCustomerDetails(res);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching customer details:", error);
      setLoading(false);
    }
  };

    const resetCustomer = () => {
    setCustomerDetails(null);
  };

  return{
    fetchCustomers,
    fetchCustomerDetails,
    branchcustomers,
    customerDetails,
    loading,
    resetCustomer
  }



}




export default useCustomer;