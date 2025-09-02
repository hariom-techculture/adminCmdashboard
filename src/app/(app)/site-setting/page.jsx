// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import { Button } from "@mui/material";
// import toast from 'react-hot-toast';

// const SiteSettingForm = () => {
//     const [loading, setLoading] = useState(false);
//     const [initialLoading, setInitialLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [deleteLoading, setDeleteLoading] = useState(false);

//     const [form, setForm] = useState({
//         siteTitle: "",
//         email: "",
//         contactNo: "",
//         facebook: "",
//         instagram: "",
//         twitter: "",
//         linkedin: "",
//         iframe: "",
//         logo: "",
//     });

//     const [logoFile, setLogoFile] = useState(null);
//     const logoInputRef = useRef(null);

//     useEffect(() => {
//         const fetchSiteSetting = async () => {
//             setInitialLoading(true);
//             try {
//                 const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/site-setting`);
//                 const json = await res.json();
//                 if (json.success && json.data) {
//                     setForm({ ...form, ...json.data });
//                 }
//             } catch (err) {
//                 setError("Failed to fetch site settings");
//                 console.error("Error fetching site settings:", err);
//             } finally {
//                 setInitialLoading(false);
//             }
//         };
//         fetchSiteSetting();
//     }, []);

//     const handleInputChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleLogoChange = (e) => {
//         if (e.target.files?.[0]) {
//             const file = e.target.files[0];
//             setLogoFile(file);
//             setForm({ ...form, logo: URL.createObjectURL(file) });
//         }
//     };

//     const handleDeleteLogo = async () => {
//         if (!form.logo || form.logo.startsWith('blob:')) {
//             // If it's a blob URL (newly selected file), just clear it
//             setForm({ ...form, logo: "" });
//             setLogoFile(null);
//             if (logoInputRef.current) {
//                 logoInputRef.current.value = "";
//             }
//             return;
//         }

//         setDeleteLoading(true);
//         try {
//             const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/delete-image`, {
//                 method: "DELETE",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({ imageUrl: form.logo }),
//             });

//             const json = await res.json();
//             if (json.success) {
//                 setForm({ ...form, logo: "" });
//                 setLogoFile(null);
//                 if (logoInputRef.current) {
//                     logoInputRef.current.value = "";
//                 }
//                 toast.success("Logo deleted successfully");
//             } else {
//                 toast.error(json.message || "Failed to delete logo");
//             }
//         } catch (err) {
//             console.error("Error deleting logo:", err);
//             toast.error("Error deleting logo");
//         } finally {
//             setDeleteLoading(false);
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError(null);

//         try {
//             const formData = new FormData();

//             // Add all form fields except logo to FormData
//             Object.entries(form).forEach(([key, value]) => {
//                 if (key !== "logo") {
//                     formData.append(key, value || "");
//                 }
//             });

//             // Add logo file if a new one was selected
//             if (logoFile) {
//                 formData.append("logo", logoFile);
//             }

//             const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/site-setting`, {
//                 method: "PUT",
//                 body: formData,
//             });

//             const json = await res.json();
//             if (!json.success) {
//                 setError(json.message || "Failed to save settings");
//                 toast.error(json.message || "Failed to save settings");
//             } else {
//                 toast.success("Site settings saved successfully");
//                 setLogoFile(null);
//                 // Update form with the response data to get the updated logo URL
//                 if (json.data) {
//                     setForm(prevForm => ({ ...prevForm, ...json.data }));
//                 }
//             }
//         } catch (err) {
//             setError("Server error while saving");
//             toast.error("Server error while saving");
//             console.error("Error saving settings:", err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (initialLoading) return <div className="p-5 text-center">Loading...</div>;

//     return (
//         <div className="p-5 w-full mx-auto">
//             <div className="flex items-center justify-between mb-4">
//                 <h1 className="text-[20px] font-[600]">Site Settings</h1>
//             </div>

//             {error && (
//                 <div className="mb-4 p-3 bg-red-100 text-red-700 border border-red-300 rounded">
//                     {error}
//                 </div>
//             )}

//             <form onSubmit={handleSubmit}>
//                 <div className="card dark:bg-themeDark p-5 dark:border-[rgba(255,255,255,0.1)]">
//                     <h2 className="text-[18px] font-[600] mb-4">Basic Details</h2>

//                     {/* Site Title */}
//                     <div className="mb-4">
//                         <label className="block font-[500] text-gray-600 text-[14px] mb-1">Site Title</label>
//                         <input
//                             type="text"
//                             name="siteTitle"
//                             value={form.siteTitle}
//                             onChange={handleInputChange}
//                             className="w-full h-[45px] border border-[rgba(0,0,0,0.1)] px-3 rounded-md bg-gray-100 outline-none focus:border-[rgba(0,0,0,0.5)]"
//                             required
//                         />
//                     </div>

//                     {/* Email */}
//                     <div className="mb-4">
//                         <label className="block font-[500] text-gray-600 text-[14px] mb-1">Email ID</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={form.email}
//                             onChange={handleInputChange}
//                             className="w-full h-[45px] border border-[rgba(0,0,0,0.1)] px-3 rounded-md bg-gray-100 outline-none focus:border-[rgba(0,0,0,0.5)]"
//                             required
//                         />
//                     </div>

//                     {/* Contact Number */}
//                     <div className="mb-4">
//                         <label className="block font-[500] text-gray-600 text-[14px] mb-1">Contact Number</label>
//                         <input
//                             type="text"
//                             name="contactNo"
//                             value={form.contactNo}
//                             onChange={handleInputChange}
//                             className="w-full h-[45px] border border-[rgba(0,0,0,0.1)] px-3 rounded-md bg-gray-100 outline-none focus:border-[rgba(0,0,0,0.5)]"
//                             required
//                         />
//                     </div>

//                     {/* Iframe */}
//                     <div className="mb-4">
//                         <label className="block font-[500] text-gray-600 text-[14px] mb-1">Iframe Code</label>
//                         <textarea
//                             name="iframe"
//                             rows={3}
//                             value={form.iframe}
//                             onChange={handleInputChange}
//                             placeholder="Enter iframe embed code"
//                             className="w-full p-3 border border-[rgba(0,0,0,0.1)] rounded-md bg-gray-100 outline-none focus:border-[rgba(0,0,0,0.5)] resize-none"
//                         />
//                     </div>

//                     {/* Logo */}
//                     <div className="mb-4">
//                         <label className="block font-[500] text-gray-600 text-[14px] mb-1">Upload Logo</label>
//                         {form.logo && (
//                             <div className="mb-2 relative inline-block">
//                                 <img
//                                     src={form.logo}
//                                     alt="Logo Preview"
//                                     className="h-[100px] object-contain border rounded"
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={handleDeleteLogo}
//                                     disabled={deleteLoading}
//                                     className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 disabled:opacity-50"
//                                 >
//                                     {deleteLoading ? "..." : "×"}
//                                 </button>
//                             </div>
//                         )}
//                         <input
//                             type="file"
//                             accept="image/*"
//                             onChange={handleLogoChange}
//                             ref={logoInputRef}
//                             className="w-full"
//                         />
//                     </div>

//                     {/* Social Links */}
//                     <h2 className="text-[18px] font-[600] mb-4 mt-6">Social Media</h2>

//                     {["facebook", "instagram", "twitter", "linkedin"].map((platform) => (
//                         <div className="mb-4" key={platform}>
//                             <label className="block font-[500] text-gray-600 text-[14px] mb-1">
//                                 {platform.charAt(0).toUpperCase() + platform.slice(1)} URL
//                             </label>
//                             <input
//                                 type="url"
//                                 name={platform}
//                                 value={form[platform]}
//                                 onChange={handleInputChange}
//                                 placeholder={`https://${platform}.com/yourpage`}
//                                 className="w-full h-[45px] border border-[rgba(0,0,0,0.1)] px-3 rounded-md bg-gray-100 outline-none focus:border-[rgba(0,0,0,0.5)]"
//                             />
//                         </div>
//                     ))}

//                     <div className="flex gap-3 mt-5">
//                         <Button type="submit" variant="contained" className="btn-dark" disabled={loading}>
//                             {loading ? "Saving..." : "Save Settings"}
//                         </Button>
//                     </div>
//                 </div>
//             </form>
//         </div>
//     );
// };

// export default SiteSettingForm;

"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useEffect } from "react";
import { Button, CircularProgress, IconButton, Chip } from "@mui/material";
import {
  Settings,
  Language,
  Email,
  Phone,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Image as ImageIcon,
  Delete,
  CloudUpload,
  Code,
  Public,
  Save,
} from "@mui/icons-material";
import toast from "react-hot-toast";

const SiteSettingForm = () => {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [form, setForm] = useState({
    siteTitle: "",
    email: "",
    contactNo: "",
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
    iframe: "",
    logo: "",
  });

  const [logoFile, setLogoFile] = useState(null);
  const logoInputRef = useRef(null);

  // useEffect(() => {
  //   const fetchSiteSetting = async () => {
  //     setInitialLoading(true);
  //     try {
  //       const res = await fetch(
  //         `${process.env.NEXT_PUBLIC_BASE_URL}/api/site-setting`
  //       );
  //       const json = await res.json();
  //       if (json.success && json.data) {
  //         setForm({ ...form, ...json.data });
  //       }
  //     } catch (err) {
  //       setError("Failed to fetch site settings");
  //       console.error("Error fetching site settings:", err);
  //     } finally {
  //       setInitialLoading(false);
  //     }
  //   };
  //   fetchSiteSetting();
  // }, []);

  useEffect(() => {
    const fetchSiteSetting = async () => {
      setInitialLoading(true);
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/site-setting`
        );
        const json = await res.json();
        if (json.success && json.data) {
          setForm((prevForm) => ({ ...prevForm, ...json.data })); // ✅ fixed
        }
      } catch (err) {
        setError("Failed to fetch site settings");
        console.error("Error fetching site settings:", err);
      } finally {
        setInitialLoading(false);
      }
    };
    fetchSiteSetting();
  }, []);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogoChange = (e) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setLogoFile(file);
      setForm({ ...form, logo: URL.createObjectURL(file) });
    }
  };

  const handleDeleteLogo = async () => {
    if (!form.logo || form.logo.startsWith("blob:")) {
      setForm({ ...form, logo: "" });
      setLogoFile(null);
      if (logoInputRef.current) {
        logoInputRef.current.value = "";
      }
      return;
    }

    setDeleteLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/delete-image`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ imageUrl: form.logo }),
        }
      );

      const json = await res.json();
      if (json.success) {
        setForm({ ...form, logo: "" });
        setLogoFile(null);
        if (logoInputRef.current) {
          logoInputRef.current.value = "";
        }
        toast.success("Logo deleted successfully");
      } else {
        toast.error(json.message || "Failed to delete logo");
      }
    } catch (err) {
      console.error("Error deleting logo:", err);
      toast.error("Error deleting logo");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key !== "logo") {
          formData.append(key, value || "");
        }
      });

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/site-setting`,
        {
          method: "PUT",
          body: formData,
        }
      );

      const json = await res.json();
      if (!json.success) {
        setError(json.message || "Failed to save settings");
        toast.error(json.message || "Failed to save settings");
      } else {
        toast.success("Site settings saved successfully");
        setLogoFile(null);
        if (json.data) {
          setForm((prevForm) => ({ ...prevForm, ...json.data }));
        }
      }
    } catch (err) {
      setError("Server error while saving");
      toast.error("Server error while saving");
      console.error("Error saving settings:", err);
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-100">
        <div className="text-center">
          <CircularProgress size={40} className="mb-4" />
          <p className="text-gray-600 font-medium">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Settings size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Site Settings</h1>
              <p className="text-purple-100">
                Configure your website&apos;s basic information and social media
                links
              </p>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-red-700 font-medium">{error}</span>
            </div>
          </div>
        )}

        {/* Main Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            {/* Basic Information Section */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-6">
                <div className="flex items-center gap-3">
                  <Public className="text-white" />
                  <h2 className="text-xl font-semibold text-white">
                    Basic Information
                  </h2>
                </div>
              </div>

              <div className="p-8 space-y-6">
                {/* Site Title */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Site Title *
                  </label>
                  <div className="relative group">
                    <input
                      type="text"
                      name="siteTitle"
                      value={form.siteTitle}
                      onChange={handleInputChange}
                      className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-purple-500 focus:shadow-lg outline-none border-gray-200"
                      placeholder="Enter your website title"
                      required
                    />
                    <Language className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Email Address *
                    </label>
                    <div className="relative group">
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleInputChange}
                        className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-purple-500 focus:shadow-lg outline-none border-gray-200"
                        placeholder="contact@yoursite.com"
                        required
                      />
                      <Email className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                    </div>
                  </div>

                  {/* Contact Number */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Contact Number *
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        name="contactNo"
                        value={form.contactNo}
                        onChange={handleInputChange}
                        className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-purple-500 focus:shadow-lg outline-none border-gray-200"
                        placeholder="+1 (555) 123-4567"
                        required
                      />
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Iframe Code */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700">
                    Embed Code (iframe)
                  </label>
                  <div className="relative group">
                    <textarea
                      name="iframe"
                      rows={4}
                      value={form.iframe}
                      onChange={handleInputChange}
                      placeholder="<iframe src='...' width='100%' height='400'></iframe>"
                      className="w-full pl-12 pr-4 pt-4 pb-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-purple-500 focus:shadow-lg outline-none border-gray-200 resize-none font-mono text-sm"
                    />
                    <Code className="absolute left-4 top-4 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
                  </div>
                  <p className="text-xs text-gray-500">
                    Enter iframe embed code for maps, videos, or other external
                    content
                  </p>
                </div>
              </div>
            </div>

            {/* Logo Upload Section */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6">
                <div className="flex items-center gap-3">
                  <ImageIcon className="text-white" />
                  <h2 className="text-xl font-semibold text-white">
                    Website Logo
                  </h2>
                </div>
              </div>

              <div className="p-8">
                <div className="space-y-4">
                  <label className="block text-sm font-semibold text-gray-700">
                    Upload Logo
                  </label>

                  {/* Logo Preview */}
                  {form.logo && (
                    <div className="relative inline-block group">
                      <div className="bg-gray-50 rounded-xl p-4 border-2 border-dashed border-gray-200">
                        <Image
                          src={form.logo}
                          alt="Logo Preview"
                          width={150}
                          height={100}
                          className="h-24 object-contain"
                        />
                      </div>
                      <IconButton
                        onClick={handleDeleteLogo}
                        disabled={deleteLoading}
                        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white shadow-lg"
                        size="small"
                      >
                        {deleteLoading ? (
                          <CircularProgress size={16} color="inherit" />
                        ) : (
                          <Delete fontSize="small" />
                        )}
                      </IconButton>
                    </div>
                  )}

                  {/* Upload Button */}
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoChange}
                      ref={logoInputRef}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label
                      htmlFor="logo-upload"
                      className="flex items-center justify-center gap-3 w-full h-32 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 cursor-pointer group"
                    >
                      <div className="text-center">
                        <CloudUpload
                          className="text-gray-400 group-hover:text-purple-500 transition-colors mb-2"
                          fontSize="large"
                        />
                        <p className="text-gray-600 group-hover:text-purple-600 font-medium">
                          Click to upload logo
                        </p>
                        <p className="text-sm text-gray-400">
                          PNG, JPG, SVG up to 2MB
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Section */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-6">
                <div className="flex items-center gap-3">
                  <Facebook className="text-white" />
                  <h2 className="text-xl font-semibold text-white">
                    Social Media Links
                  </h2>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Facebook */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Facebook URL
                    </label>
                    <div className="relative group">
                      <input
                        type="url"
                        name="facebook"
                        value={form.facebook}
                        onChange={handleInputChange}
                        className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none border-gray-200"
                        placeholder="https://facebook.com/yourpage"
                      />
                      <Facebook className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Instagram URL
                    </label>
                    <div className="relative group">
                      <input
                        type="url"
                        name="instagram"
                        value={form.instagram}
                        onChange={handleInputChange}
                        className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-pink-500 focus:shadow-lg outline-none border-gray-200"
                        placeholder="https://instagram.com/yourpage"
                      />
                      <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-500 transition-colors" />
                    </div>
                  </div>

                  {/* Twitter */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Twitter URL
                    </label>
                    <div className="relative group">
                      <input
                        type="url"
                        name="twitter"
                        value={form.twitter}
                        onChange={handleInputChange}
                        className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-sky-500 focus:shadow-lg outline-none border-gray-200"
                        placeholder="https://twitter.com/yourpage"
                      />
                      <Twitter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-sky-500 transition-colors" />
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      LinkedIn URL
                    </label>
                    <div className="relative group">
                      <input
                        type="url"
                        name="linkedin"
                        value={form.linkedin}
                        onChange={handleInputChange}
                        className="w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-600 focus:shadow-lg outline-none border-gray-200"
                        placeholder="https://linkedin.com/company/yourpage"
                      />
                      <LinkedIn className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-100">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Settings className="text-purple-600" fontSize="small" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        Social Media Tips
                      </h4>
                      <p className="text-sm text-gray-600">
                        Add your complete social media URLs to help visitors
                        connect with you across different platforms. Leave
                        fields empty if you don&apos;t use certain platforms.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 sm:flex-none bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-red-700 !text-white font-semibold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                  startIcon={
                    loading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <Save />
                    )
                  }
                >
                  {loading ? "Saving Settings..." : "Save Settings"}
                </Button>

                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Auto-saved to cloud
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SiteSettingForm;
