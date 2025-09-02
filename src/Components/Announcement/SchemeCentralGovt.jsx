"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { MdCloudUpload, MdCheckCircle, MdError, MdInfo } from "react-icons/md";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  Button,
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  Autocomplete, // Add this
  TextField, // Add this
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

const SchemeCentralGovt = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [mounted, setMounted] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [startDate2, setStartDate2] = useState(null);
  const [startDate3, setStartDate3] = useState(null);

  const [status, setStatus] = useState("");
  const [district, setDistrict] = useState("");
  const [department, setDepartment] = useState("");

  const [departments, setDepartments] = useState([]);

  const [sNo, setSNo] = useState("");
  const [details, setDetails] = useState("");
  const [beneficiaries, setBeneficiaries] = useState("");
  const [lastLogin, setLastLogin] = useState("");
  const [reason, setReason] = useState("");
  const [letterFile, setLetterFile] = useState(null);
  const [pictureFile, setPictureFile] = useState(null);
  const [documentFile, setDocumentFile] = useState(null);

  const { id } = useParams();
  const router = useRouter();
  const isEditMode = !!id;

  // --- District search + list ---
  const DISTRICTS = [
    "Almora",
    "Bageshwar",
    "Chamoli",
    "Champawat",
    "Dehradun",
    "Haridwar",
    "Nainital",
    "Pauri Garhwal",
    "Pithoragarh",
    "Rudraprayag",
    "Tehri Garhwal",
    "Udham Singh Nagar",
    "Uttarkashi",
  ];

  const [districtSearch, setDistrictSearch] = useState("");

  const filteredDistricts = useMemo(() => {
    const term = districtSearch.trim().toLowerCase();
    if (!term) return DISTRICTS;
    return DISTRICTS.filter((d) => d.toLowerCase().includes(term));
  }, [districtSearch]);

  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
    // Initialize dates only on client side
    if (!startDate) setStartDate(new Date());
    if (!startDate2) setStartDate2(new Date());
    if (!startDate3) setStartDate3(new Date());

    // Load CSS dynamically on client side
    if (typeof document !== "undefined") {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href =
        "https://cdn.jsdelivr.net/npm/react-datepicker@4.21.0/dist/react-datepicker.css";
      document.head.appendChild(link);
    }
  }, [startDate, startDate2, startDate3]);

  const fetchSchemeData = useCallback(async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes/${id}`
      );
      const result = await res.json();

      if (result.success) {
        const data = result.data;
        setSNo(data.serialNo || "");
        setStartDate(new Date(data.dateOfApproval));
        setStartDate2(new Date(data.dateOfCompletion));
        setDistrict(data.district || "");
        setDepartment(data.department || "");
        setDetails(data.details || "");
        setBeneficiaries(data.numberOfBeneficiaries || "");
        setStatus(data.status || "");
        setLastLogin(data.lastLogin || "");
        setReason(data.reason || "");
        setLetterFile(data.letterUpload || null);
        setPictureFile(data.pictureUpload || null);
        setDocumentFile(data.documentUpload || null);
      } else {
        toast.error("Failed to load scheme");
      }
    } catch (error) {
      console.error("Error loading:", error);
      toast.error("Error loading data");
    }
  }, [id]);

  const fetchDepartments = useCallback(async () => {
    try {
      const urls = [
        "https://cmbhartibackend.onrender.com/api/departments/govt/",
        "https://cmbhartibackend.onrender.com/api/departments/public/",
        "https://cmbhartibackend.onrender.com/api/departments/aided/",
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

  // Add this helper function inside the component (like in file [6])
  const downloadDocument = (fileName) => {
    if (!fileName) return;
    const link = document.createElement("a");
    link.href = `${process.env.NEXT_PUBLIC_BASE_URL}/uploads/${fileName}`;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // Fetch scheme data on mount and when ID or edit mode changes
  useEffect(() => {
    if (isEditMode && mounted) {
      fetchSchemeData();
    }
  }, [id, mounted, fetchSchemeData, isEditMode]);

  // Fetch departments and scheme data on ID change
  useEffect(() => {
    if (isEditMode) {
      fetchSchemeData();
    }
    fetchDepartments(); // <-- fetch dynamically
  }, [id, fetchSchemeData, isEditMode, fetchDepartments]);

  const handleChangeDistrict = (event) => {
    setDistrict(event.target.value);
  };

  const handleChangeDepartment = (event) => {
    setDepartment(event.target.value);
  };

  const handleChangeStatus = (event) => {
    setStatus(event.target.value);
  };

  const handleLetterUpload = (e) => setLetterFile(e.target.files[0]);
  const handlePictureUpload = (e) => setPictureFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!startDate || !startDate2) {
      toast.error("Please select both dates");
      return;
    }

    try {
      const formData = new FormData();
      // formData.append("serialNo", sNo);
      formData.append("dateOfApproval", startDate.toISOString());
      formData.append("dateOfCompletion", startDate2.toISOString());
      formData.append("district", district);
      formData.append("department", department);
      formData.append("details", details);
      formData.append("numberOfBeneficiaries", beneficiaries);
      formData.append("status", status);
      if (reason) formData.append("reason", reason);
      if (lastLogin) {
        formData.append("lastLogin", new Date(lastLogin).toISOString());
      }

      if (letterFile) formData.append("letterFile", letterFile);
      if (pictureFile) formData.append("pictureFile", pictureFile);
      if (documentFile) formData.append("documentFile", documentFile);

      const res = await fetch(
        isEditMode
          ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes/${id}`
          : `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes/`,
        {
          method: isEditMode ? "PUT" : "POST",
          body: formData,
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to submit");
      }

      const result = await res.json();
      toast.success("Scheme submitted successfully!");
      router.back();
      console.log(result);

      // Reset form after successful submission (only for new entries)
      if (!isEditMode) {
        setSNo("");
        setStartDate(new Date());
        setStartDate2(new Date());
        setStartDate3(new Date());
        setDistrict("");
        setDepartment("");
        setDetails("");
        setBeneficiaries("");
        setStatus("");
        setReason("");
        setLastLogin("");
        setLetterFile(null);
        setPictureFile(null);
      }
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Submission failed: " + error.message);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return <MdCheckCircle className="text-green-500" />;
      case "In Progress":
        return <MdInfo className="text-blue-500" />;
      case "Pending":
        return <MdError className="text-orange-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "success";
      case "In Progress":
        return "info";
      case "Pending":
        return "warning";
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
          <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <Typography variant="h4" className="font-bold mb-2">
                  {isEditMode ? "✏️ Edit" : "➕ Create"} PM Scheme
                </Typography>
                <Typography variant="body1" className="text-green-100">
                  {isEditMode
                    ? "Update existing PM scheme details"
                    : "Add new PM scheme to the system"}
                </Typography>
              </div>
              <div className="text-right">
                <Chip
                  label={isEditMode ? "Edit Mode" : "Create Mode"}
                  className="!bg-white !text-green-600 !font-semibold"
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
                  📄 Basic Information
                </Typography>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      🔢 Serial Number
                    </label>
                    <input
                      type="text"
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300"
                      placeholder="Enter Serial Number"
                      value={sNo}
                      onChange={(e) => setSNo(e.target.value)}
                    />
                  </div> */}

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      📅 Date of Approval
                    </label>
                    <div className="relative">
                      <ClientOnlyDatePicker
                        selected={startDate}
                        onChange={(date) => setStartDate(date)}
                        placeholder="Select approval date"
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
                      📅 Date of Completion
                    </label>
                    <div className="relative">
                      <ClientOnlyDatePicker
                        selected={startDate2}
                        onChange={(date) => setStartDate2(date)}
                        placeholder="Select completion date"
                        className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300"
                        popperPlacement="top-start"
                        withPortal
                      />
                      <BsCalendarDate
                        size={18}
                        className="absolute top-3 right-3 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <HiOutlineLocationMarker /> District
                    </label>
                    {/* <Select
                      value={district}
                      onChange={handleChangeDistrict}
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
                        <em className="text-gray-400">Select District</em>
                      </MenuItem>
                      <MenuItem value="Almora">Almora</MenuItem>
                      <MenuItem value="Bageshwar">Bageshwar</MenuItem>
                      <MenuItem value="Chamoli">Chamoli</MenuItem>
                      <MenuItem value="Champawat">Champawat</MenuItem>
                      <MenuItem value="Dehradun">Dehradun</MenuItem>
                      <MenuItem value="Haridwar">Haridwar</MenuItem>
                      <MenuItem value="Nainital">Nainital</MenuItem>
                      <MenuItem value="Pauri Garhwal">Pauri Garhwal</MenuItem>
                      <MenuItem value="Pithoragarh">Pithoragarh</MenuItem>
                      <MenuItem value="Rudraprayag">Rudraprayag</MenuItem>
                      <MenuItem value="Tehri Garhwal">Tehri Garhwal</MenuItem>
                      <MenuItem value="Udham Singh Nagar">
                        Udham Singh Nagar
                      </MenuItem>
                      <MenuItem value="Uttarkashi">Uttarkashi</MenuItem>
                    </Select> */}

                    <Select
                      value={district}
                      onChange={handleChangeDistrict}
                      onClose={() => setDistrictSearch("")} // optional: clear search when menu closes
                      displayEmpty
                      className="w-full !rounded-xl !bg-white dark:!bg-gray-700"
                      sx={{
                        height: "48px",
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "12px",
                          "&:hover fieldset": { borderColor: "#3b82f6" },
                          "&.Mui-focused fieldset": {
                            borderColor: "#3b82f6",
                            borderWidth: "2px",
                          },
                        },
                      }}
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
                      {/* Sticky search box at top of menu */}
                      <div className="p-2 border-b border-gray-200 dark:border-gray-600 sticky top-0 bg-white dark:bg-gray-700 z-50">
                        <TextField
                          size="small"
                          placeholder="Search districts..."
                          value={districtSearch}
                          onChange={(e) => setDistrictSearch(e.target.value)}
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
                        <em className="text-gray-400">Select District</em>
                      </MenuItem>

                      {filteredDistricts.length ? (
                        filteredDistricts.map((d) => (
                          <MenuItem key={d} value={d}>
                            {d}
                          </MenuItem>
                        ))
                      ) : (
                        <MenuItem disabled>
                          <em className="text-gray-400">No districts found</em>
                        </MenuItem>
                      )}
                    </Select>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                    📝 Details
                  </label>
                  <textarea
                    className="w-full h-32 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 py-3 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300 resize-none"
                    placeholder="Brief detail about the scheme"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                    📎 Upload PDF or Word Document
                  </label>
                  <div className="relative group">
                    <div className="w-full h-20 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-400 outline-none rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 relative flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-br hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 cursor-pointer group-hover:scale-[1.02]">
                      <input
                        type="file"
                        className="w-full h-full opacity-0 absolute top-0 left-0 z-10 cursor-pointer"
                        onChange={(e) => setDocumentFile(e.target.files[0])}
                        accept=".pdf,.doc,.docx"
                      />
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                        <MdCloudUpload size={24} />
                        <span className="font-medium">
                          {documentFile
                            ? documentFile.name || "File Selected"
                            : "Click to Upload Document"}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        PDF, DOC, DOCX files accepted
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Department and Status Section */}
          <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-gray-50 to-green-50 dark:from-gray-800 dark:to-green-900/20 p-6 border-b">
                <Typography
                  variant="h6"
                  className="font-bold text-gray-800 dark:text-white flex items-center gap-2"
                >
                  🏢 Department & Status Information
                </Typography>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <HiOutlineOfficeBuilding /> Department
                    </label>
                    <Select
                      value={department}
                      onChange={handleChangeDepartment}
                      displayEmpty
                      className="w-full !rounded-xl !bg-white dark:!bg-gray-700"
                    >
                      <MenuItem value="">
                        <em className="text-gray-400">Select Department</em>
                      </MenuItem>
                      {departments.map((item, index) => (
                        <MenuItem key={item._id || index} value={item.name}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </div> */}

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      <HiOutlineOfficeBuilding /> Department
                    </label>
                    <div className="max-w-md relative">
                      <Select
                        value={department}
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
                          // Uncomment the next line if you want the dropdown to stay within a specific container
                          // container: document.getElementById('your-container-id'),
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

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      👥 Number of Beneficiaries
                    </label>
                    <input
                      type="text"
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300"
                      placeholder="Enter number of beneficiaries"
                      value={beneficiaries}
                      onChange={(e) => setBeneficiaries(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      ⚡ Status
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
                      <MenuItem value="Completed">
                        <div className="flex items-center gap-2">
                          <MdCheckCircle className="text-green-500" />
                          Completed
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
                </div>

                {/* Conditional Status-based Fields */}
                {(status === "In Progress" || status === "Pending") && (
                  <div className="mt-6 space-y-6">
                    <div className="space-y-2">
                      <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                        ⚠️ Reason for Delay
                      </label>
                      <textarea
                        className="w-full h-32 border-2 border-orange-200 dark:border-orange-600 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 rounded-xl px-4 py-3 bg-orange-50 dark:bg-orange-900/20 transition-all duration-300 resize-none"
                        placeholder="Please explain the reason for delay..."
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        disabled
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                        🎯 Expected Completion Date
                      </label>
                      <div className="relative">
                        <DatePicker
                          selected={startDate3}
                          onChange={(date) => setStartDate3(date)}
                          placeholder="Select expected completion date"
                          className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300"
                          disabled
                        />
                        <BsCalendarDate
                          size={18}
                          className="absolute top-3 right-3 text-gray-400 pointer-events-none"
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                )}

                {status === "Completed" && (
                  <div className="mt-6 space-y-2">
                    <label className="text-gray-700 dark:text-gray-300 font-semibold text-sm flex items-center gap-2">
                      ✅ Completion Date & Time
                    </label>
                    <div className="relative">
                      <ClientOnlyDatePicker
                        selected={startDate3}
                        onChange={(date) => setStartDate3(date)}
                        placeholder="Select actual completion date"
                        className="w-full h-12 border-2 border-green-200 dark:border-green-600 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-xl px-4 bg-green-50 dark:bg-green-900/20 transition-all duration-300"
                      />
                      <BsCalendarDate
                        size={18}
                        className="absolute top-3 right-3 text-green-400 pointer-events-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* File Uploads and Additional Info */}
          {/* <Card className="shadow-lg border-0 overflow-hidden">
            <CardContent className="p-0">
              <div className="bg-gradient-to-r from-gray-50 to-purple-50 dark:from-gray-800 dark:to-purple-900/20 p-6 border-b">
                <Typography
                  variant="h6"
                  className="font-bold text-gray-800 dark:text-white flex items-center gap-2"
                >
                  📎 File Uploads & Additional Information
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
                      👤 Last Login by Department
                    </label>
                    <input
                      type="text"
                      className="w-full h-12 border-2 border-gray-200 dark:border-gray-600 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl px-4 bg-white dark:bg-gray-700 transition-all duration-300 hover:border-gray-300"
                      placeholder="Enter last login information"
                      value={lastLogin}
                      onChange={(e) => setLastLogin(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card> */}

          {/* Download Letter if available */}
          {letterFile && (
            <button
              type="button"
              onClick={() => downloadDocument(letterFile)}
              className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition mt-3"
            >
              📥 Download Letter
            </button>
          )}

          {/* Download Picture if available */}
          {pictureFile && (
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                onClick={() => downloadDocument(pictureFile)}
                className="inline-flex items-center px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition"
              >
                📥 Download Image
              </button>

              {/* Optional preview like in file [6] */}
              <img
                src={`${
                  process.env.NEXT_PUBLIC_BASE_URL
                }/uploads/${encodeURIComponent(pictureFile)}`}
                alt="Uploaded Preview"
                className="w-16 h-16 object-cover rounded border"
              />
            </div>
          )}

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
                  ❌ Cancel
                </Button>
                <Button
                  variant="contained"
                  className="!bg-gradient-to-r !from-green-600 !to-teal-600 hover:!from-green-700 hover:!to-teal-700 !rounded-xl !px-8 !py-3 !font-semibold !shadow-lg hover:!shadow-xl !transition-all !duration-300 !transform hover:!scale-105"
                  onClick={handleSubmit}
                >
                  {isEditMode ? "💾 Update Scheme" : "🚀 Submit Scheme"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
};

export default SchemeCentralGovt;
