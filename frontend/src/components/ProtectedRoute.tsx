import { Navigate, Outlet } from "react-router-dom";

import { Muted, PageCenter } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <PageCenter>
        <Muted>Loading...</Muted>
      </PageCenter>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
