import React, { useEffect } from 'react'
import PagePath from "../../../components/PagePath"
import useSetting from '../../../hooks/setting/useSetting';
import SanitizedHTML from '../../../utils/SanitizedHTML';

const AboutUs = () => {
  const { fetchAboutUs, loading, aboutUs } = useSetting();

  useEffect(() => {
    fetchAboutUs();
  }, []);

  if (loading) {
    return <div className='text-center text-2xl text-gray-700'>Loading...</div>;
  }

  console.log("aboutUs", aboutUs);

  return (
    <div className="min-h-screen w-full bg-[#FFFAFB]">
      {/* Header */}
      <div className="w-full sticky top-0 z-10 pb-8 flex-none bg-[#FFFAFB]">
        <PagePath text="Settings" path="/settings" />
      </div>

      {/* Content wrapper */}
      <div className="space-y-6 max-w-8xl mx-3 flex-1">

        {/* Privacy Policy Section */}
        <div className="bg-white   border border-gray-100 p-6 mb-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 ml-2 mt-2">About Us</h2>
          </div>
          {/* Description */}
          <div className="text-gray-700 space-y-2 text-sm leading-relaxed text-justify ml-4 mr-4">
            <SanitizedHTML html={aboutUs?.description || ''} />
          </div>
          
          {/* Images Gallery */}
          {aboutUs?.images?.length > 0 && (
            <div className="mt-6">
              <h3 className="text-md font-semibold text-gray-800 mb-4">Gallery</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {aboutUs.images.map((imageUrl, index) => (
                  <div key={index} className="rounded-lg overflow-hidden shadow-md">
                    <img 
                      src={imageUrl} 
                      alt={`About Us ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null; 
                        e.target.src = "https://via.placeholder.com/300x200?text=Image+Not+Available";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AboutUs

