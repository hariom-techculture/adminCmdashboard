"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import {
  MdCloudUpload,
  MdCheckCircle,
  MdError,
  MdInfo,
  MdPhone,
} from "react-icons/md";

import {
  Button,
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  Autocomplete,
  TextField,
  Popper,
  Paper,
  InputAdornment,
} from "@mui/material";
import { SlCalender } from "react-icons/sl";
import { IoDocumentTextOutline, IoImageOutline } from "react-icons/io5";
import {
  HiOutlineOfficeBuilding,
  HiOutlineLocationMarker,
  HiOutlineSearch,
  HiOutlineClock,
} from "react-icons/hi";
import { BsCalendarDate } from "react-icons/bs";

// Create a wrapper component for DatePicker to handle SSR properly
const ClientOnlyDatePicker = ({
  selected,
  onChange,
  placeholder,
  className,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <input
        type="text"
        className={className}
        placeholder={placeholder}
        readOnly
        value=""
      />
    );
  }

  const DatePicker = require("react-datepicker").default;

  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      className={className}
      placeholderText={placeholder}
      dateFormat="dd/MM/yyyy"
    />
  );
};

const CmHelpline = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [mounted, setMounted] = useState(false);

  // Form state variables based on CmHelpline model
  const [serialNo, setSerialNo] = useState("");
  const [dateOfReview, setDateOfReview] = useState(null);
  const [pendingDetails, setPendingDetails] = useState("");
  const [periodOfPendency, setPeriodOfPendency] = useState("");
  const [relatedDept, setRelatedDept] = useState("");
  const [status, setStatus] = useState("");
  const [reasonForDelay, setReasonForDelay] = useState("");
  const [reviewAtDivisionalLevel, setReviewAtDivisionalLevel] =
    useState("Pending");
  const [reviewAtCsLevel, setReviewAtCsLevel] = useState("Pending");
  const [outcomeOfReview, setOutcomeOfReview] = useState("");
  const [actionOnDefaulter, setActionOnDefaulter] = useState("");
  const [letterFile, setLetterFile] = useState(null);
  const [pictureFile, setPictureFile] = useState(null);
  const [lastLogin, setLastLogin] = useState("");

  const [departments, setDepartments] = useState([]);

  const { id } = useParams();
  const router = useRouter();
  const isEditMode = !!id;

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
    // Initialize dates only on client side
    if (!dateOfReview) setDateOfReview(new Date());

    // Load CSS dynamically on client side
    if (typeof document !== "undefined") {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://cdn.jsdelivr.net/npm/react-datepicker@4.21.0/dist/react-datepicker.css";
      document.head.appendChild(link);
    }
    // Only run on mount, so ignore dateOfReview warning intentionally
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCmHelplineData = useCallback(async () => {
    if (typeof window === "undefined") return;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-helplines/${id}`
      );
      const result = await res.json();

      if (result.success) {
        const data = result.cmHelpline;
        setSerialNo(data.serialNo || "");
        setDateOfReview(new Date(data.dateOfReview));
        setPendingDetails(data.pendingDetails || "");
        setPeriodOfPendency(data.periodOfPendency || "");
        setRelatedDept(data.relatedDept || "");
        setStatus(data.status || "");
        setReasonForDelay(data.reasonForDelay || "");
        setReviewAtDivisionalLevel(data.reviewAtDivisionalLevel || "Pending");
        setReviewAtCsLevel(data.reviewAtCsLevel || "Pending");
        setOutcomeOfReview(data.outcomeOfReview || "");
        setActionOnDefaulter(data.actionOnDefaulter || "");
        setLetterFile(data.uploads?.letter || null);
        setPictureFile(data.uploads?.picture || null);
        setLastLogin(data.lastLogin || "");
      } else {
        toast.error("Failed to load CM helpline data");
      }
    } catch (error) {
      console.error("Error loading:", error);
      toast.error("Error loading data");
    }
  }, [id]);

  const fetchDepartments = useCallback(async () => {
    try {
      const base = process.env.NEXT_PUBLIC_BASE_URL;
      const urls = [
        `${base}/api/departments/govt/`,
        `${base}/api/departments/public/`,
        `${base}/api/departments/aided/`,
      ];

      const responses = await Promise.all(urls.map((url) => fetch(url)));
      const data = await Promise.all(responses.map((res) => res.json()));

      // Flatten all arrays and merge
      const allDepartments = data.flatMap((group) => group.departments || []);
      setDepartments(allDepartments);
    } catch (error) {
      console.error("Error fetching departments:", error);
      toast.error("Failed to load departments");
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
    if (isEditMode && mounted) {
      fetchCmHelplineData();
    }
  }, [id, mounted, isEditMode, fetchCmHelplineData, fetchDepartments]);

  const handleChangeDepartment = (event) => {
    setRelatedDept(event.target.value);
  };

  const handleChangeStatus = (event) => {
    setStatus(event.target.value);
  };

  const handleChangeReviewDivisional = (event) => {
    setReviewAtDivisionalLevel(event.target.value);
  };

  const handleChangeReviewCs = (event) => {
    setReviewAtCsLevel(event.target.value);
  };

  const handleLetterUpload = (e) => setLetterFile(e.target.files[0]);
  const handlePictureUpload = (e) => setPictureFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!dateOfReview) {
      toast.error("Please select the review date");
      return;
    }

    // if (!serialNo.trim()) {
    //   toast.error("Please enter the serial number");
    //   return;
    // }

    if (!pendingDetails.trim()) {
      toast.error("Please enter pending details");
      return;
    }

    if (!periodOfPendency || isNaN(periodOfPendency)) {
      toast.error("Please enter valid period of pendency in days");
      return;
    }

    if (!relatedDept.trim()) {
      toast.error("Please select related department");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("serialNo", serialNo);
      formData.append("dateOfReview", dateOfReview.toISOString());
      formData.append("pendingDetails", pendingDetails);
      formData.append("periodOfPendency", parseInt(periodOfPendency));
      formData.append("relatedDept", relatedDept);
      formData.append("status", status);
      formData.append("reasonForDelay", reasonForDelay);
      formData.append("reviewAtDivisionalLevel", reviewAtDivisionalLevel);
      formData.append("reviewAtCsLevel", reviewAtCsLevel);
      formData.append("outcomeOfReview", outcomeOfReview);
      formData.append("actionOnDefaulter", actionOnDefaulter);
      if (lastLogin) {
        formData.append("lastLogin", new Date(lastLogin).toISOString());
      }
      if (letterFile) formData.append("letterFile", letterFile);
      if (pictureFile) formData.append("pictureFile", pictureFile);

      const res = await fetch(
        isEditMode
          ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-helplines/${id}`
          : `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-helplines`,
        {
          method: isEditMode ? "PUT" : "POST",
          body: formData,
        }
      );

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Submission failed");
      }

      toast.success("CM Helpline record submitted successfully!");
      router.back();

      // Reset form after successful submission (only for new entries)
      if (!isEditMode) {
        setSerialNo("");
        setDateOfReview(new Date());
        setPendingDetails("");
        setPeriodOfPendency("");
        setRelatedDept("");
        setStatus("");
        setReasonForDelay("");
        setReviewAtDivisionalLevel("Pending");
        setReviewAtCsLevel("Pending");
        setOutcomeOfReview("");
        setActionOnDefaulter("");
        setLastLogin("");
        setLetterFile(null);
        setPictureFile(null);
      }
    } catch (err) {
      toast.error("Error: " + err.message);
      console.error(err);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Resolved":
        return <MdCheckCircle className="text-green-500" />;
      case "In Progress":
        return <MdInfo className="text-blue-500" />;
      case "Pending":
        return <MdError className="text-orange-500" />;
      case "Open":
        return <MdCheckCircle className="text-green-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Resolved":
        return "success";
      case "In Progress":
        return "info";
      case "Pending":
        return "warning";
      case "Open":
        return "success";
      default:
        return "default";
    }
  };

  const filteredDepartments = useMemo(() => {
    if (!searchTerm) return departments;
    return departments.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [departments, searchTerm]);

  // Show loading state until component is mounted on client
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
        <div className="max-w-6xl mx-auto">
          <Card className="mb-8 overflow-hidden shadow-xl border-0 animate-pulse">
            <div className="bg-gray-300 p-6 h-32"></div>
          </Card>
          <div className="space-y-8">
            {[...Array(3)].map((_, i) => (
              <Card
                key={i}
                className="shadow-lg border-0 overflow-hidden animate-pulse"
              >
                <div className="bg-gray-200 p-6 h-16"></div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {[...Array(4)].map((_, j) => (
                      <div key={j} className="space-y-2">
                        <div className="h-5 bg-gray-200 rounded w-20"></div>
                        <div className="h-12 bg-gray-100 border border-gray-200 rounded-xl"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Enhanced Header */}
        <Card className="mb-8 overflow-hidden shadow-xl border-0">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <Typography
                  variant="h4"
                  className="font-bold mb-2 flex items-center gap-2"
                >
                  <MdPhone size={32} />
                  {isEditMode ? "Edit" : "Create"} CM Helpline Record
                </Typography>
                <Typography variant="body1" className="text-red-100">
                  {isEditMode
                    ? "Update existing CM helpline record details"
                    : "Create new CM helpline record for issue tracking and review"}
                </Typography>
              </div>
              <div className="text-right">
                <Chip
                  label={isEditMode ? "Edit Mode" : "Create Mode"}
                  className="!bg-white !text-red-600 !font-semibold"
                />
              </div>
            </div>
          </div>
        </Card>

        <form className="space-y-8">
          {/* Basic Information Section */}
          <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20 p-6 border-b">
                <Typography
                  variant="h6"
                  className="font-bold text-gray-800 dark:text-white flex items-center gap-2"
                >
                  Basic Information
                </Typography>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Serial Number
                    </label>
                    <input
                      type="text"
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300"
                      placeholder="Enter Serial Number"
                      value={serialNo}
                      onChange={(e) => setSerialNo(e.target.value)}
                      required
                    />
                  </div> */}

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Date of Review
                    </label>
                    <div className="relative">
                      <ClientOnlyDatePicker
                        selected={dateOfReview}
                        onChange={(date) => setDateOfReview(date)}
                        placeholder="Select review date"
                        className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300"
                      />
                      <BsCalendarDate
                        size={18}
                        className="absolute top-3 right-3 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <HiOutlineClock /> Period of Pendency (Days)
                    </label>
                    <input
                      type="number"
                      min="0"
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300"
                      placeholder="Enter number of pending days"
                      value={periodOfPendency}
                      onChange={(e) => setPeriodOfPendency(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <HiOutlineOfficeBuilding /> Related Department
                    </label>
                    <div className="max-w-md relative">
                      <Select
                        value={relatedDept}
                        onChange={handleChangeDepartment}
                        displayEmpty
                        className="w-full !rounded-xl !bg-white dark:!bg-gray-700"
                        MenuProps={{
                          PaperProps: {
                            style: {
                              maxHeight: 300,
                              width: "auto",
                              minWidth: "10%",
                              padding: 0,
                            },
                          },
                          anchorOrigin: {
                            vertical: "bottom",
                            horizontal: "center",
                          },
                          transformOrigin: {
                            vertical: "top",
                            horizontal: "center",
                          },
                        }}
                      >
                        {/* Search Box */}
                        <div className="p-2 border-b border-gray-200 dark:border-gray-600 sticky top-0 bg-white dark:bg-gray-700 z-50">
                          <TextField
                            size="small"
                            placeholder="Search departments..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onClick={(e) => e.stopPropagation()}
                            onKeyDown={(e) => e.stopPropagation()}
                            className="w-full"
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <HiOutlineSearch className="text-gray-400" />
                                </InputAdornment>
                              ),
                              className:
                                "!rounded-lg !bg-gray-50 dark:!bg-gray-600",
                            }}
                          />
                        </div>

                        <MenuItem value="">
                          <em className="text-gray-400">Select Department</em>
                        </MenuItem>

                        {filteredDepartments.length > 0 ? (
                          filteredDepartments.map((item, index) => (
                            <MenuItem key={item._id || index} value={item.name}>
                              {item.name}
                            </MenuItem>
                          ))
                        ) : (
                          <MenuItem disabled>
                            <em className="text-gray-400">
                              No departments found
                            </em>
                          </MenuItem>
                        )}
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                    Pending Details
                  </label>
                  <textarea
                    className="w-full h-32 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300 resize-none"
                    placeholder="Enter detailed information about pending issues..."
                    value={pendingDetails}
                    onChange={(e) => setPendingDetails(e.target.value)}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Status and Review Section */}
          <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-gray-50 to-green-50 dark:from-gray-800 dark:to-green-900/20 p-6 border-b">
                <Typography
                  variant="h6"
                  className="font-bold text-gray-800 dark:text-white flex items-center gap-2"
                >
                  Status & Review Information
                </Typography>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Status
                    </label>
                    <Select
                      value={status}
                      onChange={handleChangeStatus}
                      displayEmpty
                      className="w-full !rounded-xl !bg-white dark:!bg-gray-700"
                      sx={{
                        height: "48px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "12px",
                          "&:hover fieldset": {
                            borderColor: "#3b82f6",
                          },
                          "&.Mui-focused fieldset": {
                            borderColor: "#3b82f6",
                            borderWidth: "2px",
                          },
                        },
                      }}
                    >
                      <MenuItem value="">
                        <em className="text-gray-400">Select Status</em>
                      </MenuItem>
                      <MenuItem value="Open">
                        <div className="flex items-center gap-2">
                          <MdCheckCircle className="text-green-500" />
                          Open
                        </div>
                      </MenuItem>
                      <MenuItem value="Resolved">
                        <div className="flex items-center gap-2">
                          <MdCheckCircle className="text-green-500" />
                          Resolved
                        </div>
                      </MenuItem>
                      <MenuItem value="In Progress">
                        <div className="flex items-center gap-2">
                          <MdInfo className="text-blue-500" />
                          In Progress
                        </div>
                      </MenuItem>
                      <MenuItem value="Pending">
                        <div className="flex items-center gap-2">
                          <MdError className="text-orange-500" />
                          Pending
                        </div>
                      </MenuItem>
                    </Select>
                  </div>

                  {status && (
                    <div className="space-y-2">
                      <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm">
                        Current Status
                      </label>
                      <div className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                        {getStatusIcon(status)}
                        <Chip
                          label={status}
                          color={getStatusColor(status)}
                          size="small"
                          className="font-semibold"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Review at Divisional Level
                    </label>
                    <Select
                      value={reviewAtDivisionalLevel}
                      onChange={handleChangeReviewDivisional}
                      displayEmpty
                      className="w-full !rounded-xl !bg-white dark:!bg-gray-700"
                      sx={{
                        height: "48px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "12px",
                        },
                      }}
                    >
                      <MenuItem value="Pending">
                        <em className="text-orange-500">Pending</em>
                      </MenuItem>
                      <MenuItem value="Yes">
                        <span className="text-green-600 font-medium">Yes</span>
                      </MenuItem>
                      <MenuItem value="No">
                        <span className="text-red-600 font-medium">No</span>
                      </MenuItem>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Review at CS Level
                    </label>
                    <Select
                      value={reviewAtCsLevel}
                      onChange={handleChangeReviewCs}
                      displayEmpty
                      className="w-full !rounded-xl !bg-white dark:!bg-gray-700"
                      sx={{
                        height: "48px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "12px",
                        },
                      }}
                    >
                      <MenuItem value="Pending">
                        <em className="text-orange-500">Pending</em>
                      </MenuItem>
                      <MenuItem value="Yes">
                        <span className="text-green-600 font-medium">Yes</span>
                      </MenuItem>
                      <MenuItem value="No">
                        <span className="text-red-600 font-medium">No</span>
                      </MenuItem>
                    </Select>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Reason for Delay
                    </label>
                    <textarea
                      className="w-full h-24 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300 resize-none"
                      placeholder="Enter reason for delay (optional)..."
                      value={reasonForDelay}
                      onChange={(e) => setReasonForDelay(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Outcome of Review
                    </label>
                    <textarea
                      className="w-full h-24 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300 resize-none"
                      placeholder="Enter outcome of review (optional)..."
                      value={outcomeOfReview}
                      onChange={(e) => setOutcomeOfReview(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Action on Defaulter
                    </label>
                    <textarea
                      className="w-full h-24 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300 resize-none"
                      placeholder="Enter action taken on defaulter (optional)..."
                      value={actionOnDefaulter}
                      onChange={(e) => setActionOnDefaulter(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* File Uploads Section */}
          {/* <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-gray-50 to-purple-50 dark:from-gray-800 dark:to-purple-900/20 p-6 border-b">
                <Typography
                  variant="h6"
                  className="font-bold text-gray-800 dark:text-white flex items-center gap-2"
                >
                  File Uploads & Additional Information
                </Typography>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <IoDocumentTextOutline /> Upload Letter
                    </label>
                    <div className="relative group">
                      <div className="w-full h-20 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-400 outline-none rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 relative flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-br hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 cursor-pointer group-hover:scale-[1.02]">
                        <input
                          type="file"
                          className="w-full h-full opacity-0 absolute top-0 left-0 z-10 cursor-pointer"
                          onChange={handleLetterUpload}
                          accept=".pdf,.doc,.docx"
                        />
                        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                          <MdCloudUpload size={24} />
                          <span className="font-medium">
                            {letterFile
                              ? letterFile.name || "File Selected"
                              : "Click to Upload Letter"}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          PDF, DOC, DOCX files accepted
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <IoImageOutline /> Upload Picture
                    </label>
                    <div className="relative group">
                      <div className="w-full h-20 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-400 outline-none rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 relative flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-br hover:from-purple-100 hover:to-pink-100 transition-all duration-300 cursor-pointer group-hover:scale-[1.02]">
                        <input
                          type="file"
                          className="w-full h-full opacity-0 absolute top-0 left-0 z-10 cursor-pointer"
                          onChange={handlePictureUpload}
                          accept="image/*"
                        />
                        <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                          <MdCloudUpload size={24} />
                          <span className="font-medium">
                            {pictureFile
                              ? pictureFile.name || "File Selected"
                              : "Click to Upload Picture"}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          JPG, PNG, GIF files accepted
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      Last Login by Department
                    </label>
                    <input
                      type="text"
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300"
                      placeholder="Enter last login information (optional)"
                      value={lastLogin}
                      onChange={(e) => setLastLogin(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card> */}

          {/* Action Buttons */}
          <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-center justify-end gap-4">
                <Button
                  variant="outlined"
                  color="error"
                  className="!rounded-xl !px-8 !py-3 !font-semibold !border-2 hover:!bg-red-50 !transition-all !duration-300"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  className="!bg-gradient-to-r !from-red-600 !to-orange-600 hover:!from-red-700 hover:!to-orange-700 !rounded-xl !px-8 !py-3 !font-semibold !shadow-lg hover:!shadow-xl !transition-all !duration-300 !transform hover:!scale-105"
                  onClick={handleSubmit}
                >
                  {isEditMode
                    ? "Update Helpline Record"
                    : "Submit Helpline Record"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
};

export default CmHelpline;
