import { motion } from "framer-motion";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, X } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email")
        .required("Email is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),

    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        setSubmitting(true);

        // TODO: replace with API call
        console.log("Login Data:", values);

        resetForm();

        navigate("/"); // redirect after login
      } catch (error) {
        console.log(error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-xl p-8 relative"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Log in</h1>

          <button
            onClick={() => navigate("/")}
            className="cursor-pointer"
          >
            <X size={28} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-lg font-medium mb-2">
              Email address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full border border-gray-300 rounded-2xl px-5 py-4 text-lg"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-lg font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="w-full border border-gray-300 rounded-2xl px-5 py-4 pr-14 text-lg"
              />

              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-[#4A433D] text-white py-4 rounded-full text-lg font-semibold hover:bg-[#3c3631] transition disabled:opacity-60 cursor-pointer"
          >
            {formik.isSubmitting ? "Logging in..." : "Continue"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-8">
          <div className="flex-1 border-t" />
          <span className="px-4 text-gray-500">or</span>
          <div className="flex-1 border-t" />
        </div>

        {/* Register Section */}
        <div className="text-center">
          <h3 className="font-bold text-xl mb-2">
            New to EstateHub?
          </h3>

          <button
            onClick={() => navigate("/register")}
            className="underline text-lg cursor-pointer"
          >
            Create an account
          </button>
        </div>

        {/* Terms */}
        <p className="text-center text-gray-500 text-sm mt-8 leading-6">
          By creating an account you agree to EstateHub's Terms of Use and Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;