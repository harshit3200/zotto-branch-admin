import React from "react";
import logo from '../../assets/Logo1.png';
import pana from '../../assets/pana.png';
import { useFormik } from "formik";
import * as Yup from "yup";
import validator from "validator";
import useLogin from "../../hooks/auth/useLogin";
import { useNavigate } from "react-router-dom";

const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const navigate = useNavigate()
  const { adminLogin, loading } = useLogin();

  const handleAdminSubmit = async (values) => {
    try {
      console.log("Submitting with values:", values);
      const sanitizedEmail = validator.trim(values.email);
      const sanitizedPassword = validator.trim(values.password);
      const isSuccess = await adminLogin(sanitizedEmail, sanitizedPassword);
      console.log("isSuccess", isSuccess);
      if (isSuccess) {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const adminLoginFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginValidationSchema,
    onSubmit: handleAdminSubmit,
  });

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
        {/* Left Side - Illustration and Logo */}
        <div className="w-full lg:w-1/2 bg-gray-50 p-10 flex flex-col justify-center items-center relative overflow-hidden">
          <img src={logo} alt="Logo" className=" lg:w-30 w-25 lg:mb-10" />
          <img src={pana} alt="Illustration" className="lg:block md:block hidden size-100" />
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Welcome</h1>
          <h2 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">Branch Admin Login</h2>
          <p className="mb-6 text-gray-600 text-sm lg:text-base">Log in to your account to continue</p>

          <form onSubmit={adminLoginFormik.handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-[90%] p-3 mb-4 border border-rose-400 rounded-full focus:outline-none lg:mb-8"
              value={adminLoginFormik.values.email}
              onChange={adminLoginFormik.handleChange}
              onBlur={adminLoginFormik.handleBlur}
            />
            {adminLoginFormik.touched.email && adminLoginFormik.errors.email ? (
              <div className="text-red-500 text-sm mb-2">{adminLoginFormik.errors.email}</div>
            ) : null}

            <input
              type="password"
              placeholder="Enter your password"
              name="password"
              className="w-[90%] p-3 mb-4 border border-rose-400 rounded-full focus:outline-none"
              value={adminLoginFormik.values.password}
              onChange={adminLoginFormik.handleChange}
              onBlur={adminLoginFormik.handleBlur}
            />
            {adminLoginFormik.touched.password && adminLoginFormik.errors.password ? (
              <div className="text-red-500 text-sm mb-2">{adminLoginFormik.errors.password}</div>
            ) : null}

            <button type="submit"
              className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-0"
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>


  );
}

export default Login;
