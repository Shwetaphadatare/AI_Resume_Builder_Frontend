import { Navigate, Outlet } from "react-router-dom";
import "./App.css";
import { useUser } from "@clerk/clerk-react";
import Header from "./components/custom/Header";
import { Toaster } from "@/components/ui/sonner";
// import { ThemeProvider } from "./components/custom/theme-provider";

function App() {
  const { user, isLoaded, isSignedIn } = useUser();
  if (!isSignedIn && isLoaded) {
    return <Navigate to={"/auth/sign-in"} />;
  }
  return (
    <>
      {/* <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme"> */}
      <div className="h-full dark:bg-gray-900">
        <Header />
        <Outlet />
        <Toaster richColors position="top-right" />
      </div>
      {/* </ThemeProvider> */}
    </>
  );
}

export default App;
