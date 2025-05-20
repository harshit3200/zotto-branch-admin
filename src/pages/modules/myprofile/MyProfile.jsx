import React, { useEffect, useState } from "react";
import useAdminProfile from "../../../hooks/auth/useAdminProfile";
import PagePath from "../../../components/PagePath";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaUser, FaEdit, FaSave } from "react-icons/fa";

const MyProfile = () => {
  const { adminProfile, updateAdminProfile, loading } = useAdminProfile();
  const [profileImage, setProfileImage] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (adminProfile?.profileImage) {
      setProfileImage(adminProfile.profileImage);
    }
  }, [adminProfile]);

  const formik = useFormik({
    initialValues: {
      fullName: adminProfile?.fullName || "",
      phoneNumber: adminProfile?.phoneNumber || "",
      email: adminProfile?.email || "",
      branchName: adminProfile?.branchName || "",
      address: adminProfile?.address || "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      fullName: Yup.string().required("Name is required"),
      address: Yup.string().required("Address is required"),
    }),
    onSubmit: async (values) => {
      const formData = new FormData();
      formData.append("fullName", values.fullName);
      formData.append("address", values.address);
      if (imageFile) {
        formData.append("profileImage", imageFile);
      }

      await updateAdminProfile(formData);
      setIsEditing(false);
      setImageFile(null);
    },
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const fields = [
    { label: "Name", name: "fullName", editable: true },
    { label: "Contact no.", name: "phoneNumber", editable: false },
    { label: "Email Id.", name: "email", editable: false },
    { label: "Branch Name", name: "branchName", editable: false },
    { label: "Address", name: "address", editable: true },
  ];

  return (
    <div className="flex flex-col w-full h-full bg-[#FFFAFB]">
      <div className="w-full sticky top-0 z-10 pb-4 flex-none bg-[#FFFAFB]">
        <PagePath text={!isEditing ? ("My Profile") : ("Edit My Profile")} path="/dashboard" />
      </div>
      <div className="bg-white gap-4 p-6 flex-1">
        <div className="w-full px-6 py-8 flex flex-col-reverse md:flex-row items-start gap-8 bg-white rounded-lg shadow-sm">
          {/* Input Fields Section */}
          <div className="w-full md:w-3/4 flex flex-col gap-6">
            <div className="grid gap-6">
              {fields.map((field, index) => (
                <div
                  key={index}
                  className="flex flex-col text-start sm:flex-row sm:items-center gap-2 sm:gap-x-6"
                >
                  <label
                    htmlFor={field.name}
                    className="text-base sm:text-lg md:text-xl font-semibold text-black sm:w-[35%]"
                  >
                    {field.label}
                  </label>
                  <div className="w-full sm:w-[50%]">
                    <input
                      id={field.name}
                      name={field.name}
                      className={`w-full p-2 rounded-lg ${isEditing && field.editable
                        ? "bg-white border border-gray-300"
                        : "bg-gray-100"
                        }`}
                      type="text"
                      value={formik.values[field.name]}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      disabled={!isEditing || !field.editable}
                    />
                    {formik.touched[field.name] && formik.errors[field.name] && (
                      <div className="text-red-500 text-sm">
                        {formik.errors[field.name]}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons - Properly aligned with input fields */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mt-2 sm:pl-[36%] sm:ml-[15px]">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 bg-[#FF6584] text-white px-4 py-2 rounded-lg hover:bg-[#FF6584]/80 w-full sm:w-auto"
                >
                  <FaEdit /> Edit Profile
                </button>
              ) : (
                <button
                  type="submit"
                  onClick={formik.handleSubmit}
                  disabled={loading}
                  className="flex items-center gap-2 bg-[#FF6584] text-white px-4 py-2 rounded-lg hover:bg-[#FF6584]/80 disabled:bg-gray-400 w-full sm:w-auto"
                >
                  <FaSave /> {loading ? "Updating..." : "Update Profile"}
                </button>
              )}
            </div>
          </div>
          {/* Image Section */}
          <div className="shrink-0 flex flex-col items-center gap-4 w-full md:w-auto">
            <div className="relative">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Admin"
                  className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-[#FF6584] object-cover"
                />
              ) : (
                <div className="w-36 h-36 md:w-40 md:h-40 rounded-full border-4 border-[#FF6584] bg-gray-100 flex items-center justify-center">
                  <FaUser className="text-gray-500 text-4xl" />
                </div>
              )}
              {isEditing && (
                <label className="absolute bottom-0 right-0 bg-[#FF6584] text-white p-2 rounded-full cursor-pointer hover:bg-blue-600">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <FaEdit />
                </label>
              )}
            </div>
            {isEditing && imageFile && (
              <p className="text-sm text-gray-600">New image selected</p>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default MyProfile;