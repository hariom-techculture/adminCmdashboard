"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Button, CircularProgress, Chip } from "@mui/material";
import { useParams, useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { IoMdArrowBack, IoMdCloudUpload, IoMdCheckmark } from "react-icons/io";
import { MdOutlineEdit, MdOutlineAdd } from "react-icons/md";
import toast from "react-hot-toast";
import Image from "next/image";

const DepartmentForm = () => {
  const { id } = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const isEditMode = !!id;

  // Determine the department type based on URL path
  const getDepartmentTypeFromPath = (path) => {
    if (path.includes("/departments/government")) return "Govt";
    if (path.includes("/departments/aided")) return "Aided";
    if (path.includes("/departments/public")) return "Public";
    return "Govt"; // fallback
  };

  const getDepartmentTypeLabel = (type) => {
    switch (type) {
      case "Govt":
        return "ALL Departments";
      case "Aided":
        return "Aided Department";
      case "Public":
        return "Public Undertaking";
      default:
        return "Department";
    }
  };

  const activeTab = getDepartmentTypeFromPath(pathname);

  const [formData, setFormData] = useState({
    name: "",
    language: "English",
    mainImg: null,
  });

  const [loading, setLoading] = useState(false);
  const [loadingDepartment, setLoadingDepartment] = useState(isEditMode);
  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);

  const getApiEndpoint = (type, id = null) => {
    const baseEndpoints = {
      Govt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`,
      Aided: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/aided`,
      Public: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/public`,
    };
    return id ? `${baseEndpoints[type]}/${id}` : baseEndpoints[type];
  };

  const fetchDepartmentData = useCallback(async () => {
    if (typeof window === "undefined") return;
    let loadingToast;
    try {
      setLoadingDepartment(true);
      loadingToast = toast.loading("Loading department data...");
      const response = await fetch(getApiEndpoint(activeTab, id));
      const result = await response.json();

      // if (result.success) {
      //   setFormData(result.department);
      //   toast.success("Department data loaded successfully");
      // }
      if (result.success) {
        const dept = result.department;
        setFormData({
          name: dept.name || "",
          language: dept.language || "English",
          mainImg: dept.mainImg || "", // this will be a string URL
        });
        toast.success("Department data loaded successfully");
      } else {
        toast.error("Failed to load department data");
      }
    } catch (error) {
      console.error("Error fetching department:", error);
      toast.error("An error occurred while fetching department data");
    } finally {
      setLoadingDepartment(false);
      toast.dismiss(loadingToast);
    }
  }, [activeTab, id]);

  useEffect(() => {
    if (isEditMode) {
      fetchDepartmentData();
    }
  }, [id, activeTab, fetchDepartmentData, isEditMode]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, mainImg: file }));
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        setFormData((prev) => ({ ...prev, mainImg: file }));
      } else {
        toast.error("Please select an image file");
      }
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.language.trim()) newErrors.language = "Language is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    let loadingToast;
    try {
      setLoading(true);
      loadingToast = toast.loading(
        isEditMode ? "Updating department..." : "Creating department..."
      );

      const url = isEditMode
        ? getApiEndpoint(activeTab, id)
        : getApiEndpoint(activeTab);
      const method = isEditMode ? "PUT" : "POST";

      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("language", formData.language);

      if (formData.mainImg && typeof formData.mainImg !== "string") {
        formDataToSend.append("mainImg", formData.mainImg);
      }

      if (isEditMode && typeof formData.mainImg === "string") {
        formDataToSend.append("existingMainImg", formData.mainImg);
      }

      const response = await fetch(url, {
        method,
        body: formDataToSend,
      });

      const result = await response.json();
      if (result.success) {
        toast.success(
          isEditMode
            ? "Department updated successfully"
            : "Department created successfully"
        );
        // const redirectPath = `/departments/${
        //   activeTab.toLowerCase() === "govt"
        //     ? "government"
        //     : activeTab.toLowerCase()
        // }`;
        router.push("/departments/alldept");
      } else {
        toast.error(`Failed: ${result.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while submitting the form");
    } finally {
      setLoading(false);
      toast.dismiss(loadingToast);
    }
  };

  const getLanguageColor = (language) => {
    switch (language?.toLowerCase()) {
      case "english":
        return "info";
      case "hindi":
        return "success";
      default:
        return "default";
    }
  };

  if (loadingDepartment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 text-emerald-600 bg-white dark:bg-gray-800 px-8 py-6 rounded-2xl shadow-lg">
            <CircularProgress size={32} sx={{ color: "#10b981" }} />
            <span className="text-lg font-medium">
              Loading department data...
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-6">
      <div className="max-w-4xl mx-auto px-6">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between text-white">
            <div>
              <div className="flex items-center gap-3 mb-2">
                {isEditMode ? (
                  <MdOutlineEdit size={32} />
                ) : (
                  <MdOutlineAdd size={32} />
                )}
                <h1 className="text-3xl font-bold">
                  {isEditMode ? "Edit" : "Create"}{" "}
                  {getDepartmentTypeLabel(activeTab)}
                </h1>
              </div>
              <p className="text-emerald-100 text-lg">
                {isEditMode
                  ? "Update department information and settings"
                  : "Add a new department to the system"}
              </p>
            </div>
            <Link
              href={`/departments/${
                activeTab.toLowerCase() === "govt"
                  ? "government"
                  : activeTab.toLowerCase()
              }`}
            >
              <Button className="!bg-white !text-emerald-600 hover:!bg-emerald-50 !font-semibold !px-6 !py-3 !rounded-xl !shadow-lg transition-all duration-300 hover:scale-105">
                <IoMdArrowBack size={20} className="mr-2" />
                Back to List
              </Button>
            </Link>
          </div>
        </div>

        {/* Enhanced Form */}
        <form onSubmit={handleSubmit}>
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 px-8 py-6 border-b border-gray-200 dark:border-gray-600">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 flex items-center gap-3">
                📋 Basic Information
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Fill in the essential details for the department
              </p>
            </div>

            <div className="p-8 space-y-8">
              {/* Department Name Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 dark:text-gray-300">
                  🏷️ Department Name
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full h-14 border-2 ${
                    errors.name
                      ? "border-red-300 focus:border-red-500"
                      : "border-gray-200 focus:border-emerald-500"
                  } outline-none rounded-xl px-4 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 text-lg transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-600 focus:bg-white dark:focus:bg-gray-700 focus:shadow-lg`}
                  placeholder="Enter department name (e.g., Transport Department)"
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-sm flex items-center gap-2 mt-2">
                    ⚠️ {errors.name}
                  </p>
                )}
              </div>

              {/* Language Field */}
              {/* <div className="space-y-2">
                <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 dark:text-gray-300">
                  🌐 Language
                  <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center gap-4">
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className={`flex-1 h-14 border-2 ${
                      errors.language
                        ? "border-red-300 focus:border-red-500"
                        : "border-gray-200 focus:border-emerald-500"
                    } outline-none rounded-xl px-4 bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-200 text-lg transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-600 focus:bg-white dark:focus:bg-gray-700 focus:shadow-lg`}
                  >
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                    <option value="Tamil">Tamil</option>
                    <option value="Telugu">Telugu</option>
                    <option value="Bengali">Bengali</option>
                    <option value="Marathi">Marathi</option>
                  </select>
                  {formData.language && (
                    <Chip
                      label={formData.language}
                      color={getLanguageColor(formData.language)}
                      size="medium"
                      sx={{
                        fontWeight: 600,
                        fontSize: "14px",
                        height: "32px",
                        borderRadius: "16px",
                      }}
                    />
                  )}
                </div>
                {errors.language && (
                  <p className="text-red-500 text-sm flex items-center gap-2 mt-2">
                    ⚠️ {errors.language}
                  </p>
                )}
              </div> */}

              {/* Enhanced Image Upload */}
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-lg font-semibold text-gray-700 dark:text-gray-300">
                  🖼️ Department Image
                  <span className="text-gray-500 text-sm font-normal">
                    (Optional)
                  </span>
                </label>

                {/* Drag & Drop Zone */}
                <div
                  className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                    dragActive
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20"
                      : "border-gray-300 dark:border-gray-600 hover:border-emerald-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    accept="image/*"
                    name="mainImg"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="image-upload"
                  />

                  {!formData.mainImg ||
                  (typeof formData.mainImg === "string" &&
                    formData.mainImg.trim() === "") ? (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                          <IoMdCloudUpload
                            size={32}
                            className="text-emerald-600"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                          Drop your image here, or{" "}
                          <span className="text-emerald-600 hover:text-emerald-700 cursor-pointer underline">
                            browse
                          </span>
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                          Supports: JPG, PNG, GIF (Max: 5MB)
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex justify-center">
                        <div className="relative group">
                          <Image
                            src={
                              typeof formData.mainImg === "object"
                                ? URL.createObjectURL(formData.mainImg)
                                : formData.mainImg
                            }
                            alt="Department Preview"
                            width={128}
                            height={128}
                            style={{ height: "auto", width: "auto" }}
                            className="rounded-xl shadow-lg object-cover"
                          />

                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-xl transition-all duration-300 flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 text-sm font-medium">
                              Click to change
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-center gap-2 text-emerald-600">
                        <IoMdCheckmark size={20} />
                        <span className="font-medium">
                          Image uploaded successfully
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="bg-gray-50 dark:bg-gray-700/50 px-8 py-6 border-t border-gray-200 dark:border-gray-600">
              <div className="flex gap-4 justify-end">
                <Link href="/departments/alldept">
                  <Button
                    type="button"
                    className="!bg-gray-200 dark:!bg-gray-600 !text-gray-700 dark:!text-gray-200 hover:!bg-gray-300 dark:hover:!bg-gray-500 !font-semibold !px-8 !py-3 !rounded-xl !transition-all !duration-300 hover:!scale-105"
                  >
                    Cancel
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={loading}
                  className="!bg-gradient-to-r !from-emerald-600 !to-teal-600 hover:!from-emerald-700 hover:!to-teal-700 !text-white !font-bold !px-8 !py-3 !rounded-xl !shadow-lg hover:!shadow-xl !transition-all !duration-300 hover:!scale-105 disabled:!opacity-50 disabled:!cursor-not-allowed disabled:hover:!scale-100"
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                      <CircularProgress size={20} sx={{ color: "white" }} />
                      <span>{isEditMode ? "Updating..." : "Creating..."}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      {isEditMode ? (
                        <>
                          <MdOutlineEdit size={20} />
                          Update Department
                        </>
                      ) : (
                        <>
                          <MdOutlineAdd size={20} />
                          Create Department
                        </>
                      )}
                    </div>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DepartmentForm;
