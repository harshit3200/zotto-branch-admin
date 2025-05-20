import React, { useEffect } from 'react'
import PagePath from "../../../components/PagePath"
import SanitizedHTML from '../../../utils/SanitizedHTML';
import useSetting from '../../../hooks/setting/useSetting';

const PrivacyPolicy = () => {
  const { fetchPrivacyPolicy, loading, policy } = useSetting();

  useEffect(() => {
    fetchPrivacyPolicy();
  }, []);

  return (
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      {/* Header */}
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text="Settings" path="/settings" />
      </div>

      <div className="flex-1 p-6 bg-white">
        {loading ? (
          <div className='text-center py-4 text-xl text-gray-700'>Loading...</div>
        ) : (
          <div className="space-y-6 max-w-8xl flex-1 pt-4">
            {/* Privacy Policy Section */}
            <div className="bg-white border border-gray-100 p-6 mb-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-medium text-[#262626] mb-3 ml-2 mt-2">Privacy Policy</h2>
              </div>
              <ul className="list-disc pl-5 text-[#262626] space-y-2 text-base font-normal leading-relaxed text-justify ml-5 mr-4">
                <li>
                  <SanitizedHTML html={policy?.description || ''} />
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PrivacyPolicy
