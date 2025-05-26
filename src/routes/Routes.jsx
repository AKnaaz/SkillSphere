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
import Update from "../pages/Update";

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
        loader: () => fetch("https://assignment-ten-server-khaki.vercel.app/adds"),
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
        path: "/task/:id",
        loader: ({ params }) => fetch(`https://assignment-ten-server-khaki.vercel.app/adds/${params.id}`),
        element: (
          <PrivateRoute>
            <TasksDetails></TasksDetails>
          </PrivateRoute>
        )
      },
      {
        path: "/update/:id",
        loader: ({params}) => fetch(`https://assignment-ten-server-khaki.vercel.app/adds/${params.id}`),
        element: (
          <PrivateRoute>
            <Update></Update>
          </PrivateRoute>
        )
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