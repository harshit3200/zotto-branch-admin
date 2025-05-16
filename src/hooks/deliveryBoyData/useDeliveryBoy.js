import React, { useState } from 'react';
import useFetch from '../useFetch';
import { useRecoilState } from 'recoil';
import { deliveryBoyListAtom, deliveryBoyDetailsAtom } from '../../state/deliveryBoyDataState/deliveryBoyState';
import conf from "../../config/index";
import { toast } from 'react-toastify';

const useDeliveryBoy = () => {
    const [fetchData] = useFetch();
    const [deliveryBoys, setDeliveryBoys] = useRecoilState(deliveryBoyListAtom);
    const [deliveryBoyDetails, setDeliveryBoyDetails] = useRecoilState(deliveryBoyDetailsAtom);
    const [loading, setLoading] = useState(false);

    const fetchDeliveryBoyList = async (limit=10, page=1, search, sortOrder="asc") => {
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
    const fetchDeliveryBoyDetails = async(id) => {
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
            console.log("An error occured while fetching the Delivery Boy Details.");
        }
        finally {
            setLoading(false);
        }
    }
    const resetDeliveryBoyDetails = () => {
        setDeliveryBoyDetails(null);
    }
    return { deliveryBoys, deliveryBoyDetails, loading, fetchDeliveryBoyList, fetchDeliveryBoyDetails, resetDeliveryBoyDetails };
}
export default useDeliveryBoy;
