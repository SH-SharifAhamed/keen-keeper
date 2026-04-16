import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import NotFoundPage from "./pages/notFound/NotFoundPage";
import Home from "./pages/homepage/Home";
import Stats from "./pages/stats/Stats";


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
       index: true,
        element: <Home />,
      },
      {
        path: "Timeline",
        element: <h1>Timeline</h1>,
      },
      {
        path: "Stats",
        element: <Stats />,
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
