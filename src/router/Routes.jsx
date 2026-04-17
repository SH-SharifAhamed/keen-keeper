import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/homepage/Home";
import Stats from "../pages/stats/Stats";
import NotFoundPage from "../pages/notFound/NotFoundPage";
import FriendsDetails from "../component/homepage/FriendsDetails";
import Timeline from "../pages/timeline/Timeline";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
         },

         {
              path: "/friend/:id",
              element: <FriendsDetails />,
         },
      
      {
        path: "timeline",
        element: <Timeline />,
      },
      {
        path: "stats",
        element: <Stats />,
      },
    ],

    errorElement: <NotFoundPage />,
  },
]);

