// router/Router.tsx
import { createBrowserRouter } from 'react-router-dom';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import LandingPage from '../pages/public/LandingPage';
import CatalogPage from '../pages/public/CatalogPage';
import DashboardPage from '../pages/admin/DashboardPage';
import InventoryPage from '../pages/admin/InventoryPage';
import LoanApprovalsPage from '../pages/admin/LoanApprovalsPage';
import UsersPage from '../pages/admin/UsersPage';
import MyLoansPage from '../pages/user/MyLoansPage';
import CartPage from '../pages/user/CartPage';
import ProfilePage from '../pages/user/ProfilePage';
import ProtectedRoute from '../components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/catalog",
    element: <CatalogPage />,
  },
  {
    path: "/cart",
    element: (
      <ProtectedRoute allowedRoles={['Bailarin']}>
        <CartPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/my-loans",
    element: (
      <ProtectedRoute allowedRoles={['Bailarin']}>
        <MyLoansPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin",
    element: (
      <ProtectedRoute allowedRoles={['Admin']}>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/inventory",
    element: (
      <ProtectedRoute allowedRoles={['Admin']}>
        <InventoryPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/loans",
    element: (
      <ProtectedRoute allowedRoles={['Admin']}>
        <LoanApprovalsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/users",
    element: (
      <ProtectedRoute allowedRoles={['Admin']}>
        <UsersPage />
      </ProtectedRoute>
    ),
  },
]);
