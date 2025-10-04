import { createBrowserRouter } from "react-router";
import App from "../App";
import Dashboard from "./dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "dashboard",
        Component: Dashboard,
      },
    ],
  },
]);
export default router;
