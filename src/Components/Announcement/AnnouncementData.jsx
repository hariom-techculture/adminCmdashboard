// "use client";
// import React, { useState, useEffect } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TablePagination from "@mui/material/TablePagination";
// import TableRow from "@mui/material/TableRow";
// import { Button, Tabs, Tab } from "@mui/material";
// import { MdOutlineEdit, MdOutlineDeleteOutline } from "react-icons/md";
// import Tooltip from "@mui/material/Tooltip";
// import SearchBox from "@/Components/SearchBox";
// import { PiExportBold } from "react-icons/pi";
// import { IoMdAdd } from "react-icons/io";
// import { LiaFilterSolid } from "react-icons/lia";
// import Checkbox from "@mui/material/Checkbox";
// import Link from "next/link";
// import { useRouter, usePathname } from "next/navigation";
// import toast from "react-hot-toast";

// const label = { inputProps: { "aria-label": "Checkbox demo" } };

// const columns = [
//   { id: "title", label: "TITLE", minWidth: 200 },
//   { id: "description", label: "DESCRIPTION", minWidth: 250 },
//   { id: "createdAt", label: "CREATED AT", minWidth: 120 },
//   { id: "ACTIONS", label: "ACTIONS", minWidth: 100 },
// ];

// const AnnouncementData = () => {
//   const router = useRouter();
//   const pathname = usePathname();

//   const getAnnouncementTypeFromPath = (path) => {
//     if (path.includes("/announcement/cmAnnouncement")) return "cmAnnouncement";
//     if (path.includes("/announcement/pmAnnouncement")) return "pmAnnouncement";
//     if (path.includes("/announcement/schemeCentralGovt"))
//       return "schemeCentralGovt";
//     // if (path.includes("/announcement/innovativeProposal"))
//     //   return "innovativeProposal";
//     return "cmAnnouncement"; // default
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

//   useEffect(() => {
//     fetchAnnouncements();
//   }, [activeTab]);

//   const getApiEndpoint = (type) => {
//     const endpoints = {
//       cmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-announcements`,
//       pmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/pm-announcements`,
//       schemeCentralGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes`,
//       //   innovativeProposal: `${process.env.NEXT_PUBLIC_BASE_URL}/api/innovative-proposals`,
//     };
//     return endpoints[type] || endpoints["cmAnnouncement"];
//   };

//   // const fetchAnnouncements = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const response = await fetch(getApiEndpoint(activeTab));
//   //     const result = await response.json();

//   //     if (result.success) {
//   //       setAnnouncementData(result.announcements);
//   //     } else {
//   //       console.log("API Result:", result);

//   //       toast.error(`Failed to fetch announcements: ${result.message}`);
//   //     }
//   //   } catch (error) {
//   //     console.error("Error fetching announcements:", error);
//   //     toast.error("Error fetching announcements");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   const fetchAnnouncements = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(getApiEndpoint(activeTab));
//       const result = await response.json();

//       // If result is an array, assume success
//       if (Array.isArray(result)) {
//         setAnnouncementData(result);
//       } else if (result.success) {
//         setAnnouncementData(result.announcements || []);
//       } else {
//         toast.error(
//           `Failed to fetch announcements: ${result?.message || "Unknown error"}`
//         );
//       }
//     } catch (error) {
//       console.error("Error fetching announcements:", error);
//       toast.error("Error fetching announcements");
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

//   const handleSearch = (query) => {
//     setSearchQuery(query);
//   };

//   const handleTabChange = (event, newValue) => {
//     setActiveTab(newValue);
//     router.push(`/announcement/${newValue}`);
//     setPage(0);
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this announcement?")) {
//       try {
//         const loadingToast = toast.loading("Deleting announcement...");
//         const response = await fetch(`${getApiEndpoint(activeTab)}/${id}`, {
//           method: "DELETE",
//         });

//         const result = await response.json();

//         if (result.success) {
//           setAnnouncementData(
//             announcementData.filter((item) => item._id !== id)
//           );
//           toast.success("Announcement deleted successfully");
//         } else {
//           toast.error(`Failed to delete: ${result.message}`);
//         }
//       } catch (error) {
//         console.error("Error deleting announcement:", error);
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
//       //   case "innovativeProposal":
//       //     return "Innovative Proposals";
//       default:
//         return "Announcements";
//     }
//   };

//   const getAddLink = () => `/announcement/${activeTab}/add`;

//   const getEditLink = (id) => `/announcement/${activeTab}/edit/${id}`;

//   // const filteredAnnouncementData = announcementData.filter((item) =>
//   //   item.title.toLowerCase().includes(searchQuery.toLowerCase())
//   // );

//   const filteredAnnouncementData = announcementData.filter((item) => {
//     const query = searchQuery.toLowerCase();
//     return (
//       item.serialNo?.toLowerCase().includes(query) ||
//       item.announcementNo?.toLowerCase().includes(query) ||
//       item.details?.toLowerCase().includes(query) ||
//       item.district?.toLowerCase().includes(query) ||
//       item.department?.toLowerCase().includes(query) ||
//       item.status?.toLowerCase().includes(query) ||
//       (item.dateOfAnnouncement &&
//         new Date(item.dateOfAnnouncement)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(query)) ||
//       (item.dateOfCompletion &&
//         new Date(item.dateOfCompletion)
//           .toLocaleDateString()
//           .toLowerCase()
//           .includes(query)) ||
//       item.letterUpload?.toLowerCase().includes(query) ||
//       item.pictureUpload?.toLowerCase().includes(query) ||
//       item.lastLogin?.toLowerCase().includes(query)
//     );
//   });

//   // return (
//   //   <div className="card w-full py-1 pl-3 pb-5 dark:bg-themeDark dark:border-[rgba(255,255,255,0.1)] mt-4">
//   //     <div className="p-5 flex items-center justify-between">
//   //       <h2 className="text-[20px] font-bold">
//   //         {getAnnouncementTypeLabel(activeTab)}
//   //       </h2>
//   //       <div className="ml-auto flex items-center gap-3">
//   //         <Link href={getAddLink()}>
//   //           <Button className="gap-2 btn-dark !capitalize">
//   //             <IoMdAdd size={20} /> Add Announcement
//   //           </Button>
//   //         </Link>
//   //       </div>
//   //     </div>

//   //     <div className="px-5 mb-4">
//   //       <Tabs
//   //         value={activeTab}
//   //         onChange={handleTabChange}
//   //         aria-label="announcement type tabs"
//   //         variant="fullWidth"
//   //       >
//   //         <Tab label="CM Announcements" value="cmAnnouncement" />
//   //         <Tab label="PM Announcements" value="pmAnnouncement" />
//   //         <Tab label="Review Meetings" value="reviewMeeting" />
//   //         <Tab label="Innovative Proposals" value="innovativeProposal" />
//   //       </Tabs>
//   //     </div>

//   //     <div className="flex items-center justify-between w-full px-5 mb-4">
//   //       <SearchBox
//   //         placeholder="Search announcements..."
//   //         width={"500px"}
//   //         onSearch={handleSearch}
//   //       />
//   //       <Button className="gap-2 btn-border !capitalize">
//   //         <LiaFilterSolid size={20} /> Filters
//   //       </Button>
//   //     </div>

//   //     {loading ? (
//   //       <div className="p-5 text-center">Loading...</div>
//   //     ) : (
//   //       <>
//   //         <TableContainer sx={{ maxHeight: 450 }}>
//   //           <Table stickyHeader aria-label="sticky table">
//   //             <TableHead>
//   //               <TableRow>
//   //                 <TableCell>
//   //                   <Checkbox {...label} size="small" />
//   //                 </TableCell>
//   //                 {columns.map((column) => (
//   //                   <TableCell
//   //                     key={column.id}
//   //                     align={column.align}
//   //                     style={{ minWidth: column.minWidth }}
//   //                   >
//   //                     {column.label}
//   //                   </TableCell>
//   //                 ))}
//   //               </TableRow>
//   //             </TableHead>
//   //             <TableBody>
//   //               {filteredAnnouncementData.length === 0 ? (
//   //                 <TableRow>
//   //                   <TableCell colSpan={columns.length + 1} align="center">
//   //                     No announcements found
//   //                   </TableCell>
//   //                 </TableRow>
//   //               ) : (
//   //                 filteredAnnouncementData
//   //                   .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//   //                   .map((item) => (
//   //                     <TableRow hover tabIndex={-1} key={item._id}>
//   //                       <TableCell>
//   //                         <Checkbox {...label} size="small" />
//   //                       </TableCell>
//   //                       <TableCell>{item.serialNo}</TableCell>
//   //                       <TableCell>{item.description}</TableCell>
//   //                       <TableCell>
//   //                         {new Date(item.createdAt).toLocaleDateString()}
//   //                       </TableCell>
//   //                       <TableCell>
//   //                         <div className="flex items-center gap-1 actions">
//   //                           <Tooltip title="Edit" placement="top">
//   //                             <Link href={getEditLink(item._id)}>
//   //                               <Button className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100">
//   //                                 <MdOutlineEdit
//   //                                   size={22}
//   //                                   className="text-themeDark dark:!text-gray-100"
//   //                                 />
//   //                               </Button>
//   //                             </Link>
//   //                           </Tooltip>

//   //                           <Tooltip title="Delete" placement="top">
//   //                             <Button
//   //                               className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100"
//   //                               onClick={() => handleDelete(item._id)}
//   //                             >
//   //                               <MdOutlineDeleteOutline
//   //                                 size={22}
//   //                                 className="text-themeDark dark:!text-gray-100"
//   //                               />
//   //                             </Button>
//   //                           </Tooltip>
//   //                         </div>
//   //                       </TableCell>
//   //                     </TableRow>
//   //                   ))
//   //               )}
//   //             </TableBody>
//   //           </Table>
//   //         </TableContainer>
//   //         <TablePagination
//   //           rowsPerPageOptions={[10, 25, 100]}
//   //           component="div"
//   //           count={filteredAnnouncementData.length}
//   //           rowsPerPage={rowsPerPage}
//   //           page={page}
//   //           onPageChange={handleChangePage}
//   //           onRowsPerPageChange={handleChangeRowsPerPage}
//   //         />
//   //       </>
//   //     )}
//   //   </div>
//   // );

//   return (
//     <div className="card w-full py-1 pl-3 pb-5 dark:bg-themeDark dark:border-[rgba(255,255,255,0.1)] mt-4">
//       <div className="p-5 flex items-center justify-between">
//         <h2 className="text-[20px] font-bold">
//           {getAnnouncementTypeLabel(activeTab)}
//         </h2>
//         <div className="ml-auto flex items-center gap-3">
//           <Link href={getAddLink()}>
//             <Button className="gap-2 btn-dark !capitalize">
//               <IoMdAdd size={20} /> Add Announcement
//             </Button>
//           </Link>
//         </div>
//       </div>

//       <div className="px-5 mb-4">
//         <Tabs
//           value={activeTab}
//           onChange={handleTabChange}
//           aria-label="announcement type tabs"
//           variant="fullWidth"
//         >
//           <Tab label="CM Announcements" value="cmAnnouncement" />
//           <Tab label="PM Announcements" value="pmAnnouncement" />
//           <Tab label="central Govt Scheme" value="schemeCentralGovt" />
//           <Tab label="Innovative Proposals" value="innovativeProposal" />
//         </Tabs>
//       </div>

//       <div className="flex items-center justify-between w-full px-5 mb-4">
//         <SearchBox
//           placeholder="Search announcements..."
//           width={"500px"}
//           onSearch={handleSearch}
//         />
//         <Button className="gap-2 btn-border !capitalize">
//           <LiaFilterSolid size={20} /> Filters
//         </Button>
//       </div>

//       {loading ? (
//         <div className="p-5 text-center">Loading...</div>
//       ) : (
//         <>
//           <TableContainer sx={{ maxHeight: 450 }}>
//             <Table stickyHeader aria-label="sticky table">
//               <TableHead>
//                 <TableRow>
//                   <TableCell>
//                     <Checkbox {...label} size="small" />
//                   </TableCell>
//                   <TableCell>SERIAL NO</TableCell>
//                   <TableCell>ANNOUNCEMENT NO</TableCell>
//                   <TableCell>ANNOUNCEMENT DATE</TableCell>
//                   <TableCell>DISTRICT</TableCell>
//                   <TableCell>DEPARTMENT</TableCell>
//                   <TableCell>STATUS</TableCell>
//                   <TableCell>DATE OF COMPLETION</TableCell>
//                   <TableCell>ACTIONS</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {filteredAnnouncementData.length === 0 ? (
//                   <TableRow>
//                     <TableCell colSpan={9} align="center">
//                       No announcements found
//                     </TableCell>
//                   </TableRow>
//                 ) : (
//                   filteredAnnouncementData
//                     .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
//                     .map((item) => (
//                       <TableRow hover tabIndex={-1} key={item._id}>
//                         <TableCell>
//                           <Checkbox {...label} size="small" />
//                         </TableCell>
//                         <TableCell>{item.serialNo}</TableCell>
//                         <TableCell>{item.announcementNo}</TableCell>
//                         <TableCell>
//                           {new Date(
//                             item.dateOfAnnouncement
//                           ).toLocaleDateString()}
//                         </TableCell>
//                         <TableCell>{item.district}</TableCell>
//                         <TableCell>{item.department}</TableCell>
//                         <TableCell>{item.status}</TableCell>
//                         <TableCell>
//                           {new Date(item.dateOfCompletion).toLocaleDateString()}
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-1 actions">
//                             <Tooltip title="Edit" placement="top">
//                               <Link href={getEditLink(item._id)}>
//                                 <Button className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100">
//                                   <MdOutlineEdit
//                                     size={22}
//                                     className="text-themeDark dark:!text-gray-100"
//                                   />
//                                 </Button>
//                               </Link>
//                             </Tooltip>

//                             <Tooltip title="Delete" placement="top">
//                               <Button
//                                 className="!min-w-[32px] !w-[32px] !h-[32px] !text-themeDark dark:!text-gray-100"
//                                 onClick={() => handleDelete(item._id)}
//                               >
//                                 <MdOutlineDeleteOutline
//                                   size={22}
//                                   className="text-themeDark dark:!text-gray-100"
//                                 />
//                               </Button>
//                             </Tooltip>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     ))
//                 )}
//               </TableBody>
//             </Table>
//           </TableContainer>
//           <TablePagination
//             rowsPerPageOptions={[10, 25, 100]}
//             component="div"
//             count={filteredAnnouncementData.length}
//             rowsPerPage={rowsPerPage}
//             page={page}
//             onPageChange={handleChangePage}
//             onRowsPerPageChange={handleChangeRowsPerPage}
//           />
//         </>
//       )}
//     </div>
//   );
// };

// export default AnnouncementData;

// ====================================================================================

"use client";
import React, { useState } from "react";
import { useCallback } from "react";

import { useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { Button, Tabs, Tab, Chip } from "@mui/material";
import { MdOutlineEdit, MdOutlineDeleteOutline } from "react-icons/md";
import Tooltip from "@mui/material/Tooltip";
import SearchBox from "@/Components/SearchBox";
import { PiExportBold } from "react-icons/pi";
import { IoMdAdd } from "react-icons/io";
import { LiaFilterSolid } from "react-icons/lia";
import Checkbox from "@mui/material/Checkbox";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import toast from "react-hot-toast";
import InnovativeProposals from "./InnovativeProposals";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const columns = [
  { id: "title", label: "TITLE", minWidth: 200 },
  { id: "description", label: "DESCRIPTION", minWidth: 250 },
  { id: "createdAt", label: "CREATED AT", minWidth: 120 },
  { id: "ACTIONS", label: "ACTIONS", minWidth: 100 },
];

const AnnouncementData = () => {
  const router = useRouter();
  const pathname = usePathname();

  const getAnnouncementTypeFromPath = (path) => {
    if (path.includes("/announcement/cmAnnouncement")) return "cmAnnouncement";
    if (path.includes("/announcement/pmAnnouncement")) return "pmAnnouncement";
    if (path.includes("/announcement/schemeCentralGovt"))
      return "schemeCentralGovt";
    if (path.includes("/announcement/schemeStateGovt"))
      return "schemeStateGovt";
    if (path.includes("/announcement/innovativeProposals"))
      return "innovativeProposals";
    return "cmAnnouncement";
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

  const getApiEndpoint = (type) => {
    const endpoints = {
      cmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-announcements`,
      pmAnnouncement: `${process.env.NEXT_PUBLIC_BASE_URL}/api/pm-announcements`,
      schemeCentralGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes`,
      schemeStateGovt: `${process.env.NEXT_PUBLIC_BASE_URL}/api/state-govt-schemes`,
      innovativeProposals: `${process.env.NEXT_PUBLIC_BASE_URL}/api/innovative-proposals`,
    };
    return endpoints[type] || endpoints["cmAnnouncement"];
  };

  // const fetchAnnouncements = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await fetch(getApiEndpoint(activeTab));
  //     const result = await response.json();

  //     if (Array.isArray(result)) {
  //       setAnnouncementData(result);
  //     } else if (result.success) {
  //       setAnnouncementData(result.announcements || []);
  //     } else {
  //       toast.error(
  //         `Failed to fetch announcements: ${result?.message || "Unknown error"}`
  //       );
  //     }
  //   } catch (error) {
  //     console.error("Error fetching announcements:", error);
  //     toast.error("Error fetching announcements");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchAnnouncements = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(getApiEndpoint(activeTab));
      const result = await response.json();

      if (Array.isArray(result)) {
        setAnnouncementData(result);
      } else if (result.success) {
        setAnnouncementData(result.announcements || []);
      } else {
        toast.error(
          `Failed to fetch announcements: ${result?.message || "Unknown error"}`
        );
      }
    } catch (error) {
      console.error("Error fetching announcements:", error);
      toast.error("Error fetching announcements");
    } finally {
      setLoading(false);
    }
  }, [activeTab]); // ✅ dependency

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    router.push(`/announcement/${newValue}`);
    setPage(0);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      try {
        const loadingToast = toast.loading("Deleting announcement...");
        const response = await fetch(`${getApiEndpoint(activeTab)}/${id}`, {
          method: "DELETE",
        });

        const result = await response.json();

        if (result.success) {
          setAnnouncementData(
            announcementData.filter((item) => item._id !== id)
          );
          toast.success("Announcement deleted successfully");
        } else {
          toast.error(`Failed to delete: ${result.message}`);
        }
      } catch (error) {
        console.error("Error deleting announcement:", error);
        toast.error("An error occurred while deleting");
      } finally {
        toast.dismiss();
      }
    }
  };

  const getAnnouncementTypeLabel = (type) => {
    switch (type) {
      case "cmAnnouncement":
        return "CM Announcements";
      case "pmAnnouncement":
        return "PM Announcements";
      case "schemeCentralGovt":
        return "Central Govt Schemes";
      case "schemeStateGovt":
        return "State Govt Schemes";
      case "innovativeProposals":
        return "Innovative Proposals";
      default:
        return "Announcements";
    }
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

  const filteredAnnouncementData = announcementData.filter((item) => {
    const query = searchQuery.toLowerCase();
    return (
      item.serialNo?.toLowerCase().includes(query) ||
      item.announcementNo?.toLowerCase().includes(query) ||
      item.details?.toLowerCase().includes(query) ||
      item.district?.toLowerCase().includes(query) ||
      item.department?.toLowerCase().includes(query) ||
      item.status?.toLowerCase().includes(query) ||
      (item.dateOfAnnouncement &&
        new Date(item.dateOfAnnouncement)
          .toLocaleDateString()
          .toLowerCase()
          .includes(query)) ||
      (item.dateOfCompletion &&
        new Date(item.dateOfCompletion)
          .toLocaleDateString()
          .toLowerCase()
          .includes(query))
    );
  });

  return (
    <div className="w-full mt-6">
      {/* Enhanced Header Card */}
      <div className="bg-gradient-to-r from-white to-gray-50 dark:from-themeDark dark:to-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-1">
                {getAnnouncementTypeLabel(activeTab)}
              </h2>
              <p className="text-blue-100 text-sm">
                Manage and track all announcements efficiently
              </p>
            </div>
            <div className="flex items-center gap-3">
              {/* <Button
                className="!bg-white !text-blue-600 hover:!bg-blue-50 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md hover:!shadow-lg !transition-all !duration-300"
                startIcon={<PiExportBold size={18} />}
              >
                Export
              </Button> */}
              <Link href={getAddLink()}>
                <Button className="!bg-yellow-400 hover:!bg-yellow-500 !text-gray-900 !font-semibold !px-6 !py-2 !rounded-lg !shadow-md hover:!shadow-lg !transition-all !duration-300">
                  <IoMdAdd size={20} className="mr-2" /> Add Announcement
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Enhanced Tabs Section */}
        <div className="bg-white dark:bg-gray-800 px-6 pt-4 border-b border-gray-100 dark:border-gray-700">
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="announcement type tabs"
            variant="fullWidth"
            sx={{
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 600,
                fontSize: "14px",
                padding: "12px 24px",
                borderRadius: "8px 8px 0 0",
                margin: "0 4px",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor: "rgba(59, 130, 246, 0.1)",
                  color: "#3b82f6",
                },
              },
              "& .Mui-selected": {
                backgroundColor: "rgba(59, 130, 246, 0.1)",
                color: "#3b82f6 !important",
              },
              "& .MuiTabs-indicator": {
                height: "3px",
                borderRadius: "2px",
                backgroundColor: "#3b82f6",
              },
            }}
          >
            <Tab label="🏛️ CM Announcements" value="cmAnnouncement" />
            <Tab label="🏢 PM Announcements" value="pmAnnouncement" />
            <Tab label="📋 Central Govt Scheme" value="schemeCentralGovt" />
            <Tab label="💡 Innovative Proposals" value="innovativeProposal" />
          </Tabs>
        </div>

        {/* Enhanced Search and Filter Section */}
        <div className="bg-gray-50 dark:bg-gray-800/50 p-6 border-b border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 max-w-md">
              <SearchBox
                placeholder="🔍 Search announcements..."
                width="100%"
                onSearch={handleSearch}
                className="!rounded-lg !shadow-sm hover:!shadow-md !transition-shadow !duration-300"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-700 px-4 py-2 rounded-lg">
                Total:{" "}
                <span className="font-semibold text-blue-600">
                  {filteredAnnouncementData.length}
                </span>
              </div>
              <Button className="!bg-white dark:!bg-gray-700 !text-gray-700 dark:!text-gray-200 !border !border-gray-200 dark:!border-gray-600 hover:!bg-gray-50 dark:hover:!bg-gray-600 !font-medium !px-4 !py-2 !rounded-lg !shadow-sm hover:!shadow-md !transition-all !duration-300">
                <LiaFilterSolid size={18} className="mr-2" /> Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Table Section */}
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-flex items-center gap-3 text-blue-600">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="text-lg font-medium">
                Loading announcements...
              </span>
            </div>
          </div>
        ) : (
          <>
            <TableContainer sx={{ maxHeight: 500 }}>
              <Table stickyHeader aria-label="announcements table">
                <TableHead>
                  <TableRow>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      <Checkbox
                        {...label}
                        size="small"
                        sx={{
                          color: "#3b82f6",
                          "&.Mui-checked": { color: "#3b82f6" },
                        }}
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      SERIAL NO
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      ANNOUNCEMENT NO
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      📅 ANNOUNCEMENT DATE
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      📍 DISTRICT
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      🏢 DEPARTMENT
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      ⚡ STATUS
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      ✅ DATE OF COMPLETION
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: "#f8fafc",
                        borderBottom: "2px solid #e2e8f0",
                        fontWeight: 700,
                        fontSize: "12px",
                        color: "#475569",
                        padding: "16px 12px",
                      }}
                    >
                      🔧 ACTIONS
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredAnnouncementData.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={9}
                        align="center"
                        sx={{ padding: "48px 16px" }}
                      >
                        <div className="text-center">
                          <div className="text-6xl mb-4">📋</div>
                          <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">
                            No announcements found
                          </h3>
                          <p className="text-gray-500 dark:text-gray-500">
                            Try adjusting your search criteria or add a new
                            announcement
                          </p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredAnnouncementData
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((item, index) => (
                        <TableRow
                          hover
                          tabIndex={-1}
                          key={item._id}
                          sx={{
                            "&:hover": {
                              backgroundColor: "rgba(59, 130, 246, 0.05)",
                              transform: "scale(1.001)",
                              transition: "all 0.2s ease",
                            },
                            "&:nth-of-type(even)": {
                              backgroundColor: "rgba(248, 250, 252, 0.5)",
                            },
                          }}
                        >
                          <TableCell sx={{ padding: "12px" }}>
                            <Checkbox
                              {...label}
                              size="small"
                              sx={{
                                color: "#3b82f6",
                                "&.Mui-checked": { color: "#3b82f6" },
                              }}
                            />
                          </TableCell>
                          <TableCell
                            sx={{
                              padding: "12px",
                              fontWeight: 600,
                              color: "#1e293b",
                            }}
                          >
                            {item.serialNo}
                          </TableCell>
                          <TableCell
                            sx={{
                              padding: "12px",
                              fontWeight: 500,
                              color: "#475569",
                            }}
                          >
                            {item.announcementNo}
                          </TableCell>
                          <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
                            {item.dateOfAnnouncement
                              ? new Date(
                                  item.dateOfAnnouncement
                                ).toLocaleDateString()
                              : "-"}
                          </TableCell>
                          <TableCell sx={{ padding: "12px" }}>
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                              {item.district}
                            </span>
                          </TableCell>
                          <TableCell
                            sx={{
                              padding: "12px",
                              fontSize: "13px",
                              color: "#374151",
                            }}
                          >
                            {item.department}
                          </TableCell>
                          <TableCell sx={{ padding: "12px" }}>
                            <Chip
                              label={item.status}
                              color={getStatusColor(item.status)}
                              size="small"
                              sx={{
                                fontWeight: 600,
                                fontSize: "11px",
                                height: "24px",
                                borderRadius: "12px",
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ padding: "12px", color: "#6b7280" }}>
                            {item.dateOfCompletion
                              ? new Date(
                                  item.dateOfCompletion
                                ).toLocaleDateString()
                              : "-"}
                          </TableCell>
                          <TableCell sx={{ padding: "12px" }}>
                            <div className="flex items-center gap-2">
                              <Tooltip
                                title="Edit Announcement"
                                placement="top"
                              >
                                <Link href={getEditLink(item._id)}>
                                  <Button
                                    className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-blue-50 hover:!bg-blue-100 !text-blue-600 !transition-all !duration-200 hover:!scale-110"
                                    size="small"
                                  >
                                    <MdOutlineEdit size={18} />
                                  </Button>
                                </Link>
                              </Tooltip>

                              <Tooltip
                                title="Delete Announcement"
                                placement="top"
                              >
                                <Button
                                  className="!min-w-[36px] !w-[36px] !h-[36px] !rounded-lg !bg-red-50 hover:!bg-red-100 !text-red-600 !transition-all !duration-200 hover:!scale-110"
                                  onClick={() => handleDelete(item._id)}
                                  size="small"
                                >
                                  <MdOutlineDeleteOutline size={18} />
                                </Button>
                              </Tooltip>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Enhanced Pagination */}
            <div className="bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-700">
              <TablePagination
                rowsPerPageOptions={[10, 25, 50, 100]}
                component="div"
                count={filteredAnnouncementData.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  "& .MuiTablePagination-toolbar": {
                    padding: "16px 24px",
                  },
                  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
                    {
                      fontWeight: 500,
                      color: "#374151",
                    },
                  "& .MuiIconButton-root": {
                    backgroundColor: "#f3f4f6",
                    margin: "0 2px",
                    "&:hover": {
                      backgroundColor: "#e5e7eb",
                    },
                    "&.Mui-disabled": {
                      backgroundColor: "#f9fafb",
                      color: "#d1d5db",
                    },
                  },
                }}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AnnouncementData;
