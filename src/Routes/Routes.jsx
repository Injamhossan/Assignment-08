import React from "react";
import { createBrowserRouter } from "react-router-dom"; // Use createBrowserRouter
import Root from "../Root/Root";
import Home from "../pages/Home/Home";
import Apps from "../pages/Apps/Apps";
import Installation from "../pages/Installation/Installation";
import AppDetailsPage from "../pages/Apps/AppDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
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
]);