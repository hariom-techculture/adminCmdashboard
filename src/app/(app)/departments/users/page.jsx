// // "use client";
// // import React, { useState, useEffect } from "react";
// // import Table from "@mui/material/Table";
// // import TableBody from "@mui/material/TableBody";
// // import TableCell from "@mui/material/TableCell";
// // import TableContainer from "@mui/material/TableContainer";
// // import TableHead from "@mui/material/TableHead";
// // import TablePagination from "@mui/material/TablePagination";
// // import TableRow from "@mui/material/TableRow";
// // import {
// //   Button,
// //   FormControl,
// //   InputLabel,
// //   MenuItem,
// //   Select,
// // } from "@mui/material";
// // import { MdOutlineEdit } from "react-icons/md";
// // import { FaRegEye } from "react-icons/fa";
// // import { MdOutlineDeleteOutline } from "react-icons/md";
// // import Tooltip from "@mui/material/Tooltip";
// // import SearchBox from "@/Components/SearchBox";
// // import { PiExportBold } from "react-icons/pi";
// // import { IoMdAdd } from "react-icons/io";
// // import { LiaFilterSolid } from "react-icons/lia";
// // import Checkbox from "@mui/material/Checkbox";
// // import Link from "next/link";
// // import toast from "react-hot-toast";

// // const label = { inputProps: { "aria-label": "Checkbox demo" } };

// // const columns = [
// //   { id: "name", label: "NAME", minWidth: 150 },
// //   { id: "username", label: "USERNAME", minWidth: 150 },
// //   { id: "email", label: "EMAIL", minWidth: 200 },
// //   {
// //     id: "departmentType",
// //     label: "DEPARTMENT TYPE",
// //     minWidth: 130,
// //   },
// //   {
// //     id: "department",
// //     label: "DEPARTMENT",
// //     minWidth: 200,
// //   },
// //   { id: "active", label: "STATUS", minWidth: 100 },
// //   {
// //     id: "createdAt",
// //     label: "CREATED AT",
// //     minWidth: 120,
// //   },
// //   {
// //     id: "ACTIONS",
// //     label: "ACTIONS",
// //     minWidth: 100,
// //   },
// // ];

// // const UserDataList = () => {
// //   const [page, setPage] = useState(0);
// //   const [rowsPerPage, setRowsPerPage] = useState(10);
// //   const [userData, setUserData] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [departmentTypeFilter, setDepartmentTypeFilter] = useState("");

// //   useEffect(() => {
// //     fetchUsers();
// //   }, []);

// //   const fetchUsers = async () => {
// //     try {
// //       setLoading(true);
// //       const response = await fetch(
// //         `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`
// //       );
// //       const result = await response.json();

// //       if (result.success) {
// //         setUserData(result.users);
// //       } else {
// //         toast.error(result.message || "Failed to fetch users");
// //         console.error("Failed to fetch users:", result.message);
// //       }
// //     } catch (error) {
// //       toast.error("Error fetching users");
// //       console.error("Error fetching users:", error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleChangePage = (event, newPage) => {
// //     setPage(newPage);
// //   };

// //   const handleChangeRowsPerPage = (event) => {
// //     setRowsPerPage(+event.target.value);
// //     setPage(0);
// //   };

// //   const handleSearch = (query) => {
// //     setSearchQuery(query);
// //   };

// //   const handleDepartmentTypeFilterChange = (event) => {
// //     setDepartmentTypeFilter(event.target.value);
// //   };

// //   const handleDelete = async (id) => {
// //     if (window.confirm("Are you sure you want to delete this user?")) {
// //       try {
// //         const response = await fetch(
// //           `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}`,
// //           {
// //             method: "DELETE",
// //           }
// //         );

// //         const result = await response.json();

// //         if (result.success) {
// //           setUserData(userData.filter((item) => item._id !== id));
// //           toast.success("User deleted successfully");
// //         } else {
// //           toast.error(`Failed to delete: ${result.message}`);
// //         }
// //       } catch (error) {
// //         toast.error("An error occurred while deleting");
// //         console.error("Error deleting user:", error);
// //       }
// //     }
// //   };

// //   const getDepartmentTypeLabel = (type) => {
// //     switch (type) {
// //       case "Govt":
// //         return "Government Department";
// //       case "Aided":
// //         return "Aided Department";
// //       case "Public":
// //         return "Public Undertaking";
// //       default:
// //         return type;
// //     }
// //   };

// //   const filteredUserData = userData.filter((user) => {
// //     const matchesSearch =
// //       user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //       (user.email &&
// //         user.email.toLowerCase().includes(searchQuery.toLowerCase()));

// //     const matchesDepartmentType =
// //       departmentTypeFilter === "" ||
// //       user.departmentType === departmentTypeFilter;

// //     return matchesSearch && matchesDepartmentType;
// //   });

// //   return (
// //     <div className="card w-full py-1 pl-3 pb-5 dark:bg-themeDark dark:border-[rgba(255,255,255,0.1)] mt-4">
// //       <div className="p-5 flex items-center justify-between">
// //         <h2 className="text-[20px] font-bold">User Management</h2>
// //         <div className="ml-auto flex items-center gap-3">
// //           {/* <Button className="gap-2 btn-border !capitalize">
// //                         <PiExportBold size={20} /> Export
// //                     </Button> */}
// //           <Link href="/departments/users/add">
// //             <Button className="gap-2 btn-dark !capitalize">
// //               <IoMdAdd size={20} /> Add User
// //             </Button>
// //           </Link>
// //         </div>
// //       </div>

// //       <div className="flex items-center justify-between w-full px-5 mb-4">
// //         <div className="flex items-center gap-4 w-full">
// //           <SearchBox
// //             placeholder="Search users..."
// //             width={"400px"}
// //             onSearch={handleSearch}
// //           />
// //           <FormControl sx={{ minWidth: 180 }}>
// //             <InputLabel id="department-type-filter-label">
// //               Department Type
// //             </InputLabel>
// //             <Select
// //               labelId="department-type-filter-label"
// //               id="department-type-filter"
// //               value={departmentTypeFilter}
// //               label="Department Type"
// //               onChange={handleDepartmentTypeFilterChange}
// //             >
// //               <MenuItem value="">All Types</MenuItem>
// //               <MenuItem value="Govt">Government Department</MenuItem>
// //               <MenuItem value="Aided">Aided Department</MenuItem>
// //               <MenuItem value="Public">Public Undertaking</MenuItem>
// //             </Select>
// //           </FormControl>
// //         </div>
// //         <Button className="gap-2 btn-border !capitalize">
// //           <LiaFilterSolid size={20} /> Filters
// //         </Button>
// //       </div>

// //       {loading ? (
// //         <div className="p-5 text-center">Loading...</div>
// //       ) : (
// //         <>
// //           <TableContainer sx={{ maxHeight: 450 }}>
// //             <Table stickyHeader aria-label="sticky table">
// //               <TableHead>
// //                 <TableRow>
// //                   <TableCell>
// //                     <Checkbox {...label} size="small" />
// //                   </TableCell>
// //                   {columns.map((column) => (
// //                     <TableCell
// //                       key={column.id}
// //                       align={column.align}
// //                       style={{ minWidth: column.minWidth }}
// //                     >
// //                       {column.label}
// //                     </TableCell>
// //                   ))}
// //                 </TableRow>
// //               </TableHead>
// //               <TableBody>
// //                 {filteredUserData
// //                   .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
// //                   .map((user) => {
// //                     return (
// //                       <TableRow
// //                         hover
// //                         role="checkbox"
// //                         tabIndex={-1}
// //                         key={user._id}
// //                       >
// //                         <TableCell>
// //                           <Checkbox {...label} size="small" />
// //                         </TableCell>
// //                         <TableCell>
// //                           <div className="flex-col">
// //                             <h3 className="font-[600]">{user.name}</h3>
// //                           </div>
// //                         </TableCell>

// //                         <TableCell>{user.username}</TableCell>

// //                         <TableCell>{user.email || "-"}</TableCell>

// //                         <TableCell>
// //                           <div className="flex items-center gap-1">
// //                             <span
// //                               className={`flex items-center justify-center w-[10px] h-[10px] rounded-full
// //                               ${
// //                                 user.departmentType === "Govt"
// //                                   ? "bg-[#4ad47a]"
// //                                   : user.departmentType === "Aided"
// //                                   ? "bg-[#c9b23d]"
// //                                   : "bg-[#6366f1]"
// //                               }`}
// //                             ></span>
// //                             <span>
// //                               {getDepartmentTypeLabel(user.departmentType)}
// //                             </span>
// //                           </div>
// //                         </TableCell>

// //                         <TableCell>
// //                           {user.department?.name || "Loading..."}
// //                         </TableCell>

// //                         <TableCell>
// //                           <span
// //                             className={`px-2 py-1 rounded text-sm font-medium ${
// //                               user.active
// //                                 ? "bg-green-100 text-green-800"
// //                                 : "bg-red-100 text-red-800"
// //                             }`}
// //                           >
// //                             {user.active ? "Active" : "Inactive"}
// //                           </span>
// //                         </TableCell>

// //                         <TableCell>
// //                           {new Date(user.createdAt).toLocaleDateString()}
// //                         </TableCell>

// //                         <TableCell>
// //                           <div className="flex items-center gap-1 actions w-[150px]">
// //                             <Tooltip title="Edit" placement="top">
// //                               <Link
// //                                 href={`/departments/users/edit/${user._id}`}
// //                               >
// //                                 <Button className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100">
// //                                   <MdOutlineEdit
// //                                     size={22}
// //                                     className="text-themeDark dark:!text-gray-100"
// //                                   />
// //                                 </Button>
// //                               </Link>
// //                             </Tooltip>

// //                             <Tooltip title="View" placement="top">
// //                               <Link
// //                                 href={`/departments/users/view/${user._id}`}
// //                               >
// //                                 <Button className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100">
// //                                   <FaRegEye
// //                                     size={22}
// //                                     className="text-themeDark dark:!text-gray-100"
// //                                   />
// //                                 </Button>
// //                               </Link>
// //                             </Tooltip>

// //                             <Tooltip title="Delete" placement="top">
// //                               <Button
// //                                 className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100"
// //                                 onClick={() => handleDelete(user._id)}
// //                               >
// //                                 <MdOutlineDeleteOutline
// //                                   size={22}
// //                                   className="text-themeDark dark:!text-gray-100"
// //                                 />
// //                               </Button>
// //                             </Tooltip>
// //                           </div>
// //                         </TableCell>
// //                       </TableRow>
// //                     );
// //                   })}
// //               </TableBody>
// //             </Table>
// //           </TableContainer>
// //           <TablePagination
// //             rowsPerPageOptions={[10, 25, 100]}
// //             component="div"
// //             count={filteredUserData.length}
// //             rowsPerPage={rowsPerPage}
// //             page={page}
// //             onPageChange={handleChangePage}
// //             onRowsPerPageChange={handleChangeRowsPerPage}
// //           />
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default UserDataList;

// "use client";
// import React, { useState, useEffect } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import {
//   Button,
//   FormControl,
//   InputLabel,
//   MenuItem,
//   Select,
//   Avatar,
//   Chip,
//   IconButton,
//   Menu,
//   MenuList,
//   ListItemIcon,
//   ListItemText,
//   MenuItem as MuiMenuItem,
//   CircularProgress,
// } from "@mui/material";
// import {
//   MdOutlineEdit,
//   MdOutlineDeleteOutline,
//   MdMoreVert,
// } from "react-icons/md";
// import { FaRegEye, FaUsers } from "react-icons/fa";
// import { HiOutlineOfficeBuilding } from "react-icons/hi";
// import { IoMdAdd } from "react-icons/io";
// import { LiaFilterSolid } from "react-icons/lia";
// import { BiSearch } from "react-icons/bi";
// import {
//   RiGovernmentLine,
//   RiBuilding2Line,
//   RiBuildingLine,
// } from "react-icons/ri";
// import Checkbox from "@mui/material/Checkbox";
// import Link from "next/link";
// import toast from "react-hot-toast";

// const UserDataList = () => {
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [userData, setUserData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [departmentTypeFilter, setDepartmentTypeFilter] = useState("");
//   const [selectedUsers, setSelectedUsers] = useState([]);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [selectedUserId, setSelectedUserId] = useState(null);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`
//       );
//       const result = await response.json();

//       if (result.success) {
//         setUserData(result.users);
//       } else {
//         toast.error(result.message || "Failed to fetch users");
//         console.error("Failed to fetch users:", result.message);
//       }
//     } catch (error) {
//       toast.error("Error fetching users");
//       console.error("Error fetching users:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(+event.target.value);
//     setPage(0);
//   };

//   const handleSearch = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this user?")) {
//       try {
//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}`,
//           {
//             method: "DELETE",
//           }
//         );

//         const result = await response.json();

//         if (result.success) {
//           setUserData(userData.filter((item) => item._id !== id));
//           toast.success("User deleted successfully");
//         } else {
//           toast.error(`Failed to delete: ${result.message}`);
//         }
//       } catch (error) {
//         toast.error("An error occurred while deleting");
//         console.error("Error deleting user:", error);
//       }
//     }
//     setAnchorEl(null);
//   };

//   const handleMenuClick = (event, userId) => {
//     setAnchorEl(event.currentTarget);
//     setSelectedUserId(userId);
//   };

//   const handleMenuClose = () => {
//     setAnchorEl(null);
//     setSelectedUserId(null);
//   };

//   const handleSelectUser = (userId) => {
//     setSelectedUsers((prev) =>
//       prev.includes(userId)
//         ? prev.filter((id) => id !== userId)
//         : [...prev, userId]
//     );
//   };

//   const handleSelectAll = (checked) => {
//     if (checked) {
//       setSelectedUsers(filteredUserData.map((user) => user._id));
//     } else {
//       setSelectedUsers([]);
//     }
//   };

//   const getDepartmentTypeInfo = (type) => {
//     switch (type) {
//       case "Govt":
//         return {
//           label: "Government",
//           color: "#10B981",
//           bgColor: "#ECFDF5",
//           icon: <RiGovernmentLine size={14} />,
//         };
//       case "Aided":
//         return {
//           label: "Aided",
//           color: "#F59E0B",
//           bgColor: "#FFFBEB",
//           icon: <RiBuilding2Line size={14} />,
//         };
//       case "Public":
//         return {
//           label: "Public",
//           color: "#6366F1",
//           bgColor: "#EEF2FF",
//           icon: <RiBuildingLine size={14} />,
//         };
//       default:
//         return {
//           label: type,
//           color: "#6B7280",
//           bgColor: "#F9FAFB",
//           icon: <HiOutlineOfficeBuilding size={14} />,
//         };
//     }
//   };

//   const getInitials = (name) => {
//     return name
//       .split(" ")
//       .map((word) => word[0])
//       .join("")
//       .toUpperCase()
//       .slice(0, 2);
//   };

//   const filteredUserData = userData.filter((user) => {
//     const matchesSearch =
//       user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       (user.email &&
//         user.email.toLowerCase().includes(searchQuery.toLowerCase()));

//     const matchesDepartmentType =
//       departmentTypeFilter === "" ||
//       user.departmentType === departmentTypeFilter;

//     return matchesSearch && matchesDepartmentType;
//   });

//   const departmentStats = {
//     total: userData.length,
//     govt: userData.filter((u) => u.departmentType === "Govt").length,
//     aided: userData.filter((u) => u.departmentType === "Aided").length,
//     public: userData.filter((u) => u.departmentType === "Public").length,
//     active: userData.filter((u) => u.active).length,
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
//         <div className="text-center">
//           <CircularProgress size={40} className="mb-4" />
//           <p className="text-gray-600 font-medium">Loading users...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 pl-10">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 mb-8 text-white">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
//                 <FaUsers size={32} />
//               </div>
//               <div>
//                 <h1 className="text-3xl font-bold mb-2">User Management</h1>
//                 <p className="text-blue-100">
//                   Manage and organize all user information efficiently
//                 </p>
//               </div>
//             </div>
//             <Link href="/departments/users/add">
//               <Button
//                 startIcon={<IoMdAdd size={20} />}
//                 sx={{
//                   backgroundColor: "#facc15", // Tailwind's yellow-400
//                   color: "black",
//                   fontWeight: "600",
//                   px: 3,
//                   py: 1.5,
//                   borderRadius: "12px",
//                   boxShadow: 3,
//                   "&:hover": {
//                     backgroundColor: "#f59e0b", // Tailwind's yellow-500
//                     boxShadow: 6,
//                   },
//                 }}
//               >
//                 ADD USER
//               </Button>
//             </Link>
//           </div>

//           {/* Stats Cards */}
//           <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
//             <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
//               <div className="text-2xl font-bold text-green-300">
//                 {departmentStats.total}
//               </div>
//               <div className="text-blue-100 text-sm">Total Users</div>
//             </div>
//             {/* <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
//               <div className="text-2xl font-bold text-green-300">
//                 {departmentStats.govt}
//               </div>
//               <div className="text-blue-100 text-sm">Government</div>
//             </div> */}
//             {/* <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
//               <div className="text-2xl font-bold text-yellow-300">
//                 {departmentStats.aided}
//               </div>
//               <div className="text-blue-100 text-sm">Aided</div>
//             </div> */}
//             {/* <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
//               <div className="text-2xl font-bold text-purple-300">
//                 {departmentStats.public}
//               </div>
//               <div className="text-blue-100 text-sm">Public</div>
//             </div> */}
//             {/* <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
//               <div className="text-2xl font-bold text-green-300">
//                 {departmentStats.active}
//               </div>
//               <div className="text-blue-100 text-sm">Active</div>
//             </div> */}
//           </div>
//         </div>

//         {/* Filters and Search */}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-6 overflow-hidden">
//           <div className="p-6 border-b border-gray-100">
//             <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
//               <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl w-full">
//                 {/* Search Box */}
//                 <div className="relative flex-1">
//                   <BiSearch
//                     className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
//                     size={20}
//                   />
//                   <input
//                     type="text"
//                     placeholder="Search users..."
//                     value={searchQuery}
//                     onChange={handleSearch}
//                     className="w-full h-12 pl-12 pr-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:bg-white bg-gray-50 outline-none transition-all duration-300"
//                   />
//                 </div>

//                 {/* Department Filter */}
//                 {/* <div className="flex-1">
//                   <FormControl
//                     fullWidth
//                     sx={{
//                       height: "100%",
//                       "& .MuiInputBase-root": {
//                         height: "58px",
//                         borderRadius: "12px",
//                       },
//                     }}
//                   >
//                     <InputLabel className="text-gray-600">
//                       Department Type
//                     </InputLabel>
//                     <Select
//                       value={departmentTypeFilter}
//                       label="Department Type"
//                       onChange={handleDepartmentTypeFilterChange}
//                       className="rounded-xl"
//                     >
//                       <MenuItem value="">All Types</MenuItem>
//                       <MenuItem value="Govt">Government</MenuItem>
//                       <MenuItem value="Aided">Aided</MenuItem>
//                       <MenuItem value="Public">Public</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </div> */}
//               </div>

//               <div className="flex items-center gap-3">
//                 <span className="text-gray-600 font-medium">
//                   Total:{" "}
//                   <span className="text-blue-600 font-bold">
//                     {filteredUserData.length}
//                   </span>
//                 </span>
//                 {/* <Button
//                   variant="outlined"
//                   startIcon={<LiaFilterSolid />}
//                   className="border-gray-300 text-gray-700 hover:bg-gray-50 rounded-xl"
//                 >
//                   FILTERS
//                 </Button> */}
//               </div>
//             </div>
//           </div>

//           {/* Table */}
//           <div className="overflow-hidden">
//             <TableContainer sx={{ maxHeight: 600 }}>
//               <Table stickyHeader>
//                 <TableHead>
//                   <TableRow>
//                     {/* <TableCell padding="checkbox" className="bg-gray-50">
//                       <Checkbox
//                         indeterminate={
//                           selectedUsers.length > 0 &&
//                           selectedUsers.length < filteredUserData.length
//                         }
//                         checked={
//                           filteredUserData.length > 0 &&
//                           selectedUsers.length === filteredUserData.length
//                         }
//                         onChange={(e) => handleSelectAll(e.target.checked)}
//                       />
//                     </TableCell> */}
//                     <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       👤 User
//                     </TableCell>
//                     <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       Email
//                     </TableCell>
//                     {/* <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       Department Type
//                     </TableCell> */}
//                     <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       Department
//                     </TableCell>
//                     <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       Status
//                     </TableCell>
//                     <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       Created At
//                     </TableCell>
//                     <TableCell className="bg-gray-50  text-gray-700 text-sm">
//                       ⚡ Actions
//                     </TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {filteredUserData
//                     .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                     .map((user) => {
//                       const deptInfo = getDepartmentTypeInfo(
//                         user.departmentType
//                       );
//                       const isSelected = selectedUsers.includes(user._id);

//                       return (
//                         <TableRow
//                           hover
//                           key={user._id}
//                           selected={isSelected}
//                           className="hover:bg-blue-50/50 transition-colors duration-200"
//                         >
//                           {/* <TableCell padding="checkbox">
//                             <Checkbox
//                               checked={isSelected}
//                               onChange={() => handleSelectUser(user._id)}
//                             />
//                           </TableCell> */}

//                           <TableCell>
//                             <div className="flex items-center gap-3">
//                               <Avatar
//                                 sx={{
//                                   width: 40,
//                                   height: 40,
//                                   bgcolor:
//                                     user.userType === "Admin"
//                                       ? "#EF4444" // Red for admin
//                                       : "#3B82F6", // Blue for user
//                                   fontSize: "14px",
//                                   fontWeight: "bold",
//                                 }}
//                               >
//                                 {/* {getInitials(user.name)} */}
//                                 {user.userType === "Admin" ? "A" : "U"}
//                               </Avatar>
//                               <div>
//                                 <div className="font-semibold text-gray-800">
//                                   {user.name}
//                                 </div>
//                                 <div className="text-sm text-gray-500">
//                                   @{user.username}
//                                 </div>
//                               </div>
//                             </div>
//                           </TableCell>

//                           <TableCell>
//                             <div className="text-gray-700">
//                               {user.email || "-"}
//                             </div>
//                           </TableCell>

//                           {/* <TableCell>
//                             <Chip
//                               icon={deptInfo.icon}
//                               label={deptInfo.label}
//                               sx={{
//                                 backgroundColor: deptInfo.bgColor,
//                                 color: deptInfo.color,
//                                 fontWeight: 600,
//                                 border: `1px solid ${deptInfo.color}20`,
//                               }}
//                               size="small"
//                             />
//                           </TableCell> */}

//                           <TableCell>
//                             <div className="font-medium text-gray-700">
//                               {user.department?.name || "Loading..."}
//                             </div>
//                           </TableCell>

//                           <TableCell>
//                             <Chip
//                               label={user.active ? "Active" : "Inactive"}
//                               color={user.active ? "success" : "error"}
//                               variant="filled"
//                               size="small"
//                               sx={{ fontWeight: 600 }}
//                             />
//                           </TableCell>

//                           <TableCell>
//                             <div className="text-gray-600">
//                               {new Date(user.createdAt).toLocaleDateString(
//                                 "en-US",
//                                 {
//                                   month: "short",
//                                   day: "numeric",
//                                   year: "numeric",
//                                 }
//                               )}
//                             </div>
//                           </TableCell>

//                           <TableCell>
//                             <div className="flex items-center gap-1">
//                               <Link
//                                 href={`/departments/users/edit/${user._id}`}
//                               >
//                                 <IconButton
//                                   size="small"
//                                   className="text-blue-600 hover:bg-blue-50 transition-all duration-200"
//                                   title="Edit"
//                                 >
//                                   <MdOutlineEdit size={18} />
//                                 </IconButton>
//                               </Link>

//                               <Link
//                                 href={`/departments/users/view/${user._id}`}
//                               >
//                                 {/* <IconButton
//                                   size="small"
//                                   className="text-green-600 hover:bg-green-50 transition-all duration-200"
//                                   title="View"
//                                 >
//                                   <FaRegEye size={16} />
//                                 </IconButton> */}
//                               </Link>

//                               {/* <IconButton
//                                 size="small"
//                                 onClick={(e) => handleMenuClick(e, user._id)}
//                                 className="text-gray-600 hover:bg-gray-50 transition-all duration-200"
//                               >
//                                 <MdMoreVert size={18} />
//                               </IconButton> */}
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       );
//                     })}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* Pagination */}
//             <div className="border-t border-gray-100 bg-gray-50/50">
//               <TablePagination
//                 rowsPerPageOptions={[10, 25, 50, 100]}
//                 component="div"
//                 count={filteredUserData.length}
//                 rowsPerPage={rowsPerPage}
//                 page={page}
//                 onPageChange={handleChangePage}
//                 onRowsPerPageChange={handleChangeRowsPerPage}
//                 className="text-gray-600"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Action Menu */}
//         <Menu
//           anchorEl={anchorEl}
//           open={Boolean(anchorEl)}
//           onClose={handleMenuClose}
//           transformOrigin={{ horizontal: "right", vertical: "top" }}
//           anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
//           PaperProps={{
//             sx: {
//               borderRadius: "12px",
//               boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
//               border: "1px solid rgba(0,0,0,0.05)",
//             },
//           }}
//         >
//           <MenuList dense>
//             <MuiMenuItem
//               onClick={() => handleDelete(selectedUserId)}
//               className="text-red-600"
//             >
//               <ListItemIcon>
//                 <MdOutlineDeleteOutline size={18} className="text-red-600" />
//               </ListItemIcon>
//               <ListItemText>Delete User</ListItemText>
//             </MuiMenuItem>
//           </MenuList>
//         </Menu>
//       </div>
//     </div>
//   );
// };

// export default UserDataList;

"use client";
import React, { useState, useEffect } from "react";
import {
  Button,
  Avatar,
  Chip,
  IconButton,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { MdOutlineEdit, MdOutlineDeleteOutline } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import { BiSearch } from "react-icons/bi";
import Link from "next/link";
import toast from "react-hot-toast";

const UserDataList = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`
      );
      const result = await response.json();

      if (result.success) {
        setUserData(result.users);
      } else {
        toast.error(result.message || "Failed to fetch users");
      }
    } catch (error) {
      toast.error("Error fetching users");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${id}`,
          {
            method: "DELETE",
          }
        );
        const result = await response.json();
        if (result.success) {
          setUserData(userData.filter((item) => item._id !== id));
          toast.success("User deleted successfully");
        } else {
          toast.error(`Failed to delete: ${result.message}`);
        }
      } catch (error) {
        toast.error("An error occurred while deleting");
      }
    }
  };

  const filteredUserData = userData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (user.email &&
        user.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const departmentStats = {
    total: userData.length,
    active: userData.filter((u) => u.active).length,
  };

  // Define columns for MUI X DataGrid
  const columns = [
    {
      field: "name",
      headerName: "👤 User",
      flex: 1,
      minWidth: 250,
      renderCell: (params) => (
        <div className="flex items-center gap-3">
          <Avatar
            sx={{
              width: 40,
              height: 40,
              bgcolor: params.row.userType === "Admin" ? "#EF4444" : "#3B82F6",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            {params.row.userType === "Admin" ? "A" : "U"}
          </Avatar>
          <div>
            <div className="font-semibold text-gray-800">{params.row.name}</div>
            {/* <div className="text-sm text-gray-500">@{params.row.username}</div> */}
          </div>
        </div>
      ),
    },
    { field: "email", headerName: "Email", flex: 1, minWidth: 250 },
    // This is the new, correct code
    {
      field: "department",
      headerName: "Department",
      flex: 1,
      minWidth: 200,
      // Use renderCell for safe access and display
      renderCell: (params) => {
        // Safely access the nested name property from the row's department object
        const departmentName = params.row.department?.name || "N/A";
        return departmentName;
      },
    },
    {
      field: "active",
      headerName: "Status",
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value ? "Active" : "Inactive"}
          color={params.value ? "success" : "error"}
          variant="filled"
          size="small"
          sx={{ fontWeight: 600 }}
        />
      ),
    },
    {
      field: "createdAt",
      headerName: "Created At",
      width: 150,
      renderCell: (params) =>
        new Date(params.value).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
    },
    {
      field: "actions",
      headerName: "⚡ Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <div className="flex items-center gap-1">
          <Tooltip title="Edit User">
            <Link href={`/departments/users/edit/${params.id}`}>
              <IconButton
                size="small"
                className="text-blue-600 hover:bg-blue-50"
              >
                <MdOutlineEdit size={18} />
              </IconButton>
            </Link>
          </Tooltip>
          <Tooltip title="Delete User">
            <IconButton
              size="small"
              className="text-red-600 hover:bg-red-50"
              onClick={() => handleDelete(params.id)}
            >
              <MdOutlineDeleteOutline size={18} />
            </IconButton>
          </Tooltip>
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <CircularProgress size={40} className="mb-4" />
          <p className="text-gray-600 font-medium">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 mb-8 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <FaUsers size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-1">User Management</h1>
                <p className="text-blue-100">
                  Manage and organize all user information efficiently
                </p>
              </div>
            </div>
            <Link href="/departments/users/add">
              <Button
                startIcon={<IoMdAdd size={20} />}
                sx={{
                  backgroundColor: "#facc15",
                  color: "black",
                  fontWeight: "600",
                  px: 3,
                  py: 1.5,
                  borderRadius: "12px",
                  boxShadow: 3,
                  "&:hover": { backgroundColor: "#f59e0b", boxShadow: 6 },
                }}
              >
                ADD USER
              </Button>
            </Link>
          </div>
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-green-300">
                {departmentStats.total}
              </div>
              <div className="text-blue-100 text-sm">Total Users</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-green-300">
                {departmentStats.active}
              </div>
              <div className="text-blue-100 text-sm">Active</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-green-300">
                {departmentStats.total - departmentStats.active}
              </div>
              <div className="text-blue-100 text-sm">In Active</div>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100">
          {/* Filters and Search */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <BiSearch
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search users by name, username, or email..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full h-12 pl-12 pr-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 bg-gray-50 outline-none transition-all"
                />
              </div>
              <span className="text-gray-600 font-medium">
                Total Found:{" "}
                <span className="text-blue-600 font-bold">
                  {filteredUserData.length}
                </span>
              </span>
            </div>
          </div>

          {/* DataGrid */}
          <div style={{ width: "100%", minHeight: 500 }}>
            <DataGrid
              rows={filteredUserData}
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
              disableSelectionOnClick
              // Add and update the following props for better styling
              rowHeight={80} // Increases the height of each data row
              headerHeight={64} // Sets the height for the header row
              sx={{
                border: "none", // Removes the default border
                // Style for the column headers
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "#f9fafb",
                  borderBottom: "1px solid #e5e7eb",
                  fontWeight: "bold",
                  fontSize: "0.875rem", // Slightly larger header font
                  color: "#374151", // Darker gray for header text
                },
                // General style for all data cells
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid #f3f4f6", // Lighter border between rows
                  display: "flex",
                  alignItems: "center", // Vertically centers content in all cells
                  padding: "0 16px", // Adds horizontal padding
                },
                // Removes the focus outline on cells for a cleaner look
                "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
                  outline: "none",
                },
                // Removes the bottom border on the last row
                "& .MuiDataGrid-virtualScroller .MuiDataGrid-row:last-of-type":
                  {
                    "& .MuiDataGrid-cell": {
                      borderBottom: "none",
                    },
                  },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDataList;
