import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";

// Panel de administración
import { DashboardPage } from "../admin/pages/dashboard/DashboardPage";

// Autenticación
import { LoginPage } from "../auth/pages/login/LoginPage";
import { RegisterPage } from "../auth/pages/register/RegisterPage";

// Rutas protegidas
import { AdminRoute, AuthenticatedRoute } from "./routes/ProtectedRoutes";

// Aplicación
import { HomePage } from "../app/pages/home/HomePage";

// Layouts
import { AppLayout } from "@/app/layouts/AppLayout";
const AuthLayout = lazy(() => import("../auth/layouts/AuthLayout"));
const AdminLayout = lazy(() => import("../admin/layouts/AdminLayout"));

export const appRouter = createBrowserRouter([
  {
    // Rutas de la aplicación
    path: "/",
    element: (
      <AuthenticatedRoute>
        <AppLayout />
      </AuthenticatedRoute>
    ),
    children: [
      {
        path: "",
        element: <HomePage />,
      },
    ],
  },

  // Rutas de autenticación
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },

  // Rutas de Panel de administración
  {
    path: "/admin",
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
    ],
  },
  // Si no se encuentra la ruta, redirige a la ruta principal
  {
    path: "*",
    element: <Navigate to="/" />,
  },
]);
