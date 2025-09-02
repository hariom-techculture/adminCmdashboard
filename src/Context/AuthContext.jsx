// "use client";
// import { createContext, useContext, useEffect, useState } from "react";
// import Cookies from "js-cookie";
// import { useRouter } from "next/navigation";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//     const [isAuthenticated, setIsAuthenticated] = useState(false);
//     const [user, setUser] = useState(null);
//     const [authLoading, setAuthLoading] = useState(true);
//     const router = useRouter();

//     const login = (userData) => {
//         // Cookies.set("admin_token", userData.token, { expires: 1 });
//         // Cookies.set("admin_user", JSON.stringify(userData.user), { expires: 1 });
//         localStorage.setItem("admin_token", userData.token);
//         localStorage.setItem("admin_user", JSON.stringify(userData.user));
//         setUser(userData);
//         setIsAuthenticated(true);
//     };

//     const logout = () => {
//         // Cookies.remove("admin_token");
//         // Cookies.remove("admin_user");
//         localStorage.removeItem("admin_token");
//         localStorage.removeItem("admin_user");
//         setIsAuthenticated(false);
//         setUser(null);
//         router.replace("/login");
//     };

//     useEffect(() => {
//         // const token = Cookies.get("admin_token");
//         // const userData = Cookies.get("admin_user");
//         const token = localStorage.getItem("admin_token");
//         const userData = localStorage.getItem("admin_user");
//         if (token && userData) {
//             try {
//                 setUser(JSON.parse(userData));
//                 setIsAuthenticated(true);
//             } catch (err) {
//                 console.error("Invalid user cookie");
//                 setUser(null);
//                 setIsAuthenticated(false);
//             }
//         } else {
//             setUser(null);
//             setIsAuthenticated(false);
//         }
//         setAuthLoading(false);
//     }, [login, isAuthenticated, logout]);

//     return (
//         <AuthContext.Provider value={{ isAuthenticated, logout, user, login }}>
//             {children}
//         </AuthContext.Provider>
//     );
// };

// export const useAuth = () => useContext(AuthContext);

"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  // Handle route protection after auth status is determined
  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated && pathname !== "/login") {
        router.replace("/login");
      } else if (isAuthenticated && pathname === "/login") {
        router.replace("/");
      }
    }
  }, [isAuthenticated, authLoading, pathname, router]);

  const checkAuthStatus = () => {
    try {
      const token = localStorage.getItem("admin_token");
      const userData = localStorage.getItem("admin_user");

      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error("Invalid user data:", err);
      // Clear corrupted data
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setAuthLoading(false);
    }
  };

  const login = async (userData) => {
    try {
      localStorage.setItem("admin_token", userData.token);
      localStorage.setItem("admin_user", JSON.stringify(userData.user));
      setUser(userData.user); // Set only user data, not the whole response
      setIsAuthenticated(true);

      // Small delay to ensure state updates
      setTimeout(() => {
        router.replace("/dashboard");
      }, 100);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      setIsAuthenticated(false);
      setUser(null);

      // Immediate redirect to login
      router.replace("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        authLoading,
        login,
        logout,
        checkAuthStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
