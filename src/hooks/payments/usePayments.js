import { useState } from "react";
import useFetch from "../useFetch";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import { toast } from "react-toastify";
import {
    paymentDetailsState,
    paymentListState,
    paymentStatusState
} from "../../state/paymentState/paymentState";

const usePayments = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [paymentList, setPaymentList] = useRecoilState(paymentListState);
    const [paymentDetails, setPaymentDetails] = useRecoilState(paymentDetailsState);
    const [paymentStatus, setPaymentStatus] = useRecoilState(paymentStatusState);

    const fetchPaymentList = async (limit, payment, date, page) => {
        setLoading(true);
        console.log(payment)
        try {
            const params = new URLSearchParams({
                limit: limit,
                paymentMethod: payment,
                date: date,
                page: page
            });
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/payment/payment-history?${params}`,
            });
            if (res) {
                setPaymentList(res);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching orders:", error);
            setLoading(false);
        }
    };

    const fetchPaymentDetails = async (id) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/payment/payment-history/${id}`,
            });
            if (res) {
                setPaymentDetails(res);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching order details:", error);
            setLoading(false);
        }
    };

    const fetchPaymentStatus = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/payment/payment-status`
            });
            if (res) {
                setPaymentStatus(res.paymentMethods);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching order details:", error);
            setLoading(false);
        }
    };

    const resetViewPayment = () => {
        setPaymentDetails([]);
    }

    return {
        fetchPaymentDetails,
        fetchPaymentList,
        fetchPaymentStatus,
        loading,
        paymentList,
        paymentDetails,
        paymentStatus,
        resetViewPayment
    };
};
export default usePayments;
