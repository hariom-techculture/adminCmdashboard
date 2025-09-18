// "use client";
// import React, { useState } from "react";
// import { useCallback } from "react";
// import { useEffect, useRef } from "react";

// import $ from "jquery";
// import "datatables.net-dt/css/dataTables.dataTables.min.css";

// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import {
//   Button,
//   Tabs,
//   Tab,
//   Chip,
//   TextField,
//   InputAdornment,
// } from "@mui/material";
// import {
//   MdOutlineEdit,
//   MdOutlineDeleteOutline,
//   MdSearch,
// } from "react-icons/md";
// import Tooltip from "@mui/material/Tooltip";
// // import SearchBox from "@/Components/SearchBox";
// import { PiExportBold } from "react-icons/pi";
// import { IoMdAdd } from "react-icons/io";
// import { LiaFilterSolid } from "react-icons/lia";
// import Checkbox from "@mui/material/Checkbox";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import toast from "react-hot-toast";

// const label = { inputProps: { "aria-label": "Checkbox demo" } };

// const SearchBox = ({ placeholder, onSearch, className = "" }) => {
//   const [searchValue, setSearchValue] = useState("");

//   const handleSearch = (e) => {
//     const value = e.target.value;
//     setSearchValue(value);
//     if (onSearch) {
//       onSearch(value);
//     }
//   };

//   return (
//     <TextField
//       fullWidth
//       variant="outlined"
//       placeholder={placeholder}
//       value={searchValue}
//       onChange={handleSearch}
//       className={className}
//       InputProps={{
//         startAdornment: (
//           <InputAdornment position="start">
//             <MdSearch size={20} className="text-gray-400" />
//           </InputAdornment>
//         ),
//       }}
//       sx={{
//         "& .MuiOutlinedInput-root": {
//           borderRadius: "8px",
//           backgroundColor: "white",
//           "&:hover .MuiOutlinedInput-notchedOutline": {
//             borderColor: "#3b82f6",
//           },
//           "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
//             borderColor: "#3b82f6",
//           },
//         },
//       }}
//     />
//   );
// };

// // Define columns for different types
// const getColumnsForType = (type) => {
//   if (type === "schemeCentralGovt" || type === "schemeStateGovt") {
//     return [
//       { id: "serialNo", label: "SERIAL NO", minWidth: 120 },
//       // { id: "announcementNo", label: "ANNOUNCEMENT NO", minWidth: 150 },
//       { id: "dateOfApproval", label: "DATE OF APPROVAL", minWidth: 180 },
//       { id: "dateOfCompletion", label: "DATE OF COMPLETION", minWidth: 180 },
//       { id: "district", label: "DISTRICT", minWidth: 120 },
//       { id: "department", label: "DEPARTMENT", minWidth: 140 },
//       { id: "details", label: "DETAILS", minWidth: 200 },
//       { id: "numberOfBeneficiaries", label: "BENEFICIARIES", minWidth: 120 },
//       { id: "status", label: "STATUS", minWidth: 100 },
//       { id: "actions", label: "ACTIONS", minWidth: 120 },
//     ];
//   } else if (type === "innovativeProposals") {
//     return [
//       { id: "serialNo", label: "SERIAL NO", minWidth: 120 },
//       { id: "institutionName", label: "INSTITUTION", minWidth: 180 },
//       { id: "dateOfSubmission", label: " SUBMISSION DATE", minWidth: 180 },
//       { id: "representative", label: " REPRESENTATIVE", minWidth: 160 },
//       { id: "district", label: "DISTRICT", minWidth: 120 },
//       { id: "departmentSubmitted", label: "DEPARTMENT", minWidth: 140 },
//       { id: "officerSubmitted", label: "OFFICER", minWidth: 140 },
//       { id: "actionTaken", label: " ACTION TAKEN", minWidth: 180 },
//       { id: "status", label: " STATUS", minWidth: 100 },
//       { id: "actions", label: "ACTIONS", minWidth: 120 },
//     ];
//   } else {
//     // For CM and PM announcements
//     return [
//       { id: "serialNo", label: "SERIAL NO", minWidth: 120 },
//       { id: "announcementNo", label: "ANNOUNCEMENT NO", minWidth: 150 },
//       {
//         id: "dateOfAnnouncement",
//         label: "ANNOUNCEMENT DATE",
//         minWidth: 180,
//       },
//       { id: "district", label: "DISTRICT", minWidth: 120 },
//       { id: "department", label: "DEPARTMENT", minWidth: 140 },
//       { id: "status", label: "STATUS", minWidth: 100 },
//       { id: "dateOfCompletion", label: "DATE OF COMPLETION", minWidth: 150 },
//       { id: "actions", label: "ACTIONS", minWidth: 120 },
//     ];
//   }
// };

// const Announcement2 = () => {
//   const router = useRouter();
//   const pathname = usePathname();

//   const getAnnouncementTypeFromPath = (path) => {
//     if (path.includes("/announcement/cmAnnouncement")) return "cmAnnouncement";
//     if (path.includes("/announcement/pmAnnouncement")) return "pmAnnouncement";
//     if (path.includes("/announcement/schemeCentralGovt"))
//       return "schemeCentralGovt";
//     if (path.includes("/announcement/schemeStateGovt"))
//       return "schemeStateGovt";
//     if (path.includes("/announcement/innovativeProposals"))
//       return "innovativeProposals";
//     return "cmAnnouncement";
//   };

//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [announcementData, setAnnouncementData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [activeTab, setActiveTab] = useState(
//     getAnnouncementTypeFromPath(pathname)
//   );

//   useEffect(() => {
//     const currentType = getAnnouncementTypeFromPath(pathname);
//     setActiveTab(currentType);
//   }, [pathname]);

//   // ===========================
//   const tableRef = useRef(null);

//   // ==========================

//   const getApiEndpoint = (type) => {
//     const endpoints = {
//       cmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-announcements`,
//       pmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/pm-announcements`,
//       schemeCentralGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes`,
//       schemeStateGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/state-govt-schemes`,
//       innovativeProposals: `${process.env.NEXT_PUBLIC_BASE_URL}/api/innovative-proposals`,
//     };
//     return endpoints[type] || endpoints["cmAnnouncement"];
//   };

//   const fetchAnnouncements = useCallback(async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(getApiEndpoint(activeTab));
//       const result = await response.json();

//       if (Array.isArray(result)) {
//         setAnnouncementData(result);
//       } else if (result.success) {
//         setAnnouncementData(
//           result.announcements || result.schemes || result.proposals || []
//         );
//       } else {
//         toast.error(
//           `Failed to fetch data: ${result?.message || "Unknown error"}`
//         );
//       }
//     } catch (error) {
//       console.error("Error fetching data:", error);
//       toast.error("Error fetching data");
//     } finally {
//       setLoading(false);
//     }
//   }, [activeTab]);

//   useEffect(() => {
//     fetchAnnouncements();
//   }, [fetchAnnouncements]);

//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(+event.target.value);
//     setPage(0);
//   };

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//   };

//   const handleTabChange = (event, newValue) => {
//     setActiveTab(newValue);
//     router.push(`/announcement/${newValue}`);
//     setPage(0);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this item?")) {
//       try {
//         const loadingToast = toast.loading("Deleting item...");
//         const response = await fetch(`${getApiEndpoint(activeTab)}/${id}`, {
//           method: "DELETE",
//         });

//         const result = await response.json();

//         if (result.success) {
//           setAnnouncementData(
//             announcementData.filter((item) => item._id !== id)
//           );
//           toast.success("Item deleted successfully");
//         } else {
//           toast.error(`Failed to delete: ${result.message}`);
//         }
//       } catch (error) {
//         console.error("Error deleting item:", error);
//         toast.error("An error occurred while deleting");
//       } finally {
//         toast.dismiss();
//       }
//     }
//   };

//   const getAnnouncementTypeLabel = (type) => {
//     switch (type) {
//       case "cmAnnouncement":
//         return "CM Announcements";
//       case "pmAnnouncement":
//         return "PM Announcements";
//       case "schemeCentralGovt":
//         return "Central Govt Schemes";
//       case "schemeStateGovt":
//         return "State Govt Schemes";
//       case "innovativeProposals":
//         return "Innovative Proposals";
//       default:
//         return "Announcements";
//     }
//   };

//   const getAddLink = () => `/announcement/${activeTab}/add`;
//   const getEditLink = (id) => `/announcement/${activeTab}/edit/${id}`;

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case "completed":
//         return "success";
//       case "pending":
//         return "warning";
//       case "in progress":
//         return "info";
//       default:
//         return "default";
//     }
//   };

//   const isSchemeType = (type) => {
//     return type === "schemeCentralGovt" || type === "schemeStateGovt";
//   };

//   const isInnovativeType = (type) => {
//     return type === "innovativeProposals";
//   };

//   const filteredAnnouncementData = announcementData.filter((item) => {
//     const query = searchQuery.toLowerCase();
//     return (
//       item.serialNo?.toLowerCase().includes(query) ||
//       item.announcementNo?.toLowerCase().includes(query) ||
//       item.details?.toLowerCase().includes(query) ||
//       item.district?.toLowerCase().includes(query) ||
//       item.department?.toLowerCase().includes(query) ||
//       item.departmentSubmitted?.toLowerCase().includes(query) ||
//       item.status?.toLowerCase().includes(query) ||
//       item.numberOfBeneficiaries?.toLowerCase().includes(query) ||
//       item.institutionName?.toLowerCase().includes(query) ||
//       item.representative?.name?.toLowerCase().includes(query) ||
//       item.representative?.contact?.toLowerCase().includes(query) ||
//       item.officerSubmitted?.toLowerCase().includes(query) ||
//       item.actionTaken?.toLowerCase().includes(query) ||
//       (item.dateOfAnnouncement &&
//         new Date(item.dateOfAnnouncement)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(query)) ||
//       (item.dateOfApproval &&
//         new Date(item.dateOfApproval)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(query)) ||
//       (item.dateOfSubmission &&
//         new Date(item.dateOfSubmission)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(query)) ||
//       (item.dateOfCompletion &&
//         new Date(item.dateOfCompletion)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(query))
//     );
//   });

//   useEffect(() => {
//     (async () => {
//       // Dynamically import DataTables after the component mounts
//       const dt = (await import("datatables.net-dt")).default;

//       // Bind DataTables to the same jQuery instance
//       dt(window, $);

//       // Destroy any existing DataTable to avoid reinitialization errors
//       if ($.fn.DataTable.isDataTable("#announcementTable")) {
//         $("#announcementTable").DataTable().destroy();
//       }

//       // Initialize DataTable
//       $("#announcementTable").DataTable({
//         responsive: true,
//         pageLength: 10,
//         ordering: true,
//         searching: true,
//       });
//     })();
//   }, [filteredAnnouncementData]); // Re-run when table data changes

//   const columns = getColumnsForType(activeTab);

//   const renderTableCell = (item, columnId) => {
//     switch (columnId) {
//       case "serialNo":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontWeight: 600,
//               color: "#1e293b",
//             }}
//           >
//             {item.serialNo}
//           </TableCell>
//         );
//       case "announcementNo":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontWeight: 500,
//               color: "#475569",
//             }}
//           >
//             {item.announcementNo || "N/A"}
//           </TableCell>
//         );
//       case "dateOfAnnouncement":
//         return (
//           <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
//             {item.dateOfAnnouncement
//               ? new Date(item.dateOfAnnouncement).toLocaleDateString()
//               : "-"}
//           </TableCell>
//         );
//       case "dateOfApproval":
//         return (
//           <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
//             {item.dateOfApproval
//               ? new Date(item.dateOfApproval).toLocaleDateString()
//               : "-"}
//           </TableCell>
//         );
//       case "dateOfSubmission":
//         return (
//           <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
//             {item.dateOfSubmission
//               ? new Date(item.dateOfSubmission).toLocaleDateString()
//               : "-"}
//           </TableCell>
//         );
//       case "institutionName":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontWeight: 500,
//               color: "#374151",
//             }}
//           >
//             {item.institutionName || "-"}
//           </TableCell>
//         );
//       case "representative":
//         return (
//           <TableCell sx={{ padding: "12px" }}>
//             <div className="text-sm">
//               <div className="font-medium text-gray-900">
//                 {item.representative?.name || "-"}
//               </div>
//               <div className="text-gray-500 text-xs">
//                 {item.representative?.contact || "-"}
//               </div>
//             </div>
//           </TableCell>
//         );
//       case "departmentSubmitted":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontSize: "13px",
//               color: "#374151",
//             }}
//           >
//             {item.departmentSubmitted || "-"}
//           </TableCell>
//         );
//       case "officerSubmitted":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontSize: "13px",
//               color: "#374151",
//             }}
//           >
//             {item.officerSubmitted || "-"}
//           </TableCell>
//         );
//       case "actionTaken":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontSize: "13px",
//               color: "#374151",
//               maxWidth: "180px",
//             }}
//           >
//             <div className="truncate" title={item.actionTaken}>
//               {item.actionTaken || "-"}
//             </div>
//           </TableCell>
//         );
//       case "dateOfCompletion":
//         return (
//           <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
//             {item.dateOfCompletion
//               ? new Date(item.dateOfCompletion).toLocaleDateString()
//               : "-"}
//           </TableCell>
//         );
//       case "district":
//         return (
//           <TableCell sx={{ padding: "12px" }}>
//             <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
//               {item.district}
//             </span>
//           </TableCell>
//         );
//       case "department":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontSize: "13px",
//               color: "#374151",
//             }}
//           >
//             {item.department}
//           </TableCell>
//         );
//       case "details":
//         return (
//           <TableCell
//             sx={{
//               padding: "12px",
//               fontSize: "13px",
//               color: "#374151",
//               maxWidth: "200px",
//             }}
//           >
//             <div className="truncate" title={item.details}>
//               {item.details || "-"}
//             </div>
//           </TableCell>
//         );
//       case "numberOfBeneficiaries":
//         return (
//           <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
//             {item.numberOfBeneficiaries || "-"}
//           </TableCell>
//         );
//       case "status":
//         return (
//           <TableCell sx={{ padding: "12px" }}>
//             <Chip
//               label={item.status}
//               color={getStatusColor(item.status)}
//               size="small"
//               sx={{
//                 fontWeight: 600,
//                 fontSize: "11px",
//                 height: "24px",
//                 borderRadius: "12px",
//               }}
//             />
//           </TableCell>
//         );
//       case "actions":
//         return (
//           <TableCell sx={{ padding: "12px" }}>
//             <div className="flex items-center gap-2">
//               <Tooltip title="Edit Item" placement="top">
//                 <Link href={getEditLink(item._id)}>
//                   <Button
//                     className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-blue-50 hover:!bg-blue-100 !text-blue-600 !transition-all !duration-200 hover:!scale-110"
//                     size="small"
//                   >
//                     <MdOutlineEdit size={18} />
//                   </Button>
//                 </Link>
//               </Tooltip>

//               <Tooltip title="Delete Item" placement="top">
//                 <Button
//                   className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-red-50 hover:!bg-red-100 !text-red-600 !transition-all !duration-200 hover:!scale-110"
//                   onClick={() => handleDelete(item._id)}
//                   size="small"
//                 >
//                   <MdOutlineDeleteOutline size={18} />
//                 </Button>
//               </Tooltip>
//             </div>
//           </TableCell>
//         );
//       default:
//         return <TableCell sx={{ padding: "12px" }}>-</TableCell>;
//     }
//   };

//   return (
//     <div className="w-full mt-6 pl-10">
//       {/* Enhanced Header Card */}
//       <div className="bg-gradient-to-r from-white to-gray-50 dark:from-themeDark dark:to-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
//         {/* Header Section */}
//         <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-2xl font-bold mb-1">
//                 {getAnnouncementTypeLabel(activeTab)}
//               </h2>
//               <p className="text-blue-100 text-sm">
//                 {isSchemeType(activeTab)
//                   ? "Manage and track all government schemes efficiently"
//                   : isInnovativeType(activeTab)
//                   ? "Manage and track all innovative proposals efficiently"
//                   : "Manage and track all announcements efficiently"}
//               </p>
//             </div>
//             <div className="flex items-center gap-3">
//               <Link href={getAddLink()}>
//                 <Button className="!bg-yellow-400 hover:!bg-yellow-500 !text-gray-900 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md hover:!shadow-lg !transition-all !duration-300">
//                   <IoMdAdd size={20} className="mr-2" />
//                   Add{" "}
//                   {isSchemeType(activeTab)
//                     ? "Scheme"
//                     : isInnovativeType(activeTab)
//                     ? "Proposal"
//                     : "Announcement"}
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Enhanced Tabs Section */}
//         <div className="bg-white dark:bg-gray-800 px-6 pt-4 border-b border-gray-100 dark:border-gray-700">
//           <Tabs
//             value={activeTab}
//             onChange={handleTabChange}
//             aria-label="announcement type tabs"
//             variant="fullWidth"
//             sx={{
//               "& .MuiTab-root": {
//                 textTransform: "none",
//                 fontWeight: 600,
//                 fontSize: "14px",
//                 padding: "12px 24px",
//                 borderRadius: "8px 8px 0 0",
//                 margin: "0 4px",
//                 transition: "all 0.3s ease",
//                 "&:hover": {
//                   backgroundColor: "rgba(59, 130, 246, 0.1)",
//                   color: "#3b82f6",
//                 },
//               },
//               "& .Mui-selected": {
//                 backgroundColor: "rgba(59, 130, 246, 0.1)",
//                 color: "#3b82f6 !important",
//               },
//               "& .MuiTabs-indicator": {
//                 display: "none",
//                 height: "3px",
//                 borderRadius: "2px",
//                 backgroundColor: "#3b82f8",
//               },
//             }}
//           >
//             <Tab label="🏛️ CM Announcements" value="cmAnnouncement" />
//             <Tab label="🏢 PM Announcements" value="pmAnnouncement" />
//             <Tab label="📋 Central Govt Schemes" value="schemeCentralGovt" />
//             <Tab label="🏛️ State Govt Schemes" value="schemeStateGovt" />
//             <Tab label="💡 Innovative Proposals" value="innovativeProposals" />
//           </Tabs>
//         </div>

//         {/* Enhanced Search and Filter Section */}
//         <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-100 dark:border-gray-700">
//           <div className="flex items-center justify-between gap-4">
//             <div className="flex-1 max-w-md">
//               {/* <SearchBox
//                 placeholder={`🔍 Search ${
//                   isSchemeType(activeTab)
//                     ? "schemes"
//                     : isInnovativeType(activeTab)
//                     ? "proposals"
//                     : "announcements"
//                 }...`}
//                 width="100%"
//                 onSearch={handleSearch}
//                 className="!rounded-lg !shadow-sm hover:!shadow-md !transition-shadow !duration-300"
//               /> */}
//               <SearchBox
//                 placeholder="🔍 Search announcements by Number..."
//                 onSearch={handleSearch}
//                 className="!rounded-lg !shadow-sm hover:!shadow-md !transition-shadow !duration-300"
//               />
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-700 px-4 py-2 rounded-lg">
//                 Total:{" "}
//                 <span className="font-semibold text-blue-600">
//                   {filteredAnnouncementData.length}
//                 </span>
//               </div>
//               <Button className="!bg-white dark:!bg-gray-700 !text-gray-700 dark:!text-gray-200 !border !border-gray-200 dark:!border-gray-600 hover:!bg-gray-50 dark:hover:!bg-gray-600 !font-medium !px-4 !py-2 !rounded-lg !shadow-sm hover:!shadow-md !transition-all !duration-300">
//                 <LiaFilterSolid size={18} className="mr-2" /> Filters
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Enhanced Table Section */}
//         {loading ? (
//           <div className="p-12 text-center">
//             <div className="inline-flex items-center gap-3 text-blue-600">
//               <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
//               <span className="text-lg font-medium">
//                 Loading{" "}
//                 {isSchemeType(activeTab)
//                   ? "schemes"
//                   : isInnovativeType(activeTab)
//                   ? "proposals"
//                   : "announcements"}
//                 ...
//               </span>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* <TableContainer sx={{ maxHeight: 500 }}>
//               <Table stickyHeader aria-label="data table">
//                 <TableHead>
//                   <TableRow>
//                     <TableCell
//                       sx={{
//                         backgroundColor: "#f8fafc",
//                         borderBottom: "2px solid #e2e8f0",
//                         fontWeight: 700,
//                         fontSize: "12px",
//                         color: "#475569",
//                         padding: "16px 12px",
//                       }}
//                     >
//                       S.No
//                     </TableCell>

//                     {columns.map((column) => (
//                       <TableCell
//                         key={column.id}
//                         sx={{
//                           backgroundColor: "#f8fafc",
//                           borderBottom: "2px solid #e2e8f0",
//                           fontWeight: 700,
//                           fontSize: "12px",
//                           color: "#475569",
//                           padding: "16px 12px",
//                           minWidth: column.minWidth,
//                         }}
//                       >
//                         {column.label}
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredAnnouncementData.length === 0 ? (
//                     <TableRow>
//                       <TableCell
//                         colSpan={columns.length + 1}
//                         align="center"
//                         sx={{ padding: "48px 16px" }}
//                       >
//                         <div className="text-center">
//                           <div className="text-6xl mb-4">
//                             {isSchemeType(activeTab)
//                               ? "📋"
//                               : isInnovativeType(activeTab)
//                               ? "💡"
//                               : "📢"}
//                           </div>
//                           <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
//                             No{" "}
//                             {isSchemeType(activeTab)
//                               ? "schemes"
//                               : isInnovativeType(activeTab)
//                               ? "proposals"
//                               : "announcements"}{" "}
//                             found
//                           </h3>
//                           <p className="text-gray-500 dark:text-gray-500">
//                             Try adjusting your search criteria or add a new{" "}
//                             {isSchemeType(activeTab)
//                               ? "scheme"
//                               : isInnovativeType(activeTab)
//                               ? "proposal"
//                               : "announcement"}
//                           </p>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     filteredAnnouncementData
//                       .slice(
//                         page * rowsPerPage,
//                         page * rowsPerPage + rowsPerPage
//                       )
//                       .map((item, index) => (
//                         <TableRow
//                           hover
//                           tabIndex={-1}
//                           key={item._id}
//                           sx={{
//                             "&:hover": {
//                               backgroundColor: "rgba(59, 130, 246, 0.05)",
//                               transform: "scale(1.001)",
//                               transition: "all 0.2s ease",
//                             },
//                             "&:nth-of-type(even)": {
//                               backgroundColor: "rgba(248, 250, 252, 0.5)",
//                             },
//                           }}
//                         >
//                           <TableCell sx={{ padding: "12px" }}>
//                             {page * rowsPerPage + index + 1}
//                           </TableCell>

//                           {columns.map((column) =>
//                             renderTableCell(item, column.id)
//                           )}
//                         </TableRow>
//                       ))
//                   )}
//                 </TableBody>
//               </Table>
//             </TableContainer> */}
//             <table
//               id="announcementTable"
//               className="display"
//               style={{ width: "100%" }}
//             >
//               <thead>
//                 <tr>
//                   <th>S.No</th>
//                   {columns.map((column) => (
//                     <th key={column.id}>{column.label}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredAnnouncementData.map((item, index) => (
//                   <tr key={item._id}>
//                     <td>{index + 1}</td>
//                     {columns.map((column) => (
//                       <td key={column.id}>
//                         {renderTableCellPlain(item, column.id)}{" "}
//                         {/* Plain text renderer */}
//                       </td>
//                     ))}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>

//             {/* Enhanced Pagination */}
//             <div className="bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700">
//               <TablePagination
//                 rowsPerPageOptions={[10, 25, 50, 100]}
//                 component="div"
//                 count={filteredAnnouncementData.length}
//                 rowsPerPage={rowsPerPage}
//                 page={page}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 sx={{
//                   "& .MuiTablePagination-toolbar": {
//                     padding: "16px 24px",
//                   },
//                   "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
//                     {
//                       fontWeight: 500,
//                       color: "#374151",
//                     },
//                   "& .MuiIconButton-root": {
//                     backgroundColor: "#f3f4f6",
//                     margin: "0 2px",
//                     "&:hover": {
//                       backgroundColor: "#e5e7eb",
//                     },
//                     "&.Mui-disabled": {
//                       backgroundColor: "#f9fafb",
//                       color: "#d1d5db",
//                     },
//                   },
//                 }}
//               />
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Announcement2;

"use client";
import React, { useState, useCallback, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

// MUI & MUI X Components
import {
  Button,
  Tabs,
  Tab,
  Chip,
  TextField,
  InputAdornment,
  Tooltip,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

// Icons
import {
  MdOutlineEdit,
  MdOutlineDeleteOutline,
  MdSearch,
} from "react-icons/md";
import { IoMdAdd } from "react-icons/io";
import { LiaFilterSolid } from "react-icons/lia";
import NewInitiative from "./NewInitiatives";

const SearchBox = ({ placeholder, onSearch, className = "" }) => {
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder={placeholder}
      value={searchValue}
      onChange={handleSearch}
      className={className}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <MdSearch size={20} className="text-gray-400" />
          </InputAdornment>
        ),
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px",
          backgroundColor: "white",
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3b82f6",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#3b82f6",
          },
        },
      }}
    />
  );
};

const Announcement2 = () => {
  const router = useRouter();
  const pathname = usePathname();

  // Helper function to get the announcement type from the URL path
  const getAnnouncementTypeFromPath = (path) => {
    if (path.includes("/announcement/cmAnnouncement")) return "cmAnnouncement";
    if (path.includes("/announcement/pmAnnouncement")) return "pmAnnouncement";
    if (path.includes("/announcement/schemeCentralGovt"))
      return "schemeCentralGovt";
    if (path.includes("/announcement/schemeStateGovt"))
      return "schemeStateGovt";
    if (path.includes("/announcement/innovativeProposals"))
      return "innovativeProposals";
    if (path.includes("/announcement/reviewMeeting")) return "reviewMeeting";
    if (path.includes("/announcement/newInitiatives")) return "newInitiatives";
    if (path.includes("/announcement/hcmInstruction")) return "hcmInstruction";
    if (path.includes("/announcement/statement")) return "statement";
    if (path.includes("/announcement/cmHelpline")) return "cmHelpline";
    return "cmAnnouncement"; // Default
  };

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [announcementData, setAnnouncementData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(
    getAnnouncementTypeFromPath(pathname)
  );

  useEffect(() => {
    const currentType = getAnnouncementTypeFromPath(pathname);
    setActiveTab(currentType);
  }, [pathname]);

  // API endpoint mapping
  const getApiEndpoint = (type) => {
    const endpoints = {
      cmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-announcements`,
      pmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/pm-announcements`,
      schemeCentralGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes`,
      schemeStateGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/state-govt-schemes`,
      innovativeProposals: `${process.env.NEXT_PUBLIC_BASE_URL}/api/innovative-proposals`,
      reviewMeeting: `${process.env.NEXT_PUBLIC_BASE_URL}/api/review-meetings`,
      newInitiatives: `${process.env.NEXT_PUBLIC_BASE_URL}/api/new-initiatives`,
      hcmInstruction: `${process.env.NEXT_PUBLIC_BASE_URL}/api/hcm-instructions`,
      statement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/statements`,
      cmHelpline: `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-helplines`,
    };
    return endpoints[type] || endpoints["cmAnnouncement"];
  };

  // Fetch data from API
  const fetchAnnouncements = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(getApiEndpoint(activeTab));
      const result = await response.json();
      if (Array.isArray(result)) {
        setAnnouncementData(result);
      } else if (result.success) {
        setAnnouncementData(
          result.announcements || result.schemes || result.proposals || []
        );
      } else {
        toast.error(
          `Failed to fetch data: ${result?.message || "Unknown error"}`
        );
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Error fetching data");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleTabChange = (event, newValue) => {
    router.push(`/announcement/${newValue}`);
    setPage(0); // Reset page on tab change
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      const loadingToast = toast.loading("Deleting item...");
      try {
        const response = await fetch(`${getApiEndpoint(activeTab)}/${id}`, {
          method: "DELETE",
        });
        const result = await response.json();
        if (result.success) {
          toast.success("Item deleted successfully");
          fetchAnnouncements(); // Refetch data to update the grid
        } else {
          toast.error(`Failed to delete: ${result.message}`);
        }
      } catch (error) {
        console.error("Error deleting item:", error);
        toast.error("An error occurred while deleting");
      } finally {
        toast.dismiss(loadingToast);
      }
    }
  };

  // Helper functions for labels and links
  const getAnnouncementTypeLabel = (type) => {
    const labels = {
      cmAnnouncement: "CM Announcements",
      pmAnnouncement: "PM Announcements",
      schemeCentralGovt: "Central Govt Schemes",
      schemeStateGovt: "State Govt Schemes",
      innovativeProposals: "Innovative Proposals",
      reviewMeeting: "Review Meetings",
      newInitiatives: "New Initiatives",
      hcmInstruction: "HCM Instructions",
      statement: "MP/MLA Statements",
      cmHelpline: "CM Helpline Status",
    };
    return labels[type] || "Announcements";
  };

  const getAddLink = () => `/announcement/${activeTab}/add`;
  const getEditLink = (id) => `/announcement/${activeTab}/edit/${id}`;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "success";
      case "pending":
        return "warning";
      case "in progress":
        return "info";
      default:
        return "default";
    }
  };

  const isSchemeType = (type) =>
    type === "schemeCentralGovt" || type === "schemeStateGovt";
  const isInnovativeType = (type) => type === "innovativeProposals";

  // Filter data based on search query
  const filteredAnnouncementData = announcementData.filter((item) => {
    const query = searchQuery.toLowerCase();
    return Object.values(item).some((value) =>
      String(value).toLowerCase().includes(query)
    );
  });

  // Define columns for MUI DataGrid
  const getColumnsForType = (type) => {
    const baseColumns = [
      // Actions column is common to all and defined outside the switch
    ];

    let specificColumns = [];

    if (type === "schemeCentralGovt") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/schemeCentralGovt/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },

        {
          field: "dateOfApproval",
          headerName: "DATE OF APPROVAL",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },
        {
          field: "dateOfCompletion",
          headerName: "DATE OF COMPLETION",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },

        {
          field: "expectedCompletion",
          headerName: "EXPECTED COMPLETION",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (isCompleted) return "-";
            const v = params.value;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
          // (optional) keeps sorting/export sensible
        },
        {
          field: "completedOn",
          headerName: "COMPLETED ON",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (!isCompleted) return "-";
            const v = params.row?.expectedCompletion;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
        },
        { field: "district", headerName: "DISTRICT", width: 120 },
        { field: "department", headerName: "DEPARTMENT", width: 140 },
        { field: "details", headerName: "DETAILS", width: 200 },
        {
          field: "numberOfBeneficiaries",
          headerName: "BENEFICIARIES",
          width: 120,
        },
        {
          field: "status",
          headerName: "STATUS",
          width: 120,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
      ];
    } else if (type === "schemeStateGovt") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/schemeStateGovt/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },

        {
          field: "dateOfApproval",
          headerName: "DATE OF APPROVAL",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },
        {
          field: "dateOfCompletion",
          headerName: "DATE OF COMPLETION",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },

        {
          field: "expectedCompletion",
          headerName: "EXPECTED COMPLETION",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (isCompleted) return "-";
            const v = params.value;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
          // (optional) keeps sorting/export sensible
        },
        {
          field: "completedOn",
          headerName: "COMPLETED ON",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (!isCompleted) return "-";
            const v = params.row?.expectedCompletion;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
        },
        { field: "district", headerName: "DISTRICT", width: 120 },
        { field: "department", headerName: "DEPARTMENT", width: 140 },
        { field: "details", headerName: "DETAILS", width: 200 },
        {
          field: "numberOfBeneficiaries",
          headerName: "BENEFICIARIES",
          width: 120,
        },
        {
          field: "status",
          headerName: "STATUS",
          width: 120,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
      ];
    } else if (type === "innovativeProposals") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/innovativeProposals/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        { field: "institutionName", headerName: "INSTITUTION", width: 180 },
        {
          field: "dateOfSubmission",
          headerName: "DATE OF SUBMISSION",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },
        {
          field: "representative",
          headerName: "REPRESENTATIVE",
          width: 160,
          renderCell: (params) => (
            <div>
              <div>{params.value?.name || "-"}</div>
              <div className="text-xs text-gray-500">
                {params.value?.contact || "-"}
              </div>
            </div>
          ),
        },
        { field: "district", headerName: "DISTRICT", width: 120 },
        { field: "departmentSubmitted", headerName: "DEPARTMENT", width: 140 },
        { field: "officerSubmitted", headerName: "OFFICER", width: 140 },
        { field: "actionTaken", headerName: "ACTION TAKEN", width: 180 },
        {
          field: "status",
          headerName: "STATUS",
          width: 120,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
      ];
    } else if (type === "reviewMeeting") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/reviewMeeting/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        { field: "subject", headerName: "SUBJECT", width: 200 },
        { field: "department", headerName: "DEPARTMENT", width: 180 },
        {
          field: "dateOfReview",
          headerName: "DATE OF REVIEW",
          width: 160,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        { field: "keyTakeAways", headerName: "KEY TAKEAWAYS", width: 220 },
        { field: "district", headerName: "DISTRICT", width: 140 },
        { field: "details", headerName: "DETAILS", width: 220 },
        {
          field: "dateOfMoMRelease",
          headerName: "MoM RELEASE DATE",
          width: 180,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        { field: "actionTaken", headerName: "ACTION TAKEN", width: 180 },
      ];
    } else if (type === "newInitiatives") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/newInitiatives/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        { field: "departmentName", headerName: "DEPARTMENT", width: 180 },
        {
          field: "date",
          headerName: "DATE",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        { field: "initiativeName", headerName: "INITIATIVE NAME", width: 200 },
        { field: "details", headerName: "DETAILS", width: 250 },
        {
          field: "status",
          headerName: "STATUS",
          width: 140,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
        // {
        //   field: "uploads",
        //   headerName: "UPLOADS",
        //   width: 200,
        //   renderCell: (params) => (
        //     <div className="flex flex-col space-y-1">
        //       {params.value?.letter ? (
        //         <a
        //           href={params.value.letter}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-blue-600 underline text-sm"
        //         >
        //           Letter
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Letter</span>
        //       )}
        //       {params.value?.picture ? (
        //         <a
        //           href={params.value.picture}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-green-600 underline text-sm"
        //         >
        //           Picture
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Picture</span>
        //       )}
        //     </div>
        //   ),
        // },
        {
          field: "lastLogin",
          headerName: "LAST LOGIN",
          width: 160,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleString() : "-";
          },
        },
      ];
    } else if (type === "hcmInstruction") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/hcmInstruction/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        {
          field: "dateOfReview",
          headerName: "DATE OF REVIEW",
          width: 150,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        { field: "departmentName", headerName: "DEPARTMENT", width: 200 },
        { field: "details", headerName: "DETAILS", width: 250 },
        {
          field: "instructionsByHcm",
          headerName: "INSTRUCTIONS BY HCM",
          width: 250,
        },
        {
          field: "actionByDepartment",
          headerName: "ACTION BY DEPARTMENT",
          width: 250,
        },
        {
          field: "dateOfCompletion",
          headerName: "DATE OF COMPLETION",
          width: 180,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        {
          field: "status",
          headerName: "STATUS",
          width: 140,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
        // {
        //   field: "uploads",
        //   headerName: "UPLOADS",
        //   width: 200,
        //   renderCell: (params) => (
        //     <div className="flex flex-col space-y-1">
        //       {params.value?.letter ? (
        //         <a
        //           href={params.value.letter}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-blue-600 underline text-sm"
        //         >
        //           Letter
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Letter</span>
        //       )}
        //       {params.value?.picture ? (
        //         <a
        //           href={params.value.picture}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-green-600 underline text-sm"
        //         >
        //           Picture
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Picture</span>
        //       )}
        //     </div>
        //   ),
        // },
        {
          field: "lastLogin",
          headerName: "LAST LOGIN",
          width: 160,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleString() : "-";
          },
        },
      ];
    } else if (type === "statement") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 120,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(`/announcement/statement/view/${params.row._id}`)
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        { field: "mpMlaName", headerName: "MP/MLA NAME", width: 180 },
        { field: "constituencyName", headerName: "CONSTITUENCY", width: 180 },
        {
          field: "dateOfStatement",
          headerName: "DATE OF STATEMENT",
          width: 160,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        { field: "details", headerName: "DETAILS", width: 250 },
        { field: "relatedDept", headerName: "RELATED DEPARTMENT", width: 200 },
        { field: "factualBrief", headerName: "FACTUAL BRIEF", width: 220 },
        {
          field: "status",
          headerName: "STATUS",
          width: 140,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
        // {
        //   field: "uploads",
        //   headerName: "UPLOADS",
        //   width: 200,
        //   renderCell: (params) => (
        //     <div className="flex flex-col space-y-1">
        //       {params.value?.letter ? (
        //         <a
        //           href={params.value.letter}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-blue-600 underline text-sm"
        //         >
        //           Letter
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Letter</span>
        //       )}
        //       {params.value?.picture ? (
        //         <a
        //           href={params.value.picture}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-green-600 underline text-sm"
        //         >
        //           Picture
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Picture</span>
        //       )}
        //     </div>
        //   ),
        // },
        {
          field: "lastLogin",
          headerName: "LAST LOGIN",
          width: 160,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleString() : "-";
          },
        },
      ];
    } else if (type === "cmHelpline") {
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 140,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(`/announcement/cmHelpline/view/${params.row._id}`)
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        {
          field: "dateOfReview",
          headerName: "DATE OF REVIEW",
          width: 160,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleDateString() : "-";
          },
        },
        { field: "pendingDetails", headerName: "PENDING DETAILS", width: 220 },
        {
          field: "periodOfPendency",
          headerName: "PERIOD OF PENDENCY",
          width: 180,
        },
        { field: "relatedDept", headerName: "RELATED DEPARTMENT", width: 200 },
        {
          field: "status",
          headerName: "STATUS",
          width: 140,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
        {
          field: "reasonForDelay",
          headerName: "REASON FOR DELAY",
          width: 220,
        },
        {
          field: "reviewAtDivisionalLevel",
          headerName: "DIVISIONAL REVIEW",
          width: 200,
        },
        {
          field: "reviewAtCsLevel",
          headerName: "CS LEVEL REVIEW",
          width: 200,
        },
        {
          field: "outcomeOfReview",
          headerName: "OUTCOME OF REVIEW",
          width: 220,
        },
        {
          field: "actionOnDefaulter",
          headerName: "ACTION ON DEFAULTER",
          width: 220,
        },
        // {
        //   field: "uploads",
        //   headerName: "UPLOADS",
        //   width: 200,
        //   renderCell: (params) => (
        //     <div className="flex flex-col space-y-1">
        //       {params.value?.letter ? (
        //         <a
        //           href={params.value.letter}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-blue-600 underline text-sm"
        //         >
        //           Letter
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Letter</span>
        //       )}
        //       {params.value?.picture ? (
        //         <a
        //           href={params.value.picture}
        //           target="_blank"
        //           rel="noopener noreferrer"
        //           className="text-green-600 underline text-sm"
        //         >
        //           Picture
        //         </a>
        //       ) : (
        //         <span className="text-gray-400 text-sm">No Picture</span>
        //       )}
        //     </div>
        //   ),
        // },
        {
          field: "lastLogin",
          headerName: "LAST LOGIN",
          width: 180,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);
            return dateValue && !isNaN(date) ? date.toLocaleString() : "-";
          },
        },
      ];
    } else if (type === "cmAnnouncement") {
      // CM and PM announcements
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 150,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/cmAnnouncement/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        { field: "announcementNo", headerName: "ANNOUNCEMENT NO", width: 180 },
        // {
        //   field: "dateOfAnnouncement",
        //   headerName: "ANNOUNCEMENT DATE",
        //   width: 180,
        //   valueFormatter: (params) =>
        //     new Date(params.value).toLocaleDateString(),
        // },
        // FIXED code with validation
        {
          field: "dateOfAnnouncement",
          headerName: "ANNOUNCEMENT DATE",
          width: 200,
          renderCell: (params) => {
            // Get the raw value from the row data
            const dateValue = params.value;

            // Create a new Date object
            const date = new Date(dateValue);

            // Check if the original value exists AND if the created date is valid
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString(); // e.g., "8/12/2025"
            }

            // If the date is not valid, return a fallback string
            return "-";
          },
        },
        { field: "district", headerName: "DISTRICT", width: 120 },
        { field: "department", headerName: "DEPARTMENT", width: 250 },
        // {
        //   field: "dateOfCompletion",
        //   headerName: "DATE OF COMPLETION",
        //   width: 150,
        //   valueFormatter: (params) =>
        //     params.value ? new Date(params.value).toLocaleDateString() : "-",
        // },
        {
          field: "dateOfCompletion",
          headerName: "DATE OF COMPLETION",
          width: 180,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },
        {
          field: "completedOn",
          headerName: "COMPLETED ON",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (!isCompleted) return "-";
            const v = params.row?.expectedCompletion;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
          // (optional) keeps sorting/export sensible
          // valueGetter: (params) =>
          //   params.row?.status === "Completed"
          //     ? params.row?.expectedCompletion ?? null
          //     : null,
        },
        // {
        //   field: "expectedCompletion",
        //   headerName: "EXPECTED COMPLETION",
        //   width: 180,
        //   renderCell: (params) => {
        //     const dateValue = params.value;
        //     const date = new Date(dateValue);

        //     // Check if the date is valid before formatting
        //     if (dateValue && !isNaN(date)) {
        //       return date.toLocaleDateString();
        //     }
        //     // Return a clean fallback if not valid
        //     return "-";
        //   },
        // },
        {
          field: "expectedCompletion",
          headerName: "EXPECTED COMPLETION",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (isCompleted) return "-";
            const v = params.value;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
          // (optional) keeps sorting/export sensible
        },
        {
          field: "status",
          headerName: "STATUS",
          width: 120,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
      ];
    } else {
      // CM and PM announcements
      specificColumns = [
        {
          field: "serialNo",
          headerName: "SERIAL NO",
          width: 150,
          renderCell: (params) => (
            <span
              onClick={() =>
                router.push(
                  `/announcement/pmAnnouncement/view/${params.row._id}`
                )
              }
              style={{ color: "#3b82f6", cursor: "pointer", fontWeight: 600 }}
            >
              {params.value}
            </span>
          ),
        },
        { field: "announcementNo", headerName: "ANNOUNCEMENT NO", width: 180 },
        // {
        //   field: "dateOfAnnouncement",
        //   headerName: "ANNOUNCEMENT DATE",
        //   width: 180,
        //   valueFormatter: (params) =>
        //     new Date(params.value).toLocaleDateString(),
        // },
        // FIXED code with validation
        {
          field: "dateOfAnnouncement",
          headerName: "ANNOUNCEMENT DATE",
          width: 200,
          renderCell: (params) => {
            // Get the raw value from the row data
            const dateValue = params.value;

            // Create a new Date object
            const date = new Date(dateValue);

            // Check if the original value exists AND if the created date is valid
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString(); // e.g., "8/12/2025"
            }

            // If the date is not valid, return a fallback string
            return "-";
          },
        },
        { field: "district", headerName: "DISTRICT", width: 120 },
        { field: "department", headerName: "DEPARTMENT", width: 250 },
        // {
        //   field: "dateOfCompletion",
        //   headerName: "DATE OF COMPLETION",
        //   width: 150,
        //   valueFormatter: (params) =>
        //     params.value ? new Date(params.value).toLocaleDateString() : "-",
        // },
        {
          field: "dateOfCompletion",
          headerName: "DATE OF COMPLETION",
          width: 180,
          renderCell: (params) => {
            const dateValue = params.value;
            const date = new Date(dateValue);

            // Check if the date is valid before formatting
            if (dateValue && !isNaN(date)) {
              return date.toLocaleDateString();
            }
            // Return a clean fallback if not valid
            return "-";
          },
        },
        {
          field: "completedOn",
          headerName: "COMPLETED ON",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (!isCompleted) return "-";
            const v = params.row?.expectedCompletion;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
          // (optional) keeps sorting/export sensible
          // valueGetter: (params) =>
          //   params.row?.status === "Completed"
          //     ? params.row?.expectedCompletion ?? null
          //     : null,
        },
        // {
        //   field: "expectedCompletion",
        //   headerName: "EXPECTED COMPLETION",
        //   width: 180,
        //   renderCell: (params) => {
        //     const dateValue = params.value;
        //     const date = new Date(dateValue);

        //     // Check if the date is valid before formatting
        //     if (dateValue && !isNaN(date)) {
        //       return date.toLocaleDateString();
        //     }
        //     // Return a clean fallback if not valid
        //     return "-";
        //   },
        // },
        {
          field: "expectedCompletion",
          headerName: "EXPECTED COMPLETION",
          width: 180,
          renderCell: (params) => {
            const isCompleted = params.row?.status === "Completed";
            if (isCompleted) return "-";
            const v = params.value;
            const d = new Date(v);
            return v && !isNaN(d) ? d.toLocaleDateString() : "-";
          },
          // (optional) keeps sorting/export sensible
        },
        {
          field: "status",
          headerName: "STATUS",
          width: 120,
          renderCell: (params) => (
            <Chip
              label={params.value}
              color={getStatusColor(params.value)}
              size="small"
            />
          ),
        },
      ];
    }

    return [
      ...specificColumns,
      // {
      //   field: "status",
      //   headerName: "STATUS",
      //   width: 120,
      //   renderCell: (params) => (
      //     <Chip
      //       label={params.value}
      //       color={getStatusColor(params.value)}
      //       size="small"
      //     />
      //   ),
      // },
      {
        field: "actions",
        headerName: "ACTIONS",
        width: 120,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <div className="flex items-center gap-2">
            <Tooltip title="Edit Item" placement="top">
              <Link href={getEditLink(params.id)}>
                <Button className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-blue-50 hover:!bg-blue-100 !text-blue-600">
                  <MdOutlineEdit size={18} />
                </Button>
              </Link>
            </Tooltip>
            <Tooltip title="Delete Item" placement="top">
              <Button
                className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-red-50 hover:!bg-red-100 !text-red-600"
                onClick={() => handleDelete(params.id)}
              >
                <MdOutlineDeleteOutline size={18} />
              </Button>
            </Tooltip>
          </div>
        ),
      },
    ];
  };

  return (
    <div className="w-full mt-6 pl-10">
      <div className="bg-white dark:bg-themeDark rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">
                {getAnnouncementTypeLabel(activeTab)}
              </h2>
              <p className="text-blue-100 text-sm">
                {isSchemeType(activeTab)
                  ? "Manage and track all government schemes"
                  : isInnovativeType(activeTab)
                  ? "Manage and track all innovative proposals"
                  : "Manage and track all announcements"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link href={getAddLink()}>
                <Button className="!bg-yellow-400 hover:!bg-yellow-500 !text-gray-900 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md">
                  <IoMdAdd size={20} className="mr-2" />
                  Add{" "}
                  {isSchemeType(activeTab)
                    ? "Scheme"
                    : isInnovativeType(activeTab)
                    ? "Proposal"
                    : "Announcement"}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white dark:bg-gray-950 px-6 pt-4 border-b border-gray-100 dark:border-gray-700 font-extrabold">
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="announcement type tabs"
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTabs-indicator": {
                display: "none",
              },
              "& .MuiTab-root": {
                margin: "0 8px", // Adds 16px of space on the left and right of each tab
                minWidth: "auto", // Allows the tab to size naturally with the margin
                fontWeight: "bold",
              },
            }}
          >
            <Tab label="🏛️ CM Announcements" value="cmAnnouncement" />
            <Tab label="🏢 PM Announcements" value="pmAnnouncement" />
            <Tab label="📋 Central Govt Schemes" value="schemeCentralGovt" />
            <Tab label="🏛️ State Govt Schemes" value="schemeStateGovt" />
            <Tab label="💡 Innovative Proposals" value="innovativeProposals" />
            <Tab label="📅 Review Meetings" value="reviewMeeting" />
            <Tab label="🚀 New Initiatives" value="newInitiatives" />
            <Tab label="📝 HCM Instructions" value="hcmInstruction" />
            <Tab label="📢 Statements" value="statement" />
            <Tab label="📞 CM Helpline" value="cmHelpline" />
          </Tabs>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 max-w-md">
              <SearchBox placeholder="🔍 Search..." onSearch={handleSearch} />
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-700 px-4 py-2 rounded-lg">
                Total:{" "}
                <span className="font-semibold text-blue-600">
                  {filteredAnnouncementData.length}
                </span>
              </div>
              <Button className="!bg-white dark:!bg-gray-700 !text-gray-700 dark:!text-gray-200 !border !border-gray-200 dark:!border-gray-600">
                <LiaFilterSolid size={18} className="mr-2" /> Filters
              </Button>
            </div>
          </div>
        </div>

        {/* DataGrid Section */}
        <div style={{ width: "100%", minHeight: 400 }}>
          <DataGrid
            rows={filteredAnnouncementData}
            columns={getColumnsForType(activeTab)}
            getRowId={(row) => row._id}
            page={page}
            onPageChange={(newPage) => setPage(newPage)}
            pageSize={rowsPerPage}
            onPageSizeChange={(newPageSize) => setRowsPerPage(newPageSize)}
            rowsPerPageOptions={[10, 25, 50, 100]}
            pagination
            loading={loading}
            autoHeight
            sx={{
              border: "none",
              "& .MuiDataGrid-cell:hover": {
                color: "primary.main",
              },
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#f8fafc",
                borderBottom: "2px solid #e2e8f0",
                fontWeight: "bold",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Announcement2;
