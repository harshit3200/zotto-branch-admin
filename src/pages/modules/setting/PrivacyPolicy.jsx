import React, { useEffect } from 'react'
import PagePath from "../../../components/PagePath"
import SanitizedHTML from '../../../utils/SanitizedHTML';
import useSetting from '../../../hooks/setting/useSetting';

const PrivacyPolicy = () => {
  const { fetchPrivacyPolicy, loading, policy } = useSetting();

  useEffect(() => {
    fetchPrivacyPolicy();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-white p-5   ">
      {/* Header */}
      <div className="heading flex gap-4 items-center bg-white py-4 px-4 mx-3 mb-3">
        <PagePath text="Privacy Policy" path="/settings" />
      </div>

      {/* Content wrapper */}
      <div className="space-y-6 max-w-8xl mx-3">

        {/* Privacy Policy Section */}
        <div className="bg-white   border border-gray-100 p-6 mb-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 ml-2 mt-2">Privacy Policy</h2>
          </div>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-5 mr-4">
            <li>
               <SanitizedHTML html={policy?.description || ''} />
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy

