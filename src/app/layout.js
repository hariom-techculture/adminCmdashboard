import "./globals.css";
import ThemeProvider from "@/Context/ThemeContext";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/Context/AuthContext";
import RouteGuard from "@/Components/RouteGuard";

export const metadata = {
  title: "Cm Dashboard Admin",
  description: "Admin Dashboard for Uttarakhand Cm DashBoard",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon-32x32.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body>
        <AuthProvider>
          {/* <RouteGuard> */}
          <ThemeProvider>
            {children}
            <Toaster position="top-right" />
          </ThemeProvider>
          {/* </RouteGuard> */}
        </AuthProvider>
      </body>
    </html>
  );
}
