import React from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import Home from "./Component/Home";
import Signup from "./Component/auth/Signup";
import Login from "./Component/auth/Login";
import Listingpage1 from "./Component/pages/Listingpage1";
import ListingPage2 from "./Component/pages/ListingPage2";
import Listingpage3 from "./Component/pages/Listingpage3";
import { UserDataContext } from "./Component/context/UserContext";
import ProtectedRoute from "./Component/ProtectedRoute";
import MyListing from "./Component/pages/MyListing";
import ViewCard from "./Component/pages/ViewCard";
import MyBooking from "./Component/pages/MyBooking";
import ManageBookings from "./Component/pages/ManageBookings";
import Booking from "./Component/pages/Booking";

  // eslint-disable-next-line no-unused-vars
  import { ToastContainer,toast} from 'react-toastify';
const App = () => {
  
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/listingpage1",
      element: (
        <ProtectedRoute>
          <Listingpage1 />
        </ProtectedRoute>
      ),
    },
    {
      path: "/listingpage2",
      element: (
        <ProtectedRoute>
          <ListingPage2 />
        </ProtectedRoute>
      ),
    },
    {
      path: "/listingpage3",
      element: (
        <ProtectedRoute>
          <Listingpage3 />
        </ProtectedRoute>
      ),
    },
    {
      path: "/mylisting",
      element: (
        <ProtectedRoute>
          <MyListing />
        </ProtectedRoute>
      ),
    },
    {
      path: "/viewcard",
      element: <ViewCard />,
    },
    {
      path: "/mybooking",
      element: (
        <ProtectedRoute>
          <MyBooking />
        </ProtectedRoute>
      ),
    },
    {
      path: "/managebooking",
      element: (
        <ProtectedRoute>
          <ManageBookings />
        </ProtectedRoute>
      ),
    },
    {
      path: "/booking",
      element: (
        <ProtectedRoute>
         <Booking/>
        </ProtectedRoute>
      ),
    },
  ]);
  return (
    <>
      <RouterProvider router={appRouter} />
      <ToastContainer />
    </>
  );
};

export default App;
