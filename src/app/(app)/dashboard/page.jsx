"use client";
import React, { useState, useEffect } from "react";
import {
  Users,
  Megaphone,
  Building2,
  FileText,
  Calendar,
  Lightbulb,
  Shield,
  Settings,
  Images,
  UserCheck,
  Award,
  Briefcase,
} from "lucide-react";

const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    deptUsers: 0,
    cmAnnouncements: 0,
    pmAnnouncements: 0,
    centralGovtSchemes: 0,
    stateGovtSchemes: 0,
    innovativeProposals: 0,
    reviewMeetings: 0,
    aidedDepartments: 0,
    govtDepartments: 0,
    publicDepartments: 0,
    imageSliders: 0,
  });

  const [loading, setLoading] = useState(true);

  // Fetch real data from API endpoints with detailed logging
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        console.log("Base URL:", process.env.NEXT_PUBLIC_BASE_URL);

        const apiEndpoints = [
          {
            name: "users",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/user`,
          },
          {
            name: "deptUsers",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/deptUser`,
          },
          {
            name: "cmAnnouncements",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/cm-announcements`,
          },
          {
            name: "pmAnnouncements",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/pm-announcements`,
          },
          {
            name: "centralGovtSchemes",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/central-govt-schemes`,
          },
          {
            name: "stateGovtSchemes",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/state-govt-schemes`,
          },
          {
            name: "innovativeProposals",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/innovative-proposals`,
          },
          {
            name: "reviewMeetings",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/review-meetings`,
          },
          {
            name: "aidedDepartments",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/aided`,
          },
          {
            name: "govtDepartments",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/govt`,
          },
          {
            name: "publicDepartments",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/departments/public`,
          },
          {
            name: "imageSliders",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/image-sliders`,
          },
        ];

        const results = {};

        // Fetch each endpoint individually to identify issues
        for (const endpoint of apiEndpoints) {
          try {
            console.log(`Fetching ${endpoint.name} from:`, endpoint.url);
            const response = await fetch(endpoint.url);

            if (!response.ok) {
              console.error(
                `Error fetching ${endpoint.name}:`,
                response.status,
                response.statusText
              );
              results[endpoint.name] = {
                count: 0,
                error: `HTTP ${response.status}`,
              };
              continue;
            }

            const data = await response.json();
            console.log(`${endpoint.name} response:`, data);

            // Handle different response formats
            let count = 0;
            if (Array.isArray(data)) {
              count = data.length;
            } else if (data && typeof data === "object") {
              // Check various possible count properties and nested data
              if (data.departments && Array.isArray(data.departments)) {
                count = data.departments.length;
              } else if (data.users && Array.isArray(data.users)) {
                count = data.users.length;
              } else if (
                data.announcements &&
                Array.isArray(data.announcements)
              ) {
                count = data.announcements.length;
              } else if (data.schemes && Array.isArray(data.schemes)) {
                count = data.schemes.length;
              } else if (data.proposals && Array.isArray(data.proposals)) {
                count = data.proposals.length;
              } else if (data.meetings && Array.isArray(data.meetings)) {
                count = data.meetings.length;
              } else if (data.sliders && Array.isArray(data.sliders)) {
                count = data.sliders.length;
              } else if (data.data && Array.isArray(data.data)) {
                count = data.data.length;
              } else if (data.results && Array.isArray(data.results)) {
                count = data.results.length;
              } else {
                // Fallback to direct count properties
                count = data.count || data.total || data.length || 0;
              }
            }

            results[endpoint.name] = { count, data };
            console.log(`${endpoint.name} count:`, count);
          } catch (fetchError) {
            console.error(
              `Network error fetching ${endpoint.name}:`,
              fetchError
            );
            results[endpoint.name] = { count: 0, error: fetchError.message };
          }
        }

        // Set counts based on actual data
        const newDashboardData = {
          totalUsers: results.users?.count || 0,
          deptUsers: results.deptUsers?.count || 0,
          cmAnnouncements: results.cmAnnouncements?.count || 0,
          pmAnnouncements: results.pmAnnouncements?.count || 0,
          centralGovtSchemes: results.centralGovtSchemes?.count || 0,
          stateGovtSchemes: results.stateGovtSchemes?.count || 0,
          innovativeProposals: results.innovativeProposals?.count || 0,
          reviewMeetings: results.reviewMeetings?.count || 0,
          aidedDepartments: results.aidedDepartments?.count || 0,
          govtDepartments: results.govtDepartments?.count || 0,
          publicDepartments: results.publicDepartments?.count || 0,
          imageSliders: results.imageSliders?.count || 0,
        };

        // Log deptUsers data specifically
        console.log("=== DEPT USERS DEBUG ===");
        console.log("deptUsers raw response:", results.deptUsers?.data);
        console.log("deptUsers calculated count:", results.deptUsers?.count);
        console.log(
          "deptUsers final value in dashboard:",
          newDashboardData.deptUsers
        );
        console.log("========================");

        setDashboardData(newDashboardData);

        console.log("Final dashboard data:", {
          totalUsers: results.users?.count || 0,
          deptUsers: results.deptUsers?.count || 0,
          cmAnnouncements: results.cmAnnouncements?.count || 0,
          pmAnnouncements: results.pmAnnouncements?.count || 0,
          centralGovtSchemes: results.centralGovtSchemes?.count || 0,
          stateGovtSchemes: results.stateGovtSchemes?.count || 0,
          innovativeProposals: results.innovativeProposals?.count || 0,
          reviewMeetings: results.reviewMeetings?.count || 0,
          aidedDepartments: results.aidedDepartments?.count || 0,
          govtDepartments: results.govtDepartments?.count || 0,
          publicDepartments: results.publicDepartments?.count || 0,
          imageSliders: results.imageSliders?.count || 0,
        });

        setLoading(false);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        setLoading(false);

        // Set default values on error
        setDashboardData({
          totalUsers: 0,
          deptUsers: 0,
          cmAnnouncements: 0,
          pmAnnouncements: 0,
          centralGovtSchemes: 0,
          stateGovtSchemes: 0,
          innovativeProposals: 0,
          reviewMeetings: 0,
          aidedDepartments: 0,
          govtDepartments: 0,
          publicDepartments: 0,
          imageSliders: 0,
        });
      }
    };

    fetchDashboardData();
  }, []);

  const dashboardCards = [
    {
      title: "Department Users",
      subtitle: "Manage and organize all user information efficiently",
      count: dashboardData.totalUsers,
      icon: Users,
      gradient: "from-blue-500 to-purple-600",
      iconBg: "bg-blue-100 text-blue-600",
    },
    // {
    //   title: "Department Users",
    //   subtitle: "Track department-specific user accounts",
    //   count: dashboardData.deptUsers,
    //   icon: UserCheck,
    //   gradient: "from-emerald-500 to-teal-600",
    //   iconBg: "bg-emerald-100 text-emerald-600",
    // },
    {
      title: "CM Announcements",
      subtitle: "Chief Minister official announcements",
      count: dashboardData.cmAnnouncements,
      icon: Megaphone,
      gradient: "from-orange-500 to-red-500",
      iconBg: "bg-orange-100 text-orange-600",
    },
    {
      title: "PM Announcements",
      subtitle: "Prime Minister official announcements",
      count: dashboardData.pmAnnouncements,
      icon: Award,
      gradient: "from-pink-500 to-rose-600",
      iconBg: "bg-pink-100 text-pink-600",
    },
    {
      title: "Central Govt Schemes",
      subtitle: "Government schemes from central authority",
      count: dashboardData.centralGovtSchemes,
      icon: Shield,
      gradient: "from-indigo-500 to-blue-600",
      iconBg: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "State Govt Schemes",
      subtitle: "State-level government schemes and programs",
      count: dashboardData.stateGovtSchemes,
      icon: Building2,
      gradient: "from-cyan-500 to-blue-500",
      iconBg: "bg-cyan-100 text-cyan-600",
    },
    {
      title: "Innovative Proposals",
      subtitle: "Creative and innovative project proposals",
      count: dashboardData.innovativeProposals,
      icon: Lightbulb,
      gradient: "from-yellow-500 to-orange-500",
      iconBg: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Review Meetings",
      subtitle: "Scheduled and completed review sessions",
      count: dashboardData.reviewMeetings,
      icon: Calendar,
      gradient: "from-violet-500 to-purple-600",
      iconBg: "bg-violet-100 text-violet-600",
    },
    // {
    //   title: "Aided Departments",
    //   subtitle: "Government-aided department divisions",
    //   count: dashboardData.aidedDepartments,
    //   icon: Briefcase,
    //   gradient: "from-green-500 to-emerald-600",
    //   iconBg: "bg-green-100 text-green-600",
    // },
    {
      title: "All Departments",
      subtitle: "Official government department units",
      count: dashboardData.govtDepartments,
      icon: Building2,
      gradient: "from-slate-600 to-gray-700",
      iconBg: "bg-slate-100 text-slate-600",
    },
    // {
    //   title: "Public Departments",
    //   subtitle: "Public sector department divisions",
    //   count: dashboardData.publicDepartments,
    //   icon: Users,
    //   gradient: "from-teal-500 to-cyan-600",
    //   iconBg: "bg-teal-100 text-teal-600",
    // },
    // {
    //   title: "Image Sliders",
    //   subtitle: "Website carousel and banner images",
    //   count: dashboardData.imageSliders,
    //   icon: Images,
    //   gradient: "from-fuchsia-500 to-pink-600",
    //   iconBg: "bg-fuchsia-100 text-fuchsia-600",
    // },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="h-12 bg-gray-200 rounded-full w-12 mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        {/* <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Monitor and manage all system components efficiently
          </p>
        </div> */}

        {/* ======================= */}

        <div className="relative p-0">
          {/* Main heading */}
          <h1 className="text-4xl md:text-4xl font-black bg-gradient-to-r from-gray-800 via-blue-800 to-indigo-900 dark:from-gray-100 dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent mb-4 leading-tight">
            Admin Dashboard
            <span className="inline-block ml-2 text-blue-500 animate-pulse">
              ⚡
            </span>
          </h1>

          {/* Subtitle with typing effect styling */}
          <div className="relative">
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium leading-relaxed">
              Monitor and manage all system components
              <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent font-bold">
                {" "}
                efficiently
              </span>
            </p>

            {/* Decorative underline */}
            <div className="mt-3 h-1 w-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
          </div>
        </div>

        {/* =========================== */}

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dashboardCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer overflow-hidden"
              >
                {/* Background Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                ></div>

                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${card.iconBg} mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <IconComponent size={24} />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-gray-900">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {card.subtitle}
                  </p>

                  {/* Count Display */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-3xl font-bold bg-gradient-to-r ${card.gradient} bg-clip-text text-transparent`}
                    >
                      {card.count.toLocaleString()}
                    </span>
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.gradient}`}
                    ></div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}
                  style={{ padding: "2px" }}
                >
                  <div className="w-full h-full bg-white rounded-2xl"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Section */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Quick Summary</h2>
            {/* <Settings className="text-gray-400" size={24} /> */}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {dashboardData.totalUsers + dashboardData.deptUsers}
              </div>
              <div className="text-gray-600 text-sm">Total Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">
                {dashboardData.aidedDepartments +
                  dashboardData.govtDepartments +
                  dashboardData.publicDepartments}
              </div>
              <div className="text-gray-600 text-sm">All Departments</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {dashboardData.cmAnnouncements + dashboardData.pmAnnouncements}
              </div>
              <div className="text-gray-600 text-sm">Announcements</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {dashboardData.centralGovtSchemes +
                  dashboardData.stateGovtSchemes}
              </div>
              <div className="text-gray-600 text-sm">Govt Schemes</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
