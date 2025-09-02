"use client";
import { sidebarMenu } from "@/data";
import { Button } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

import { FaAngleDown } from "react-icons/fa6";
import { Collapse } from "react-collapse";
import { MyContext } from "@/Context/ThemeProvider";
import { useAuth } from "@/Context/AuthContext";
import { usePathname } from "next/navigation";

import React, { useContext, useState, useEffect } from "react";

const Sidebar = () => {
  const { logout } = useAuth();
  const [isToggleSubMenu, setisToggleSubMenu] = useState(false);
  const [toggleIndex, settoggleIndex] = useState(null);
  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const context = useContext(MyContext);
  const pathname = usePathname();

  const toggleTab = (index) => {
    if (toggleIndex === index) {
      setisToggleSubMenu(!isToggleSubMenu);
    } else {
      settoggleIndex(index);
      setisToggleSubMenu(true);
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleMenuItemClick = (index) => {
    setActiveMenuItem(index);
  };

  return (
    <aside
      className="h-screen w-[240px] overflow-y-auto overflow-x-hidden fixed top-0 left-0 bg-white dark:bg-themeDark border-r border-gray-200 dark:border-gray-700 z-40"
      style={{ width: context.isToggleSidebar === false ? "20%" : "0%" }}
    >
      {/* Logo Section with enhanced styling */}
      <div className="p-6 pr-2 border-b border-gray-100 dark:border-gray-800/50 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800/30 dark:to-gray-700/30">
        <div className="flex items-center gap-4 pr-0">
          <Link
            href="/"
            className="block transition-transform hover:scale-105 duration-200"
          >
            {context.theme === "light" ? (
              <Image
                src="/logo.png"
                width={90}
                height={20}
                alt="Logo"
                className="drop-shadow-sm"
              />
            ) : (
              <Image
                src="/logo.png"
                width={90}
                height={20}
                alt="Logo"
                className="drop-shadow-sm"
              />
            )}
          </Link>

          <span className="pt-5 text-l md:text-l font-black bg-gradient-to-r from-gray-800 via-blue-800 to-indigo-900 dark:from-gray-100 dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent mb-4 leading-tight">
            ADMIN PORTAL
          </span>
        </div>
      </div>

      <div className="sidebarMenu p-4 w-full">
        {sidebarMenu?.length !== 0 && (
          <ul className="w-full flex flex-col gap-2">
            {sidebarMenu?.map((menu, index) => {
              return (
                <li className="w-full relative group" key={index}>
                  {menu?.items?.length > 0 ? (
                    // Menu with submenu - Enhanced styling
                    <>
                      <Button
                        variant="text"
                        className={`w-full !capitalize text-left !justify-start !rounded-xl !transition-all !duration-300 group-hover:!bg-gradient-to-r group-hover:!from-blue-50 group-hover:!to-indigo-50 dark:group-hover:!from-gray-800/50 dark:group-hover:!to-gray-700/50 !text-medium gap-3 !font-[600] !text-[14px] !py-[12px] !px-[16px] dark:!text-gray-200 !border !border-transparent group-hover:!border-blue-100 dark:group-hover:!border-gray-700 !shadow-sm hover:!shadow-md ${
                          toggleIndex === index && isToggleSubMenu === true
                            ? "!bg-gradient-to-r !from-blue-100 !to-indigo-100 dark:!from-gray-800 dark:!to-gray-700 !border-blue-200 dark:!border-gray-600 !shadow-md"
                            : ""
                        }`}
                        onClick={() => toggleTab(index)}
                      >
                        <span className="text-blue-600 dark:text-blue-400 text-[16px]">
                          {menu?.icon}
                        </span>
                        <span className="flex-1">{menu?.title}</span>
                      </Button>

                      <Button
                        className="!absolute !min-w-[32px] !rounded-full !w-[32px] !h-[32px] z-[50] top-[6px] right-[12px] flex items-center justify-center cursor-pointer !text-medium dark:!text-gray-300 !transition-all !duration-300 hover:!bg-blue-100 dark:hover:!bg-gray-700"
                        onClick={() => toggleTab(index)}
                      >
                        <FaAngleDown
                          size={14}
                          className={`${
                            toggleIndex === index && isToggleSubMenu === true
                              ? "rotate-180"
                              : ""
                          } dark:text-gray-300 transition-transform duration-300 text-blue-600 dark:text-blue-400`}
                        />
                      </Button>

                      <Collapse
                        isOpened={
                          toggleIndex === index ? isToggleSubMenu : false
                        }
                      >
                        <div className="submenu w-full flex flex-col py-2 ml-4 border-l-2 border-blue-100 dark:border-gray-700 pl-2">
                          {menu?.items?.map((item, index_) => {
                            return (
                              <Link
                                className="block w-full"
                                key={index_}
                                href={item?.href}
                              >
                                <Button
                                  className={`!capitalize !text-[13px] !text-left !justify-start !rounded-lg w-full !text-medium dark:!text-gray-400 gap-3 !pl-4 !py-[10px] !transition-all !duration-200 !border !border-transparent
  hover:!bg-gradient-to-r hover:!from-blue-50 hover:!to-indigo-50 dark:hover:!from-gray-800/30 dark:hover:!to-gray-700/30
  hover:!shadow-sm hover:!border-blue-100 dark:hover:!border-gray-700
  ${
    pathname === item?.href
      ? "!bg-gradient-to-r !from-blue-100 !to-indigo-100 dark:!from-gray-800 dark:!to-gray-700 !border-blue-200 dark:!border-gray-600 !shadow-md !text-blue-700 dark:!text-blue-300"
      : ""
  }`}
                                  onClick={() =>
                                    handleMenuItemClick(`${index}-${index_}`)
                                  }
                                >
                                  <span className="w-[6px] h-[6px] rounded-full bg-gradient-to-r from-blue-400 to-indigo-400 shadow-sm"></span>
                                  <span className="hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-200">
                                    {item?.title}
                                  </span>
                                </Button>
                              </Link>
                            );
                          })}
                        </div>
                      </Collapse>
                    </>
                  ) : (
                    // Regular menu item or logout - Enhanced styling
                    <>
                      {menu?.title === "Logout" ? (
                        <Button
                          variant="text"
                          className="w-full !capitalize text-left !justify-start !rounded-xl !transition-all !duration-300 group-hover:!bg-gradient-to-r group-hover:!from-red-50 group-hover:!to-pink-50 dark:group-hover:!from-red-900/20 dark:group-hover:!to-pink-900/20 !text-medium gap-3 !font-[600] !text-[14px] !py-[12px] !px-[16px] dark:!text-gray-200 hover:!text-red-600 dark:hover:!text-red-400 !border !border-transparent group-hover:!border-red-100 dark:group-hover:!border-red-800 !shadow-sm hover:!shadow-md"
                          onClick={handleLogout}
                        >
                          <span className="text-red-500 dark:text-red-400 text-[16px]">
                            {menu?.icon}
                          </span>
                          <span>{menu?.title}</span>
                        </Button>
                      ) : (
                        <Link href={menu?.href}>
                          <Button
                            variant="text"
                            className={`w-full !capitalize text-left !justify-start !rounded-xl !transition-all !duration-300 group-hover:!bg-gradient-to-r group-hover:!from-blue-50 group-hover:!to-indigo-50 dark:group-hover:!from-gray-800/50 dark:group-hover:!to-gray-700/50 !text-medium gap-3 !font-[600] !text-[14px] !py-[12px] !px-[16px] dark:!text-gray-200 !border !border-transparent group-hover:!border-blue-100 dark:group-hover:!border-gray-700 !shadow-sm hover:!shadow-md ${
                              // activeMenuItem === index
                              pathname === menu?.href
                                ? "!bg-gradient-to-r !from-blue-100 !to-indigo-100 dark:!from-gray-800 dark:!to-gray-700 !border-blue-200 dark:!border-gray-600 !shadow-md !text-blue-700 dark:!text-blue-300"
                                : ""
                            }`}
                            onClick={() => handleMenuItemClick(index)}
                          >
                            <span className="text-blue-600 dark:text-blue-400 text-[16px] group-hover:scale-110 transition-transform duration-200">
                              {menu?.icon}
                            </span>
                            <span className="group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors duration-200">
                              {menu?.title}
                            </span>
                          </Button>
                        </Link>
                      )}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Optional: Add a subtle footer gradient */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-100 to-transparent dark:from-gray-900 pointer-events-none"></div> */}
    </aside>
  );
};

export default Sidebar;
