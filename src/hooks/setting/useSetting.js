import React, { useState } from 'react'
import useFetch from '../useFetch';
import { useRecoilState } from 'recoil';
import conf from '../../config/index';
import { aboutUsAtom, userPolicyAtom, userTermsAtom } from '../../state/settingState/settingState';

const useSetting = () => {
    const [fetchData] = useFetch();
    const [loading, setLoading] = useState(false);
    const [terms, setTerms] = useRecoilState(userTermsAtom);
    const [policy, setPolicy] = useRecoilState(userPolicyAtom);
    const [aboutUs, setAboutUs] = useRecoilState(aboutUsAtom);

    const fetchTermsConditions = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getTerms`,
            });

            if (res) {
                setTerms(res?.data);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchPrivacyPolicy = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getPrivacy`,
            });

            if (res) {
                setPolicy(res?.data);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchAboutUs = async () => {
        setLoading(true);
        try {
            const res = await fetchData({
                method: "GET",
                url: `${conf.apiBaseUrl}settings/getAboutUs`,
            });
            if (res) {
                setAboutUs(res?.data);
            }
        } catch (error) {
            console.error("Error fetching terms and conditions:", error);
        } finally {
            setLoading(false);
        }
    };


    return {
        loading, fetchTermsConditions, fetchPrivacyPolicy, fetchAboutUs,
        terms, policy, aboutUs
    }
}

export default useSetting