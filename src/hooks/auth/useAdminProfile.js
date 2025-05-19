import useFetch from "../useFetch";
import { useState } from "react";
import { useRecoilState } from "recoil";
import conf from "../../config/index";
import { toast } from 'react-toastify';
import { adminProfileAtom } from "../../state/adminProfileState";

const useAdminProfile = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState("");
    const [adminProfile, setAdminProfile] = useRecoilState(adminProfileAtom);

    const fetchAdminProfile = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}branchAdmin/getProfile`,
            });
            if (res) {
                setAdminProfile(res?.profile);
                setLoading(false);
            }
        } catch (error) {
            console.error("Error fetching admin profile:", error);
            setLoading(false);
        }
    };

    const updateAdminProfile = async (data) => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "PUT",
                url: `${conf.apiBaseUrl}branchAdmin/updateProfile`,
                data: data,
            });
            if (res) {
                toast.success(res?.message);
                setAdminProfile(res?.branchAdmin);
                setLoading(false);
                return true;
            }
        } catch (error) {
            console.error("Error updating admin profile:", error);
            const errorMessage =
                error.response?.data?.error || "An unexpected error occurred";
            toast.error(errorMessage);
            setLoading(false);
            return false; 
        }
    };

    const resetUpdateAdmin = () => {
        setAdminProfile(null);
    };

    return { fetchAdminProfile, loading, errors, adminProfile, updateAdminProfile, resetUpdateAdmin};
}

export default useAdminProfile