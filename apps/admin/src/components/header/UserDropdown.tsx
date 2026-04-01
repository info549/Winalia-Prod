"use client";
import Image from "next/image";
import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { Dropdown } from "../ui/dropdown/Dropdown";
import { DropdownItem } from "../ui/dropdown/DropdownItem";
import { useAuth } from "@/context/AuthContext";
import { useDropdown } from "@/context/DropdownContext";
import { useModalFocusTrap } from "@/hooks/ui/useModalFocusTrap";
import { useEscapeKey } from "@/hooks/ui/useEscapeKey";
import { LogOut, Settings, User, Shield, Monitor, ClipboardList, FileBarChart } from "lucide-react";

const DROPDOWN_ID = 'user-profile';

export default function UserDropdown() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const { isDropdownOpen, openDropdown, closeDropdown } = useDropdown();
  const isOpen = isDropdownOpen(DROPDOWN_ID);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Accessibility hooks
  useModalFocusTrap(dropdownRef, isOpen);
  useEscapeKey(isOpen, closeDropdown);

  function toggleDropdown(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.stopPropagation();
    if (isOpen) {
      closeDropdown();
    } else {
      openDropdown(DROPDOWN_ID);
    }
  }

  const handleLogout = () => {
    closeDropdown();
    logout();
    router.push("/auth");
  };

  const handleNavigateSettings = (tab?: string) => {
    closeDropdown();
    router.push(tab ? `/settings?tab=${tab}` : '/settings');
  };

  const handleNavigate = (path: string) => {
    closeDropdown();
    router.push(path);
  };

  // Get role color
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'management':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400';
      case 'admin':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400';
      case 'moderator':
        return 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400';
    }
  };

  return (
    <div className="relative">
      <button
        onClick={toggleDropdown} 
        className="flex items-center text-gray-700 dark:text-gray-400 dropdown-toggle"
      >
        <span className="mr-3 overflow-hidden rounded-full h-11 w-11 bg-gradient-to-br from-[#7414FF] to-[#C91FB5] flex items-center justify-center">
          {user?.avatarUrl ? (
            <Image
              width={44}
              height={44}
              src={user.avatarUrl}
              alt="User"
              className="object-cover"
            />
          ) : (
            <span className="text-white font-semibold text-lg">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </span>
          )}
        </span>

        <span className="block mr-1 font-medium text-theme-sm">{user?.name?.split(' ')[0] || 'Admin'}</span>

        <svg
          className={`stroke-gray-500 dark:stroke-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          width="18"
          height="20"
          viewBox="0 0 18 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.3125 8.65625L9 13.3437L13.6875 8.65625"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <Dropdown
        isOpen={isOpen}
        onClose={closeDropdown}
        dropdownId={DROPDOWN_ID}
        className="absolute right-0 mt-[17px] flex w-[280px] flex-col rounded-2xl border border-gray-200 bg-white shadow-theme-lg dark:border-gray-800 dark:bg-gray-900 overflow-hidden"
      >
        <div ref={dropdownRef}>
        {/* User Profile Section */}
        <div className="p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800/50 dark:to-gray-900/50 border-b border-gray-200 dark:border-gray-800">
          <div className="flex flex-col items-center text-center mb-3">
            <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[#7414FF] to-[#C91FB5] flex items-center justify-center flex-shrink-0 ring-2 ring-white dark:ring-gray-900 shadow-lg mb-3">
              {user?.avatarUrl ? (
                <Image
                  width={56}
                  height={56}
                  src={user.avatarUrl}
                  alt="User"
                  className="object-cover rounded-full"
                />
              ) : (
                <span className="text-white font-bold text-xl">
                  {user?.name?.charAt(0).toUpperCase() || 'A'}
                </span>
              )}
            </div>
            <div className="w-full">
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm truncate">
                {user?.name || 'Admin User'}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                {user?.email || 'admin@winalia.com'}
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <span className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-lg capitalize ${getRoleColor(user?.role || '')}`}>
              <Shield className="w-3 h-3 mr-1.5" />
              {user?.role || 'admin'}
            </span>
          </div>
        </div>

        {/* Account Management Section */}
        <div className="px-3 py-3 border-b border-gray-200 dark:border-gray-800">
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 px-1 text-center">Account Management</p>
          <ul className="flex flex-col gap-0.5">
            <li>
              <button
                onClick={() => handleNavigateSettings('profile')}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-medium text-gray-700 rounded-xl group text-sm hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-500/20 transition-colors">
                  <User className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>
                <span className="flex-1 text-left">My Profile</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigateSettings('security')}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-medium text-gray-700 rounded-xl group text-sm hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-500/20 transition-colors">
                  <Shield className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>
                <span className="flex-1 text-left">Security & Privacy</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigateSettings('notifications')}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-medium text-gray-700 rounded-xl group text-sm hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-500/20 transition-colors">
                  <Settings className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>
                <span className="flex-1 text-left">Preferences</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigate('/audit')}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-medium text-gray-700 rounded-xl group text-sm hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-500/20 transition-colors">
                  <ClipboardList className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>
                <span className="flex-1 text-left">Admin Audit Log</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigate('/blog/audit')}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-medium text-gray-700 rounded-xl group text-sm hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-purple-100 dark:group-hover:bg-purple-500/20 transition-colors">
                  <FileBarChart className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400" />
                </div>
                <span className="flex-1 text-left">Blog Audit Log</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavigateSettings('sessions')}
                className="w-full min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-medium text-gray-700 rounded-xl group text-sm hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-brand-100 dark:group-hover:bg-brand-500/20 transition-colors">
                  <Monitor className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>
                <span className="flex-1 text-left">Session Management</span>
              </button>
            </li>
          </ul>
        </div>
        {/* Logout Section */}
        <div className="px-3 py-3 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={handleLogout}
            className="min-h-[44px] flex items-center gap-3 px-3 py-2.5 font-semibold text-error-600 rounded-xl group text-sm hover:bg-error-50 hover:text-error-700 dark:text-error-400 dark:hover:bg-error-900/20 dark:hover:text-error-300 w-full text-left transition-all border border-transparent hover:border-error-200 dark:hover:border-error-500/20"
          >
            <div className="w-8 h-8 rounded-lg bg-error-50 dark:bg-error-900/20 flex items-center justify-center group-hover:bg-error-100 dark:group-hover:bg-error-900/30 transition-colors">
              <LogOut className="w-4 h-4" />
            </div>
            <span className="flex-1 text-left">Sign Out</span>
          </button>
        </div>
        </div>
      </Dropdown>
    </div>
  );
}
