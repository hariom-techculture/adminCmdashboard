"use client";
import React, { useState, useEffect, useCallback } from "react";
import {
  Button,
  CircularProgress,
  FormControlLabel,
  Switch,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Visibility,
  VisibilityOff,
  Person,
  Email,
  Lock,
  Business,
  Group,
} from "@mui/icons-material";
import { IoMdArrowBack } from "react-icons/io";

import toast from "react-hot-toast";

const UserForm = ({}) => {
  const router = useRouter();
  const { id } = useParams();
  const userId = id || null;
  const isEditMode = !!userId;

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    email: "",
    // departmentType: "",
    department: "",
    active: true,
  });

  const [loading, setLoading] = useState(false);
  const [loadingUser, setLoadingUser] = useState(isEditMode);
  const [departments, setDepartments] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // useEffect(() => {
  //   if (isEditMode) fetchUserData();
  // }, [userId]);

  // const fetchUserData = async () => {
  //   let loadingToast;
  //   try {
  //     setLoadingUser(true);
  //     loadingToast = toast.loading("Loading user data...");
  //     const res = await fetch(
  //       `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${userId}`
  //     );
  //     const data = await res.json();
  //     if (data.success) {
  //       const { password, ...userData } = data.user;
  //       setFormData({
  //         ...userData,
  //         department: userData.department?._id || "",
  //         active: userData.active ?? true,
  //       });
  //       toast.success("User data loaded successfully");
  //     } else {
  //       toast.error("Failed to load user data");
  //     }
  //   } catch (err) {
  //     toast.error("Error loading user data");
  //   } finally {
  //     setLoadingUser(false);
  //     toast.dismiss(loadingToast);
  //   }
  // };

  // const fetchUserData = useCallback(async () => {
  //   let loadingToast;
  //   try {
  //     setLoadingUser(true);
  //     loadingToast = toast.loading("Loading user data...");
  //     const res = await fetch(
  //       `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${userId}`
  //     );
  //     const data = await res.json();
  //     if (data.success) {
  //       const { password, ...userData } = data.user;
  //       setFormData({
  //         ...userData,
  //         department: userData.department?._id || "",
  //         active: userData.active ?? true,
  //       });
  //       toast.success("User data loaded successfully");
  //     } else {
  //       toast.error("Failed to load user data");
  //     }
  //   } catch (err) {
  //     toast.error("Error loading user data");
  //   } finally {
  //     setLoadingUser(false);
  //     toast.dismiss(loadingToast);
  //   }
  // }, [userId]); // ✅ Add dependencies

  const fetchUserData = useCallback(async () => {
    // Add client-side check
    if (typeof window === "undefined") return;

    let loadingToast;
    try {
      setLoadingUser(true);
      loadingToast = toast.loading("Loading user data...");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${userId}`
      );
      const data = await res.json();
      if (data.success) {
        const { password, ...userData } = data.user;
        setFormData({
          ...userData,
          department: userData.department?._id || "",
          active: userData.active ?? true,
        });
        toast.success("User data loaded successfully");
      } else {
        toast.error("Failed to load user data");
      }
    } catch (err) {
      toast.error("Error loading user data");
    } finally {
      setLoadingUser(false);
      if (loadingToast) toast.dismiss(loadingToast);
    }
  }, [userId]);

  // const fetchDepartments = async (type) => {
  //   const endpoint = {
  //     Govt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`,
  //     Aided: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/aided`,
  //     Public: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/public`,
  //   }[type];

  //   try {
  //     const res = await fetch(endpoint);
  //     const data = await res.json();
  //     setDepartments(data.success ? data.departments : []);
  //   } catch {
  //     setDepartments([]);
  //   }
  // };

  const fetchDepartments = async () => {
    try {
      const endpoints = [
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`,
        // `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/aided`,
        // `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/public`,
      ];

      const results = await Promise.all(endpoints.map((url) => fetch(url)));
      const datas = await Promise.all(results.map((res) => res.json()));

      const allDepartments = datas
        .filter((d) => d.success)
        .flatMap((d) => d.departments);

      setDepartments(allDepartments);
    } catch (error) {
      console.error("Failed to fetch departments", error);
      setDepartments([]);
    }
  };

  useEffect(() => {
    if (isEditMode) fetchUserData();
  }, [isEditMode, fetchUserData]); // ✅ FIXED dependencies

  // useEffect(() => {
  //   if (formData.departmentType) fetchDepartments(formData.departmentType);
  // }, [formData.departmentType]);

  useEffect(() => {
    fetchDepartments(); // call once
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "departmentType" ? { department: "" } : {}),
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name) errs.name = "Name is required";
    if (!formData.username) errs.username = "Username is required";
    if (!isEditMode && !formData.password)
      errs.password = "Password is required";
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email))
      errs.email = "Invalid email format";
    // if (!formData.departmentType)
    //   errs.departmentType = "Department type is required";
    if (!formData.department) errs.department = "Department is required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);

    setLoading(true);
    const method = isEditMode ? "PUT" : "POST";
    const endpoint = isEditMode
      ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${userId}`
      : `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`;
    const payload = { ...formData };
    if (isEditMode && !payload.password) delete payload.password;
    let submittingToast;
    try {
      submittingToast = toast.loading(
        isEditMode ? "Updating user..." : "Creating user..."
      );
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(
          `User ${isEditMode ? "updated" : "created"} successfully`
        );
        router.push("/departments/users");
      } else {
        toast.error(data.error || "Something went wrong");
      }
    } catch (err) {
      toast.error("Error submitting form");
    } finally {
      setLoading(false);
      toast.dismiss(submittingToast);
    }
  };

  if (loadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <CircularProgress size={40} className="mb-4" />
          <p className="text-gray-600 font-medium">Loading user data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-xl shadow-lg">
              <Person className="text-blue-600" fontSize="large" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {isEditMode ? "Edit User" : "Create User"}
              </h1>
              <p className="text-gray-600 mt-1">
                {isEditMode
                  ? "Update user information"
                  : "Add a new user to the system"}
              </p>
            </div>
          </div>
          <Link href="/departments/users">
            <Button
              variant="outlined"
              startIcon={<IoMdArrowBack />}
              className="btn-border hover:shadow-md transition-all duration-300"
            >
              Back to Users
            </Button>
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
              <h2 className="text-xl font-semibold text-white">
                User Information
              </h2>
              <p className="text-blue-100 mt-1">Fill in the details below</p>
            </div>

            <div className="p-8 space-y-8">
              {/* Personal Information Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Person className="text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Personal Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Full Name *
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none ${
                          errors.name ? "border-red-300" : "border-gray-200"
                        }`}
                        placeholder="Enter full name"
                        required
                      />
                      <Person className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    {errors.name && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Username Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Username *
                    </label>
                    <div className="relative group">
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className={`w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none ${
                          errors.username ? "border-red-300" : "border-gray-200"
                        }`}
                        placeholder="Enter username"
                        required
                      />
                      <Person className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    {errors.username && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.username}
                      </p>
                    )}
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      {isEditMode
                        ? "Password (leave blank to keep unchanged)"
                        : "Password *"}
                    </label>
                    <div className="relative group">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full h-12 pl-12 pr-12 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none ${
                          errors.password ? "border-red-300" : "border-gray-200"
                        }`}
                        placeholder="Enter password"
                        required={!isEditMode}
                      />
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                      <button
                        type="button"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.password}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>
                    <div className="relative group">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none ${
                          errors.email ? "border-red-300" : "border-gray-200"
                        }`}
                        placeholder="Enter email address"
                      />
                      <Email className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    {errors.email && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Department Information Section */}
              <div className="border-t border-gray-100 pt-8 space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <Business className="text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Department Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Department Type */}
                  {/* <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Department Type *
                    </label>
                    <div className="relative group">
                      <select
                        name="departmentType"
                        value={formData.departmentType}
                        onChange={handleChange}
                        className={`w-full h-12 pl-12 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none appearance-none ${
                          errors.departmentType
                            ? "border-red-300"
                            : "border-gray-200"
                        }`}
                        required
                      >
                        <option value="">Select department type</option>
                        <option value="Govt">Government</option>
                        <option value="Aided">Aided</option>
                        <option value="Public">Public Undertaking</option>
                      </select>
                      <Business className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    {errors.departmentType && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.departmentType}
                      </p>
                    )}
                  </div> */}

                  {/* Department */}
                  {/* <div className="space-y-2 overflow-hidden">
                    <label className="block text-sm font-semibold text-gray-700">
                      Department *
                    </label>
                    <div className="relative group ">
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        // size="30"
                        className={`w-full h-10 text-sm leading-tight pl-10 pr-4 border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white focus:border-blue-500 focus:shadow-lg outline-none appearance-none disabled:opacity-50 disabled:cursor-not-allowed ${
                          errors.department
                            ? "border-red-300"
                            : "border-gray-200"
                        }`}
                        style={{
                          // Custom styles for the dropdown options
                          optionHeight: "32px",
                          maxHeight: "200px",
                          overflowY: "scroll",
                        }}
                        required
                      >
                        <option value="">Select department</option>
                        {departments.map((dept) => (
                          <option
                            key={dept._id}
                            value={dept._id}
                            className="py-2 px-4  hover:bg-blue-50 min-h-[32px] leading-normal "
                          >
                            {dept.name}
                          </option>
                        ))}
                      </select>
                      <Group className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    {errors.department && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.department}
                      </p>
                    )}
                  </div> */}

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                      Department *
                    </label>
                    <div className="relative group">
                      <FormControl fullWidth>
                        <Select
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          displayEmpty
                          className={`w-full h-10 text-sm border-2 rounded-xl transition-all duration-300 bg-gray-50 focus:bg-white outline-none ${
                            errors.department
                              ? "!border-red-300"
                              : "!border-gray-200 focus:!border-blue-500"
                          }`}
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 200, // Limit dropdown height
                                width: "auto",
                                minWidth: "10%",
                              },
                            },
                            anchorOrigin: {
                              vertical: "bottom",
                              horizontal: "left",
                            },
                            transformOrigin: {
                              vertical: "bottom",
                              horizontal: "left",
                            },
                          }}
                          sx={{
                            "& .MuiSelect-select": {
                              paddingLeft: "2.5rem",
                              paddingRight: "1rem",
                              paddingTop: "0.625rem",
                              paddingBottom: "0.625rem",
                              fontSize: "0.875rem",
                              height: "1.25rem",
                              display: "flex",
                              alignItems: "center",
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                              display: "none", // Hide default MUI border
                            },
                            "&:hover": {
                              backgroundColor: "white",
                              borderColor: "#3b82f6",
                              boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                            },
                            "&.Mui-focused": {
                              backgroundColor: "white",
                              borderColor: "#3b82f6",
                              boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                            },
                          }}
                          required
                        >
                          <MenuItem value="">
                            <em className="text-gray-500">Select department</em>
                          </MenuItem>
                          {departments.map((dept) => (
                            <MenuItem
                              key={dept._id}
                              value={dept._id}
                              className="py-2 px-4 hover:bg-blue-50 min-h-[36px]"
                            >
                              {dept.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Group className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors pointer-events-none z-10" />
                    </div>
                    {errors.department && (
                      <p className="text-sm text-red-500 flex items-center gap-1 mt-1">
                        <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                        {errors.department}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Section */}
              <div className="border-t border-gray-100 pt-8">
                <div className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <h4 className="font-semibold text-gray-800">User Status</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {formData.active
                        ? "User is currently active"
                        : "User is currently inactive"}
                    </p>
                  </div>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={formData.active}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            active: e.target.checked,
                          }))
                        }
                        name="active"
                        color="primary"
                        size="medium"
                      />
                    }
                    label=""
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-100">
                <Button
                  type="submit"
                  disabled={loading}
                  className="!bg-blue-600 hover:!bg-orange-400 !text-white hover:text-white disabled:text-white font-semibold py-2 px-6 rounded-md transition-colors duration-300"
                  startIcon={
                    loading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : null
                  }
                >
                  {loading
                    ? "Saving..."
                    : isEditMode
                    ? "Update User"
                    : "Create User"}
                </Button>
                <Link href="/departments/users" className="flex-1 sm:flex-none">
                  <Button
                    type="button"
                    variant="outlined"
                    className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-8 rounded-xl transition-all duration-300"
                  >
                    Cancel
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
