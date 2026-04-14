import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import NotFoundPage from "./pages/notFound/NotFoundPage";



const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "",
        element: <h1>Home</h1>,
      },
      {
        path: "timeline",
        element: <h1>Timeline</h1>,
      },
      {
        path: "stats",
        element: <h1>Stats</h1>,
      },
    ],

    errorElement: <NotFoundPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
