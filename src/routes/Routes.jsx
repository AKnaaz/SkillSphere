import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Error from "../pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    errorElement: <Error></Error>,
  },
]);

export default router;