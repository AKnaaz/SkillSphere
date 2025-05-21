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
        element: <AddTasks></AddTasks>
      },
      {
        path: "/browser",
        Component: BrowseTasks
      },
      {
        path: "/post",
        element: <PostedTasks></PostedTasks>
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