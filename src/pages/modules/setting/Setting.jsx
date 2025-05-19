import React, { use, useEffect } from 'react'
import LeftArrow from '../../../assets/LeftArrow.svg'
import PagePath from "../../../components/PagePath"
import { Link, useNavigate } from 'react-router-dom'
import useSetting from '../../../hooks/setting/useSetting'
import SanitizedHTML from '../../../utils/SanitizedHTML'

const Setting = () => {
  const {
    loading, fetchTermsConditions, fetchPrivacyPolicy, fetchAboutUs,
    terms, policy, aboutUs
  } = useSetting();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTermsConditions();
    fetchPrivacyPolicy();
    fetchAboutUs();
  }, [])

  const goToEditTerm = () => {
    navigate('/settings/terms&conditions');
  };
  const goToEditAboutUs = () => {
    navigate('/settings/aboutus');
  };

  const goToEditPrivacy = () => {
    navigate('/settings/privacypolicy');
  };

  if (loading) {
    return <div className='text-center text-2xl text-gray-700'>Loading...</div>;
  }

  return (
    <div className="min-h-screen w-full bg-[#FFFAFB]">
      {/* Header */}
       <div className="w-full sticky top-0 z-10 pb-8 flex-none bg-[#FFFAFB]">
        <PagePath text="Settings" />
      </div>

      {/* Content wrapper */}
      <div className="space-y-6 max-w-8xl flex-1 pt-4">

        {/* Terms and Conditions Section */}
        <div className="bg-white border border-gray-100 p-6 mb-4 ">
          <div className="flex items-center justify-between mb-4 ">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Terms & Conditions</h2>

          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
            <li>
              <SanitizedHTML html={terms?.description || ''} />
            </li>
          </ul>
          <div className="flex justify-end mt-4">
            <button
              onClick={goToEditTerm}
              className="text-rose-400 border mt-3  mr-4 border-rose-400 px-4 py-1 rounded hover:bg-pink-50 transition">
              View all
            </button>
          </div>
        </div>

        {/* Privacy Policy Section */}
        <div className="bg-white border border-gray-100 p-6 mb-4 ">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Privacy Policy</h2>

          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
            <li>
              <SanitizedHTML html={policy?.description || ''} />
            </li>
          </ul>
          <div className="flex justify-end mt-4">
            <button
              onClick={goToEditPrivacy}
              className="text-rose-400 border mt-3  mr-4 border-rose-400 px-4 py-1 rounded hover:bg-pink-50 transition">
              View all
            </button>
          </div>
        </div>

        {/* About Us Section */}
        <div className="bg-white   border border-gray-100 p-6 ">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">About Us</h2>

          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
            <li>
              <SanitizedHTML html={aboutUs?.description || ''} />
            </li>
          </ul>
          <div className="flex justify-end mt-4">
            <button
              onClick={goToEditAboutUs}
              className="text-rose-400 border mt-3 mr-4 border-rose-400 px-4 py-1 rounded hover:bg-pink-50 transition">
              View all
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Setting

