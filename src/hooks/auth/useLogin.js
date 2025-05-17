import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRecoilState, useSetRecoilState } from "recoil";
import conf from "../../config/index";
import useFetch from "../useFetch";
import { toast } from 'react-toastify';
import { adminAuthState, getAdminProfileState } from "../../state/authenticatedState/authenticatedState";

const useLogin = () => {
  const [fetchData] = useFetch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const setUserInfo = useSetRecoilState(adminAuthState);
  const [adminProfile, setAdminProfile] = useRecoilState(getAdminProfileState);
  const [AdminResponse, setSAdminResponse] = useState();

  const adminLogin = async (email, password) => {
    const data = {email, password}
    setLoading(true);
    try {
      const res = await fetchData({
        method: "POST",
        url: `${conf.apiBaseUrl}branchAdmin/login`,
        data,
      });
      console.log(res.success)
      if (res.success) {
        sessionStorage.setItem("token", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4MTMwNjU4YTdiMTlmMmEwZTFkYWExYSIsImlhdCI6MTc0NzM5ODcyMSwiZXhwIjoxNzc4OTU2MzIxfQ.76T9VzYu3_jJL5U76FpvkLbxRgYsxYPzde0Tknkd9EY");
        setLoading(false);
        toast.success(res?.message);
        setUserInfo({
          isAuthenticated: true,
        });
        // navigate("/dashboard");
        return true;

      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error('Invalid credential');
      return false;
    }
  };

  const fetchAdminProfile = async() => {
    setLoading(true);
    try{
        const res = await fetchData({
          method: "GET",
          url : `${conf.apiBaseUrl}branchAdmin/getProfile`
        })
        if(res){
          setLoading(false);
          setAdminProfile(res?.profile);
        }
    }catch(error){
      console.log(error);
      setLoading(false);
    }
  }

  const resetAdmin = () => {
    setSAdminResponse(null);
  };

  return {
    resetAdmin,
    adminLogin, 
    loading,
    fetchAdminProfile,
    adminProfile
  }
}

export default useLogin;