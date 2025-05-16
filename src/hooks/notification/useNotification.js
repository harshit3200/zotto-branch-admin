import { useEffect, useState } from 'react'
import useFetch from '../useFetch'
import { toast } from 'react-toastify';
import conf from '../../config';
import { useRecoilState } from 'recoil';
import {
    countNotificationAtom,
    readNotificationAtom,
    unReadNotificationAtom,
} from '../../state/notificationState/notificationState';

const useNotification = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [NotifiCount, setNotifiCount] = useRecoilState(countNotificationAtom);
    const [readNotification, setReadNotification] = useRecoilState(readNotificationAtom);
    const [unReadNotification, setUnReadNotification] = useRecoilState(unReadNotificationAtom);

    const fetchNotifiCount = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/notification/getNotificationCount`
            });
            if (res.success) {
                setLoading(false);
                toast?.success(res.message);
                setNotifiCount(res.count);
            }
        } catch (err) {
            toast.error(err.message);
            setLoading(false);
        }
    };

    // Fetching read notification
    const fetchReadNotification = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/notification/getReadNotification`
            });
            if (res.success) {
                setLoading(false);
                toast?.success(res.message);
                setReadNotification(res);
            }
        } catch (err) {
            toast.error(err.message);
            setLoading(false);
        }
    };

    // Fetching unread notification
    const fetchUnReadNotification = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/notification/getUnreadNotification`
            });
            if (res.success) {
                setLoading(false);
                toast?.success(res.message);
                setUnReadNotification(res);
            }
        } catch (err) {
            toast.error(err.message);
            setLoading(false);
        }
    };
    // Marking notification as read
    const markNotification = async (id) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}branchAdmin/notification/updateStatus/${id}`
            });
            if (res.success) {
                setLoading(false);
                toast?.success(res.message);
            }
        } catch (err) {
            toast.error(err.message);
            setLoading(false);
        }
    };
    
    return {
        fetchNotifiCount,
        fetchReadNotification,
        fetchUnReadNotification,
        markNotification,
        NotifiCount,
        readNotification,
        unReadNotification,
        loading
    }
}

export default useNotification