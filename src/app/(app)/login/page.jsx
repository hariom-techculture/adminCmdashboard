// "use client";
// import React, { useState } from "react";
// import { Button, TextField, Paper } from "@mui/material";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";
// import Cookies from "js-cookie";
// import { Eye, EyeOff, Lock, User, Shield } from "lucide-react";
// import { useAuth } from "@/Context/AuthContext";

// const LoginPage = () => {
//     const {login} = useAuth()
//     const [formData, setFormData] = useState({ identifier: "", password: "" });
//     const [loading, setLoading] = useState(false);
//     // const [errors, setErrors] = useState({});
//     const [showPassword, setShowPassword] = useState(false);
//     const router = useRouter();

//     const handleChange = (e) => {
//         setFormData(prev => ({
//             ...prev,
//             [e.target.name]: e.target.value,
//         }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!formData.identifier || !formData.password) {
//             toast.error("Please enter username/email and password");
//             return;
//         }

//         try {
//             setLoading(true);
//             const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/admin-login`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify(formData),
//             });

//             const result = await res.json();
//             console.log(result);

//             if (result.success) {
//                 toast.success("Login successful!");
//                 // Cookies.set("admin_token", result.token, { expires: 1 });
//                 // Cookies.set("admin_user", JSON.stringify(result.user), { expires: 1 });
//                 await login(result);
//                 router.replace("/");
//             } else {
//                 toast.error(result.message || "Invalid credentials");
//             }
//         } catch (err) {
//             toast.error("Something went wrong");
//             console.error(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
//             {/* Background decoration */}
//             <div className="absolute inset-0 overflow-hidden">
//                 <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
//                 <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
//             </div>

//             <div className="relative w-full max-w-md">
//                 {/* Main login card */}
//                 <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/20 p-8 transform hover:scale-[1.02] transition-all duration-300">
//                     {/* Header */}
//                     <div className="text-center mb-8">
//                         <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 shadow-lg">
//                             <Shield className="w-8 h-8 text-white" />
//                         </div>
//                         <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
//                             Admin Portal
//                         </h1>
//                         <p className="text-gray-600 dark:text-gray-400 mt-2">
//                             Sign in to access your dashboard
//                         </p>
//                     </div>

//                     <form className="space-y-6" onSubmit={handleSubmit}>
//                         {/* Username/Email Field */}
//                         <div className="space-y-2">
//                             <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                                 Username or Email
//                             </label>
//                             <div className="relative">
//                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                     <User className="h-5 w-5 text-gray-400" />
//                                 </div>
//                                 <input
//                                     type="text"
//                                     name="identifier"
//                                     value={formData.identifier}
//                                     onChange={handleChange}
//                                     className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
//                                     placeholder="Enter your username or email"
//                                     required
//                                 />
//                             </div>
//                         </div>

//                         {/* Password Field */}
//                         <div className="space-y-2">
//                             <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
//                                 Password
//                             </label>
//                             <div className="relative">
//                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                     <Lock className="h-5 w-5 text-gray-400" />
//                                 </div>
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     name="password"
//                                     value={formData.password}
//                                     onChange={handleChange}
//                                     className="w-full pl-10 pr-12 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
//                                     placeholder="Enter your password"
//                                     required
//                                 />
//                                 <button
//                                     type="button"
//                                     className="absolute inset-y-0 right-0 pr-3 flex items-center"
//                                     onClick={() => setShowPassword(!showPassword)}
//                                 >
//                                     {showPassword ? (
//                                         <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
//                                     ) : (
//                                         <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
//                                     )}
//                                 </button>
//                             </div>
//                         </div>

//                         {/* Submit Button */}
//                         <button
//                             type="submit"
//                             disabled={loading || !formData.identifier || !formData.password}
//                             className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:hover:transform-none transition-all duration-200 flex items-center justify-center space-x-2"
//                         >
//                             {loading ? (
//                                 <>
//                                     <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
//                                     <span>Signing in...</span>
//                                 </>
//                             ) : (
//                                 <span>Sign In</span>
//                             )}
//                         </button>
//                     </form>

//                     {/* Footer */}
//                     <div className="mt-6 text-center">
//                         <p className="text-xs text-gray-500 dark:text-gray-400">
//                             Secure admin access • Protected by authentication
//                         </p>
//                     </div>
//                 </div>

//                 {/* Additional security note */}
//                 <div className="mt-4 text-center">
//                     <p className="text-xs text-gray-500 dark:text-gray-400">
//                         🔒 This is a secure admin portal. Unauthorized access is prohibited.
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default LoginPage;

"use client";
import React, { useState } from "react";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
// import { Eye, EyeOff, Lock, User, Shield } from "lucide-react";
import { useAuth } from "@/Context/AuthContext";
import Image from "next/image";

import {
  User,
  Lock,
  Eye,
  EyeOff,
  Shield,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const LoginPage = () => {
  const { login, isAuthenticated, authLoading } = useAuth();
  const [formData, setFormData] = useState({ identifier: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      router.replace("/dashboard");
      // router.push("/dashboard");
    }
  }, [isAuthenticated, authLoading]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.identifier || !formData.password) {
      toast.error("Please enter username/email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/admin/auth/admin-login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();

      if (result.success) {
        toast.success("Login successful!");
        await login(result);
        router.push("/dashboard");
        // Don't manually navigate here - AuthContext will handle it
      } else {
        toast.error(result.message || "Invalid credentials");
      }
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Show loading while checking auth status
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // // Don't render login form if already authenticated
  // if (isAuthenticated) {
  //     return null;
  // }

  // return (
  //   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
  //     {/* Background decoration */}
  //     <div className="absolute inset-0 overflow-hidden">
  //       <div className="absolute -top-40 -right-32 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
  //       <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
  //     </div>

  //     <div className="relative w-full max-w-md">
  //       {/* Main login card */}
  //       <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/20 p-8 transform hover:scale-[1.02] transition-all duration-300">
  //         {/* Header */}
  //         <div className="text-center mb-8">
  //           <div className="mb-6 text-center">
  //             <img
  //               src="/logo.png" // or the updated filename like /adeb69c3-ce44-420d-bfaa-3dbc4e563bcb.png
  //               alt="Logo"
  //               className="mx-auto w-40 h-auto object-contain"
  //             />
  //           </div>
  //           <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
  //             Admin Portal
  //           </h1>
  //           <p className="text-gray-600 dark:text-gray-400 mt-2">
  //             Sign in to access your dashboard
  //           </p>
  //         </div>

  //         <form className="space-y-6" onSubmit={handleSubmit}>
  //           {/* Username/Email Field */}
  //           <div className="space-y-2">
  //             <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
  //               Username or Email
  //             </label>
  //             <div className="relative">
  //               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
  //                 <User className="h-5 w-5 text-gray-400" />
  //               </div>
  //               <input
  //                 type="text"
  //                 name="identifier"
  //                 value={formData.identifier}
  //                 onChange={handleChange}
  //                 className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
  //                 placeholder="Enter your username or email"
  //                 required
  //                 disabled={loading}
  //               />
  //             </div>
  //           </div>

  //           {/* Password Field */}
  //           <div className="space-y-2">
  //             <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
  //               Password
  //             </label>
  //             <div className="relative">
  //               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
  //                 <Lock className="h-5 w-5 text-gray-400" />
  //               </div>
  //               <input
  //                 type={showPassword ? "text" : "password"}
  //                 name="password"
  //                 value={formData.password}
  //                 onChange={handleChange}
  //                 className="w-full pl-10 pr-12 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white/50 dark:bg-gray-700/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
  //                 placeholder="Enter your password"
  //                 required
  //                 disabled={loading}
  //               />
  //               <button
  //                 type="button"
  //                 className="absolute inset-y-0 right-0 pr-3 flex items-center"
  //                 onClick={() => setShowPassword(!showPassword)}
  //                 disabled={loading}
  //               >
  //                 {showPassword ? (
  //                   <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
  //                 ) : (
  //                   <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors" />
  //                 )}
  //               </button>
  //             </div>
  //           </div>

  //           {/* Submit Button */}
  //           <button
  //             type="submit"
  //             disabled={loading || !formData.identifier || !formData.password}
  //             className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:hover:transform-none transition-all duration-200 flex items-center justify-center space-x-2"
  //           >
  //             {loading ? (
  //               <>
  //                 <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
  //                 <span>Signing in...</span>
  //               </>
  //             ) : (
  //               <span>Sign In</span>
  //             )}
  //           </button>
  //         </form>

  //         {/* Footer */}
  //         <div className="mt-6 text-center">
  //           <p className="text-xs text-gray-500 dark:text-gray-400">
  //             Secure admin access • Protected by authentication
  //           </p>
  //         </div>
  //       </div>

  //       {/* Additional security note */}
  //       <div className="mt-4 text-center">
  //         <p className="text-xs text-gray-500 dark:text-gray-400">
  //           🔒 This is a secure admin portal. Unauthorized access is prohibited.
  //         </p>
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Main login card */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 transform transition-all duration-500 hover:shadow-3xl hover:scale-[1.01]">
          {/* Header with logo */}
          <div className="text-center mb-8">
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="Uttrakhand Bharti Portal"
                  width={176} // e.g. 44 * 4 (based on `w-44` Tailwind)
                  height={100} // approximate height
                  className="object-contain drop-shadow-lg"
                />
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-2xl blur-xl -z-10"></div>
              </div>
            </div>

            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-700 to-indigo-700 bg-clip-text text-transparent mb-2">
              Admin Portal
            </h1>
            <p className="text-slate-600 text-lg font-medium">
              Sign in to access your dashboard
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-3 rounded-full"></div>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Username/Email Field */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700 tracking-wide">
                Username or Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50/80 border-2 border-slate-200/60 rounded-2xl focus:outline-none focus:border-blue-500 focus:bg-white/90 transition-all duration-300 text-slate-800 placeholder-slate-400 font-medium shadow-sm hover:shadow-md focus:shadow-lg"
                  placeholder="Enter your username or email"
                  required
                  disabled={loading}
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700 tracking-wide">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-14 py-4 bg-slate-50/80 border-2 border-slate-200/60 rounded-2xl focus:outline-none focus:border-blue-500 focus:bg-white/90 transition-all duration-300 text-slate-800 placeholder-slate-400 font-medium shadow-sm hover:shadow-md focus:shadow-lg"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center z-10 hover:bg-slate-100/50 rounded-r-2xl transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600 transition-colors" />
                  ) : (
                    <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600 transition-colors" />
                  )}
                </button>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !formData.identifier || !formData.password}
                className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:via-blue-800 hover:to-indigo-800 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold py-4 px-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 disabled:hover:transform-none active:scale-95 transition-all duration-200 flex items-center justify-center space-x-3 text-lg relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-3 border-white/30 border-t-white"></div>
                    <span className="relative z-10">Signing in...</span>
                  </>
                ) : (
                  <>
                    <span className="relative z-10">Sign In</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-200 relative z-10"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 text-sm text-slate-500">
              <svg
                className="w-4 h-4 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">
                Secure admin access • Protected by authentication
              </span>
            </div>
          </div>
        </div>

        {/* Security notice */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-white/40 shadow-lg">
            <span className="text-lg">🔒</span>
            <p className="text-sm text-slate-600 font-medium">
              Secure admin portal • Unauthorized access prohibited
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
