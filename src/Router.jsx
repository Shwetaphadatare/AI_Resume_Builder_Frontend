import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SignInPage from "./auth/SignInPage.jsx";
import Home from "./Pages/Home.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import App from "./App.jsx";
import SignUpPage from "./auth/SignUpPage.jsx";
import EditResume from "./partials/EditResume.jsx";
import ViewResume from "./components/resume-preview/ViewResume.jsx";
import PageNotFound from "./components/custom/PageNotFound.jsx";
import SharedResume from "./components/resume-preview/SharedResume.jsx";
import ErrorFound from "./components/custom/ErrorFound.jsx";

export const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <ErrorFound />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/dashboard/resume/:resumeId/edit",
        element: <EditResume />,
      },
      {
        path: "/my-resume/:resumeId/view",
        element: <ViewResume />,
      },
    ],
  },
  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorFound />,
  },
  {
    path: "auth/sign-in",
    element: <SignInPage />,
  },
  {
    path: "auth/sign-up",
    element: <SignUpPage />,
  },
  {
    path: "/resume/:resumeId",
    element: <SharedResume />,
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
]);
