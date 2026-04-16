import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/homepage/Home";
import Stats from "../pages/stats/Stats";
import NotFoundPage from "../pages/notFound/NotFoundPage";
import FriendsDetails from "../component/homepage/FriendsDetails";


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

// export default router;