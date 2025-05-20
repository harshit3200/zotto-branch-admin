import React, { useEffect } from 'react'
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

  return (
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      {/* Header */}
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text="Settings" />
      </div>

      {/* Content wrapper with conditional loading */}
      <div className="bg-white gap-4 flex-1">
        {loading ? (
          <div className='text-center py-4 text-xl text-gray-700'>Loading...</div>
        ) : (
          <>
            {/* Terms and Conditions Section */}
            <div className="bg-white border border-gray-100 mx-0 my-2 p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 text-left">Terms & Conditions</h2>
                <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
                  <li>
                    <SanitizedHTML html={terms?.description || ''} />
                  </li>
                </ul>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={goToEditTerm}
                  className="text-rose-400 border border-rose-400 px-4 py-1 rounded hover:bg-pink-50 transition cursor-pointer">
                  View all
                </button>
              </div>
            </div>

            {/* Privacy Policy Section */}
            <div className="bg-white border border-gray-100 mx-0 my-4 p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 text-left">Privacy Policy</h2>
                <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
                  <li>
                    <SanitizedHTML html={policy?.description || ''} />
                  </li>
                </ul>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={goToEditPrivacy}
                  className="text-rose-400 border border-rose-400 px-4 py-1 rounded hover:bg-pink-50 transition">
                  View all
                </button>
              </div>
            </div>

            {/* About Us Section */}
            <div className="bg-white border border-gray-100 mx-0 my-4 p-6">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-4 text-left">About Us</h2>
                <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
                  <li>
                    <SanitizedHTML html={aboutUs?.description || ''} />
                  </li>
                </ul>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={goToEditAboutUs}
                  className="text-rose-400 border border-rose-400 px-4 py-1 rounded hover:bg-pink-50 transition">
                  View all
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Setting
