// "use client";
// import React, { useState, useEffect } from "react";
// import { useCallback } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import { Button, Tabs, Tab, Chip } from "@mui/material";
// import { MdOutlineEdit } from "react-icons/md";
// import { MdOutlineDeleteOutline } from "react-icons/md";
// import Tooltip from "@mui/material/Tooltip";
// import SearchBox from "@/Components/SearchBox";
// import { PiExportBold } from "react-icons/pi";
// import { IoMdAdd } from "react-icons/io";
// import { LiaFilterSolid } from "react-icons/lia";
// import Checkbox from "@mui/material/Checkbox";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import toast from "react-hot-toast";
// import Image from "next/image";

// const label = { inputProps: { "aria-label": "Checkbox demo" } };

// const columns = [
//   { id: "name", label: "NAME", minWidth: 400 },
//   { id: "language", label: "LANGUAGE", minWidth: 120 },
//   { id: "mainImg", label: "IMAGE", minWidth: 100 },
//   { id: "createdAt", label: "CREATED AT", minWidth: 120 },
//   { id: "ACTIONS", label: "ACTIONS", minWidth: 100 },
// ];

// const DepartmentDataList = () => {
//   const router = useRouter();
//   const pathname = usePathname();

//   // Determine the department type from the URL path
//   const getDepartmentTypeFromPath = (path) => {
//     if (path.includes("/departments/government")) return "government";
//     if (path.includes("/departments/aided")) return "aided";
//     if (path.includes("/departments/public")) return "public";
//     return "government"; // Default to government if path doesn't match
//   };

//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [departmentData, setDepartmentData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [activeTab, setActiveTab] = useState(
//     getDepartmentTypeFromPath(pathname)
//   );

//   useEffect(() => {
//     const currentType = getDepartmentTypeFromPath(pathname);
//     setActiveTab(currentType);
//   }, [pathname]);

//   // const getApiEndpoint = (type) => {
//   //   const endpoints = {
//   //     government: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`,
//   //     aided: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/aided`,
//   //     public: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/public`,
//   //   };
//   //   return endpoints[type] || endpoints["government"];

//   // };

//   const ALL_DEPARTMENTS_API = `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`;

//   // const fetchDepartments = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const response = await fetch(getApiEndpoint(activeTab));
//   //     const result = await response.json();

//   //     if (result.success) {
//   //       setDepartmentData(result.departments);
//   //     } else {
//   //       toast.error(`Failed to fetch departments: ${result.message}`);
//   //     }
//   //   } catch (error) {
//   //     console.error("Error fetching departments:", error);
//   //     toast.error("Error fetching departments");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // const fetchDepartments = useCallback(async () => {
//   //   try {
//   //     setLoading(true);
//   //     const response = await fetch(getApiEndpoint(activeTab));
//   //     const result = await response.json();

//   //     if (result.success) {
//   //       setDepartmentData(result.departments);
//   //     } else {
//   //       toast.error(`Failed to fetch departments: ${result.message}`);
//   //     }
//   //   } catch (error) {
//   //     console.error("Error fetching departments:", error);
//   //     toast.error("Error fetching departments");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // }, [activeTab]);

//   const fetchDepartments = useCallback(async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(ALL_DEPARTMENTS_API);
//       const result = await response.json();

//       if (result.success) {
//         setDepartmentData(result.departments); // Or result.data
//       } else {
//         toast.error(`Failed to fetch departments: ${result.message}`);
//       }
//     } catch (error) {
//       console.error("Error fetching departments:", error);
//       toast.error("Error fetching departments");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchDepartments();
//   }, [fetchDepartments]);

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
//     router.push(`/departments/${newValue}`);
//     setPage(0);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this department?")) {
//       try {
//         const loadingToast = toast.loading("Deleting department...");
//         const response = await fetch(`${ALL_DEPARTMENTS_API}/${id}`, {
//           method: "DELETE",
//         });

//         const result = await response.json();

//         if (result.success) {
//           setDepartmentData(departmentData.filter((item) => item._id !== id));
//           toast.success("Department deleted successfully");
//         } else {
//           toast.error(`Failed to delete: ${result.message}`);
//         }
//       } catch (error) {
//         console.error("Error deleting department:", error);
//         toast.error("An error occurred while deleting");
//       } finally {
//         toast.dismiss();
//       }
//     }
//   };

//   const getDepartmentTypeLabel = (type) => {
//     switch (type) {
//       case "government":
//         return " Departments";
//       case "aided":
//         return "All Departments";
//       case "public":
//         return "All Departments";
//       default:
//         return "All Departments";
//     }
//   };

//   const getAddLink = () => {
//     return `/departments/alldept/add`;
//   };

//   const getEditLink = (id) => {
//     return `/departments/alldept/edit/${id}`;
//   };

//   const getLanguageColor = (language) => {
//     switch (language?.toLowerCase()) {
//       case "english":
//         return "info";
//       case "hindi":
//         return "success";
//       case "tamil":
//         return "warning";
//       case "telugu":
//         return "secondary";
//       default:
//         return "default";
//     }
//   };

//   const filteredDepartmentData = departmentData.filter((dept) =>
//     dept.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="w-full mt-6 pl-10">
//       {/* Enhanced Header Card */}
//       <div className="bg-gradient-to-r from-white to-gray-50 dark:from-themeDark dark:to-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
//         {/* Header Section */}
//         <div className="bg-gradient-to-r  from-blue-600 to-indigo-600 p-6 text-white">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-2xl font-bold mb-1">All Departments</h2>
//               <p className="text-emerald-100 text-sm">
//                 Manage and organize all department information efficiently
//               </p>
//             </div>
//             <div className="flex items-center gap-3">
//               {/* <Button
//                 className="!bg-white !text-emerald-600 hover:!bg-emerald-50 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md hover:!shadow-lg !transition-all !duration-300"
//                 startIcon={<PiExportBold size={18} />}
//               >
//                 Export
//               </Button> */}
//               <Link href={getAddLink()}>
//                 <Button className="!bg-yellow-400 hover:!bg-yellow-500 !text-gray-900 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md hover:!shadow-lg !transition-all !duration-300">
//                   <IoMdAdd size={20} className="mr-2" /> Add Department
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {loading ? (
//           <div className="p-12 text-center">
//             <div className="inline-flex items-center gap-3 text-emerald-600">
//               <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-emerald-600"></div>
//               <span className="text-lg font-medium">
//                 Loading departments...
//               </span>
//             </div>
//           </div>
//         ) : (
//           <>
//             <TableContainer sx={{ maxHeight: 500 }}>
//               <Table stickyHeader aria-label="departments table">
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
//                       📋 NAME
//                     </TableCell>
//                     {/* <TableCell
//                       sx={{
//                         backgroundColor: "#f8fafc",
//                         borderBottom: "2px solid #e2e8f0",
//                         fontWeight: 700,
//                         fontSize: "12px",
//                         color: "#475569",
//                         padding: "16px 12px",
//                       }}
//                     >
//                       🌐 LANGUAGE
//                     </TableCell> */}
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
//                       🖼️ IMAGE
//                     </TableCell>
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
//                       📅 CREATED AT
//                     </TableCell>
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
//                       🔧 ACTIONS
//                     </TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredDepartmentData.length === 0 ? (
//                     <TableRow>
//                       <TableCell
//                         colSpan={columns.length + 1}
//                         align="center"
//                         sx={{ padding: "48px 16px" }}
//                       >
//                         <div className="text-center">
//                           <div className="text-6xl mb-4">🏢</div>
//                           <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
//                             No departments found
//                           </h3>
//                           <p className="text-gray-500 dark:text-gray-500">
//                             Try adjusting your search criteria or add a new
//                             department
//                           </p>
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     filteredDepartmentData
//                       .slice(
//                         page * rowsPerPage,
//                         page * rowsPerPage + rowsPerPage
//                       )
//                       .map((dept, index) => {
//                         return (
//                           <TableRow
//                             hover
//                             role="checkbox"
//                             tabIndex={-1}
//                             key={dept._id}
//                             sx={{
//                               "&:hover": {
//                                 backgroundColor: "rgba(16, 185, 129, 0.05)",
//                                 transform: "scale(1.001)",
//                                 transition: "all 0.2s ease",
//                               },
//                               "&:nth-of-type(even)": {
//                                 backgroundColor: "rgba(248, 250, 252, 0.5)",
//                               },
//                             }}
//                           >
//                             {/* <TableCell sx={{ padding: "12px" }}>
//                               <Checkbox
//                                 {...label}
//                                 size="small"
//                                 sx={{
//                                   color: "#10b981",
//                                   "&.Mui-checked": { color: "#10b981" },
//                                 }}
//                               />
//                             </TableCell> */}
//                             <TableCell sx={{ padding: "12px" }}>
//                               {page * rowsPerPage + index + 1}
//                             </TableCell>

//                             <TableCell sx={{ padding: "12px" }}>
//                               <div className="flex-col w-[200px]">
//                                 <h3 className="font-[600] text-gray-800 dark:text-gray-200">
//                                   {dept.name}
//                                 </h3>
//                               </div>
//                             </TableCell>

//                             {/* <TableCell sx={{ padding: "12px" }}>
//                               <Chip
//                                 label={dept.language}
//                                 color={getLanguageColor(dept.language)}
//                                 size="small"
//                                 sx={{
//                                   fontWeight: 600,
//                                   fontSize: "11px",
//                                   height: "24px",
//                                   borderRadius: "12px",
//                                 }}
//                               />
//                             </TableCell> */}

//                             <TableCell sx={{ padding: "12px" }}>
//                               {dept.mainImg ? (
//                                 <div className="relative group">
//                                   {/* <img
//                                     src={dept.mainImg}
//                                     alt={dept.name}
//                                     className="w-[50px] h-[50px] object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-200"
//                                   /> */}
//                                   <Image
//                                     src={dept.mainImg}
//                                     alt={dept.name || "Department Image"}
//                                     width={50}
//                                     height={50}
//                                     className="object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow duration-200"
//                                   />

//                                   <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-200"></div>
//                                 </div>
//                               ) : (
//                                 <div className="w-[50px] h-[50px] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-700 flex items-center justify-center rounded-lg shadow-inner">
//                                   <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
//                                     🖼️
//                                   </span>
//                                 </div>
//                               )}
//                             </TableCell>

//                             <TableCell
//                               sx={{ padding: "12px", color: "#6b7280" }}
//                             >
//                               {new Date(dept.createdAt).toLocaleDateString()}
//                             </TableCell>

//                             <TableCell sx={{ padding: "12px" }}>
//                               <div className="flex items-center gap-2">
//                                 <Tooltip
//                                   title="Edit Department"
//                                   placement="top"
//                                 >
//                                   <Link href={getEditLink(dept._id)}>
//                                     <Button className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-emerald-50 hover:!bg-emerald-100 !text-emerald-600 !transition-all !duration-200 hover:!scale-110">
//                                       <MdOutlineEdit
//                                         size={18}
//                                         className="text-emerald-600"
//                                       />
//                                     </Button>
//                                   </Link>
//                                 </Tooltip>

//                                 <Tooltip
//                                   title="Delete Department"
//                                   placement="top"
//                                 >
//                                   <Button
//                                     className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-red-50 hover:!bg-red-100 !text-red-600 !transition-all !duration-200 hover:!scale-110"
//                                     onClick={() => handleDelete(dept._id)}
//                                   >
//                                     <MdOutlineDeleteOutline
//                                       size={18}
//                                       className="text-red-600"
//                                     />
//                                   </Button>
//                                 </Tooltip>
//                               </div>
//                             </TableCell>
//                           </TableRow>
//                         );
//                       })
//                   )}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Enhanced Pagination */}
//             <div className="bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700">
//               <TablePagination
//                 rowsPerPageOptions={[10, 25, 50, 100]}
//                 component="div"
//                 count={filteredDepartmentData.length}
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

// export default DepartmentDataList;

"use client";
import React, { useState, useEffect, useCallback } from "react";
import { Button, Chip, Tooltip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { MdOutlineEdit, MdOutlineDeleteOutline } from "react-icons/md";
import { IoMdAdd } from "react-icons/io";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import toast from "react-hot-toast";
import Image from "next/image";
import SearchBox from "@/Components/SearchBox"; // Assuming SearchBox component exists

const DepartmentDataList = () => {
  const router = useRouter();
  const pathname = usePathname();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [departmentData, setDepartmentData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const ALL_DEPARTMENTS_API = `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`;

  const fetchDepartments = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(ALL_DEPARTMENTS_API);
      const result = await response.json();
      if (result.success) {
        setDepartmentData(result.departments || []);
      } else {
        toast.error(`Failed to fetch departments: ${result.message}`);
      }
    } catch (error) {
      console.error("Error fetching departments:", error);
      toast.error("Error fetching departments");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      const loadingToast = toast.loading("Deleting department...");
      try {
        const response = await fetch(`${ALL_DEPARTMENTS_API}/${id}`, {
          method: "DELETE",
        });
        const result = await response.json();
        if (result.success) {
          toast.success("Department deleted successfully");
          fetchDepartments(); // Refetch data
        } else {
          toast.error(`Failed to delete: ${result.message}`);
        }
      } catch (error) {
        console.error("Error deleting department:", error);
        toast.error("An error occurred while deleting");
      } finally {
        toast.dismiss(loadingToast);
      }
    }
  };

  const getAddLink = () => `/departments/alldept/add`;
  const getEditLink = (id) => `/departments/alldept/edit/${id}`;

  const filteredDepartmentData = departmentData.filter((dept) =>
    dept.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Define columns for MUI DataGrid
  const columns = [
    // {
    //   field: "s_no",
    //   headerName: "S.NO",
    //   width: 90,
    //   sortable: false,
    //   renderCell: (params) => (
    //     <div className="font-semibold">
    //       {params.api.getRowIndex(params.id) + 1 + page * rowsPerPage}
    //     </div>
    //   ),
    // },
    // This is the old, incorrect code
    {
      field: "s_no",
      headerName: "S.NO",
      width: 90,
      sortable: false,
      renderCell: (params) => {
        // Get all sorted and filtered row IDs from the grid's API
        const sortedIds = params.api.getSortedRowIds();
        // Find the index of the current row's ID
        const index = sortedIds.indexOf(params.id);
        return (
          <div className="font-semibold">
            {/* Display the index + 1 as the serial number */}
            {index + 1}
          </div>
        );
      },
    },
    {
      field: "name",
      headerName: "NAME",
      flex: 1,
      minWidth: 250,
      renderCell: (params) => (
        <div className="font-[600] text-gray-800 dark:text-gray-200">
          {params.value}
        </div>
      ),
    },
    {
      field: "mainImg",
      headerName: "IMAGE",
      width: 120,
      sortable: false,
      renderCell: (params) =>
        params.value ? (
          <Image
            src={params.value}
            // alt={params.row.name || "Department Image"}
            width={50}
            height={50}
            className="object-cover rounded-lg shadow-md"
          />
        ) : (
          <div className="w-[50px] h-[50px] bg-gray-200 flex items-center justify-center rounded-lg">
            <span>🖼️</span>
          </div>
        ),
    },
    {
      field: "createdAt",
      headerName: "CREATED AT",
      width: 180,
      renderCell: (params) => {
        const dateValue = params.value;
        const date = new Date(dateValue);

        // 1. Check if the value exists and is a valid date
        if (dateValue && !isNaN(date)) {
          // 2. If valid, format it
          return date.toLocaleDateString();
        }

        // 3. Otherwise, return a clean fallback
        return "-";
      },
    },
    {
      field: "actions",
      headerName: "ACTIONS",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <Tooltip title="Edit Department" placement="top">
            <Link href={getEditLink(params.id)}>
              <Button className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-blue-50 hover:!bg-blue-100 !text-blue-600">
                <MdOutlineEdit size={18} />
              </Button>
            </Link>
          </Tooltip>
          <Tooltip title="Delete Department" placement="top">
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

  return (
    <div className="w-full mt-6 pl-10 px-4 md:px-8">
      <div className="bg-white dark:from-themeDark dark:to-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">All Departments</h2>
              <p className="text-blue-100 text-sm">
                Manage and organize all department information efficiently
              </p>
            </div>
            <Link href={getAddLink()}>
              <Button className="!bg-yellow-400 hover:!bg-yellow-500 !text-gray-900 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md">
                <IoMdAdd size={20} className="mr-2" /> Add Department
              </Button>
            </Link>
          </div>
        </div>

        {/* <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex-1 max-w-md">
            <SearchBox
              placeholder="🔍 Search departments by name..."
              onSearch={handleSearch}
            />
          </div>
        </div> */}

        <div style={{ width: "100%", minHeight: 400 }}>
          <DataGrid
            rows={filteredDepartmentData}
            columns={columns}
            getRowId={(row) => row._id}
            loading={loading}
            page={page}
            onPageChange={(newPage) => setPage(newPage)}
            pageSize={rowsPerPage}
            onPageSizeChange={(newPageSize) => setRowsPerPage(newPageSize)}
            rowsPerPageOptions={[10, 25, 50, 100]}
            pagination
            autoHeight
            sx={{
              border: "none",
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

export default DepartmentDataList;
