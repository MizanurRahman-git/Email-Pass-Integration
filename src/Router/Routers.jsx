import { createBrowserRouter } from "react-router";
import Home from "../Components/Home";
import Root from "./Root";
import Login from "../Components/Login";
import Register from "../Components/Register";
import Orders from "../Components/Orders";
import Profile from "../Components/Profile";
import PriveteRoutes from "./PriveteRoutes";
import Dashboard from "../Components/Dashboard";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                path: "/",
                Component: Home
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/order",
                element: <PriveteRoutes>
                    <Orders/>
                    </PriveteRoutes>
            },
            {
                path: "/profile",
                element: <PriveteRoutes>
                    <Profile/>
                    </PriveteRoutes>
            },
            {
                path: "/dashboard",
                element: <PriveteRoutes>
                    <Dashboard/>
                    </PriveteRoutes>
            }

        ]
    }
])


export default router;