import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Error from "../pages/Error";
import Home from "../pages/Home";
import AddTasks from "../pages/AddTasks";
import BrowseTasks from "../pages/BrowseTasks";
import PostedTasks from "../pages/PostedTasks";
import TasksDetails from "../pages/TasksDetails";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import PrivateRoute from "../provider/PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "/addTasks",
        element: (
          <PrivateRoute>
            <AddTasks></AddTasks>
          </PrivateRoute>
        )
      },
      {
        path: "/browser",
        Component: BrowseTasks
      },
      {
        path: "/post",
        element: (
          <PrivateRoute>
            <PostedTasks></PostedTasks>
          </PrivateRoute>
        )
      },
      {
        path: "/taskDetails",
        Component: TasksDetails
      },
      {
        path: "/login",
        Component: Login
      },
      {
        path: "/signup",
        Component: SignUp
      }
    ]
  },
]);

export default router;