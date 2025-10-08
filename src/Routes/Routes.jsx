import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Root from "../Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installation from "../pages/Installation/Installation";
import AppDetailsPage from "../pages/Apps/AppDetailsPage";
import Error from "../pages/Error/Error";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/apps/:appId",
        Component: AppDetailsPage,
      },
      {
        path: "/installation",
        Component: Installation,
      },
    ],
  },
  {
    path: "*",
    Component: Error,
  },
]);