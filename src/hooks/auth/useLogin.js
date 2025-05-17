import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRecoilState, useSetRecoilState } from "recoil";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from 'react-toastify';
import { adminAuthState, adminResponseAtom } from "../../state/authenticatedState/authenticatedState";

const useLogin = () => {
  const [fetchData] = useFetch();
  const [loading, setLoading] = useState(false);
  const setUserInfo = useSetRecoilState(adminAuthState);
  const [adminResponse, setAdminResponse] = useRecoilState(adminResponseAtom);

  const adminLogin = async (email, password) => {
    const data = { email, password }
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}branchAdmin/login`,
        data,
      });
      console.log(res.success)
      if (res?.success) {
        setLoading(false);
        toast.success(res?.message);
        setAdminResponse(res);
        sessionStorage.setItem("token", res.token);
        sessionStorage.setItem("superAdminName", res?.fullName);
        sessionStorage.setItem("superAdminProfile", res?.profileImage);
        setUserInfo({
          isAuthenticated: true,
        });
        return true;
      } 
    } catch (error) {
      toast.error('Invalid credential');
      console.error("Error fetching Sign in:", error);
      setLoading(false);
      return false;
    }
  }

  const resetAdminLogin = () => {
    setAdminResponse(null);
  };

  return {
    resetAdminLogin, adminResponse, adminLogin, loading,
  }
}

export default useLogin;