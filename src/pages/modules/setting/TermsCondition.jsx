import React, { useEffect } from 'react'
import PagePath from "../../../components/PagePath"
import useSetting from '../../../hooks/setting/useSetting';
import SanitizedHTML from '../../../utils/SanitizedHTML';

const TermsCondition = () => {
  const { fetchTermsConditions, loading, terms } = useSetting();

  useEffect(() => {
    fetchTermsConditions();
  }, []);

  return (
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      {/* Header */}
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text="Settings" path="/settings" />
      </div>

      {/* Content wrapper */}
      <div className="flex-1 p-6 bg-white">
        {loading ? (
          <div className='text-center py-4 text-xl text-gray-700'>Loading...</div>
        ) : (
          <div className="bg-white p-6 mb-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-medium text-[#262626] mb-3 ml-2 mt-2">Terms & Conditions</h2>
            </div>
            <ul className="list-disc pl-5 text-base font-normal text-[#262626] leading-relaxed text-justify ml-5 mr-4">
              <li>
                <SanitizedHTML html={terms?.description || ''} />
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default TermsCondition