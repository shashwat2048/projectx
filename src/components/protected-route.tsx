"use client";

import { useUser } from "@/contexts/user-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'manager' | 'staff';
  redirectTo?: string;
}

export default function ProtectedRoute({ 
  children, 
  requiredRole = 'staff',
  redirectTo = '/login' 
}: ProtectedRouteProps) {
  const { user, loading, isAuthenticated } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push(redirectTo);
        return;
      }

      // Check role permissions
      if (requiredRole === 'admin' && user?.role !== 'admin') {
        router.push('/unauthorized');
        return;
      }

      if (requiredRole === 'manager' && !['admin', 'manager'].includes(user?.role || '')) {
        router.push('/unauthorized');
        return;
      }
    }
  }, [loading, isAuthenticated, user?.role, requiredRole, router, redirectTo]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900 dark:border-white"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  // Check role permissions
  if (requiredRole === 'admin' && user?.role !== 'admin') {
    return null; // Will redirect
  }

  if (requiredRole === 'manager' && !['admin', 'manager'].includes(user?.role || '')) {
    return null; // Will redirect
  }

  return <>{children}</>;
}
