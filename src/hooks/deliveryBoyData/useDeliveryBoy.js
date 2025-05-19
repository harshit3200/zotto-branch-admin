import React, { useState } from 'react';
import useFetch from '../useFetch';
import { useRecoilState } from 'recoil';
import { deliveryBoyListAtom, deliveryBoyDetailsAtom, branchDetailsAtom, deliveryBoyOrderDetailsAtom } from '../../state/deliveryBoyDataState/deliveryBoyState';
import conf from "../../config/index";
import { toast } from 'react-toastify';

const useDeliveryBoy = () => {
    const [fetchData] = useFetch();
    const [deliveryBoys, setDeliveryBoys] = useRecoilState(deliveryBoyListAtom);
    const [deliveryBoyDetails, setDeliveryBoyDetails] = useRecoilState(deliveryBoyDetailsAtom);
    const [deliveryBoyOrderInfo, setDeliveryBoyOrderInfo] = useRecoilState(deliveryBoyOrderDetailsAtom);
    const [branchDetails, setBranchDetails] = useRecoilState(branchDetailsAtom);
    const [loading, setLoading] = useState(false);

    const fetchDeliveryBoyList = async (limit = 10, page = 1, search, sortOrder = "asc") => {
        setLoading(true);
        setDeliveryBoys({ deliveryBoys: [], totalDeliveryBoys: 0 });
        try {
            const params = new URLSearchParams({
                limit,
                page,
                search,
                sortOrder,
            });
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdminDeliveryBoy/getAllDeliveryBoys?${params}`,
            });
            if (res) {
                setDeliveryBoys(res);
            }
        } catch (error) {
            toast.error("An error occurred while fetching the Delivery Boys.");
        } finally {
            setLoading(false);
        }
    };
    const fetchDeliveryBoyDetails = async (id) => {
        setDeliveryBoyDetails({});
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdminDeliveryBoy/getDeliveryBoyById/${id}`,
            });
            if (res) {
                setDeliveryBoyDetails(res);
            }
        }
        catch (error) {
            toast.error("An error occured while fetching the Delivery Boy Details.");
        }
        finally {
            setLoading(false);
        }
    };
    const resetDeliveryBoyDetails = () => {
        setDeliveryBoyDetails({});
    };
    const fetchDeliveryBoyOrderInfo = async (id) => {
        setDeliveryBoyOrderInfo({});
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdminDeliveryBoy/getOrderDetailsById/${id}`
            });
            if (res) {
                setDeliveryBoyOrderInfo(res);
            }
        }
        catch (error) {
            toast.error("An error occured while fetching the Order Details");
        }
        finally {
            setLoading(false);
        }
    }
    const resetDeliveryBoyOrderInfo = () => {
        setDeliveryBoyOrderInfo({});
    }
    const fetchBranchDetails = async () => {
        setBranchDetails({});
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/branch`,
            });
            if (res) {
                setBranchDetails(res);
            }
        }
        catch (error) {
            toast.error("An error occured while fetching the Branch Details.");
        }
        finally {
            setLoading(false);
        }
    };

    return { deliveryBoys, deliveryBoyDetails, loading, branchDetails, deliveryBoyOrderInfo, fetchDeliveryBoyList, fetchDeliveryBoyDetails, resetDeliveryBoyDetails, fetchDeliveryBoyOrderInfo, resetDeliveryBoyOrderInfo, fetchBranchDetails };
}
export default useDeliveryBoy;
