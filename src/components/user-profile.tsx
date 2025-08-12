"use client";

import { useUser } from "@/contexts/user-context";
import { Button } from "@/components/ui/button";
import { LogOut, User, Shield } from "lucide-react";

export default function UserProfile() {
  const { user, logout, loading } = useUser();

  if (loading) {
    return (
      <div className="flex items-center space-x-2">
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
        <span>Loading...</span>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'text-red-600 dark:text-red-400';
      case 'manager':
        return 'text-blue-600 dark:text-blue-400';
      case 'staff':
        return 'text-green-600 dark:text-green-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return '👑';
      case 'manager':
        return '⭐';
      case 'staff':
        return '👤';
      default:
        return '👤';
    }
  };

  return (
    <div className="flex items-center space-x-4 p-4 bg-white/10 rounded-lg backdrop-blur-sm">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {user.name}
            </span>
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              @{user.username}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <span className={getRoleColor(user.role)}>
              {getRoleIcon(user.role)} {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </span>
          </div>
        </div>
      </div>
      
      <Button
        onClick={logout}
        variant="outline"
        size="sm"
        className="flex items-center space-x-2 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20 dark:hover:text-red-400 dark:hover:border-red-800"
      >
        <LogOut className="w-4 h-4" />
        <span>Logout</span>
      </Button>
    </div>
  );
}
