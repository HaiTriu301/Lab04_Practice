import React from "react";
import ReactDOM from "react-dom/client";
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

// ===== BÀI 1–4 =====
import BasicPage from "./basic/BasicPage";

// ===== BÀI 5 =====
import Home from "./router/Home.jsx";
import About from "./router/About.jsx";
import UserProfile from "./router/UserProfile.jsx";
import Dashboard from "./context/Dashboard.jsx";
import LocalStorageDemo from "./ex7/LocalStorageDemo.jsx";
import CounterReducer from "./ex8/CounterReducer.jsx";

const router = createBrowserRouter([
    // ===== BÀI 1–4 =====
    {
        path: "/basic",
        element: <BasicPage />,
    },

    // ===== BÀI 5.1 =====
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/about",
        element: <About />,
    },

    // ===== BÀI 5.2 =====
    {
        path: "/users/:userId",
        element: <UserProfile />,
    },

    // ==== EXERCISE 6.2 =====
    {
        path: "/context",
        element: <Dashboard />,
    },

    // ===== EXERCISE 7.2 =====
    {
        path: "/local-storage",
        element: <LocalStorageDemo />,
    },

    // ===== EXERCISE 8 =====
    {
        path: "/reducer",
        element: <CounterReducer />,
    }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
);
