"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MoreHorizontal } from "lucide-react";
import { useSidebar } from "../context/SidebarContext";
import { SidebarMenu } from "@/components/sidebar";
import { mainMenuItems, othersMenuItems } from "@/config/menu";
import { useFilteredMenu } from "@/hooks/useFilteredMenu";
import SidebarWidget from "./SidebarWidget";

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const filteredMainMenu = useFilteredMenu(mainMenuItems);
  const filteredOthersMenu = useFilteredMenu(othersMenuItems);

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-surface text-text-color h-screen transition-all duration-300 ease-in-out z-50 border-r border-border-color 
        ${
          isExpanded || isMobileOpen
            ? "w-[290px]"
            : isHovered
            ? "w-[290px]"
            : "w-[90px]"
        }
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`py-8 flex  ${
          !isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
        }`}
      >
        <Link href="/" className="flex items-center gap-3 group">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7414FF] to-[#C91FB5] flex items-center justify-center shadow-lg shadow-brand-500/25 group-hover:shadow-brand-500/40 transition-shadow duration-300 p-1.5">
                <div className="relative w-full h-full">
                  <Image
                    src="/Logo/PNG/Logo icône/Logo icône blanc.png"
                    alt="Winalia Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-[#7414FF] to-[#C91FB5] bg-clip-text text-transparent">Winalia</span>
                <span className="text-xl font-bold text-gray-900 dark:text-white"> Admin</span>
              </div>
            </>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7414FF] to-[#C91FB5] flex items-center justify-center shadow-lg shadow-brand-500/25 p-1.5">
              <div className="relative w-full h-full">
                <Image
                  src="/Logo/PNG/Logo icône/Logo icône blanc.png"
                  alt="Winalia Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          )}
        </Link>
      </div>
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs font-semibold uppercase flex leading-[20px] text-text-color-muted tracking-wider ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Menu"
                ) : (
                  <MoreHorizontal className="w-4 h-4" />
                )}
              </h2>
              <SidebarMenu
                items={filteredMainMenu}
                menuType="main"
                isExpanded={isExpanded}
                isHovered={isHovered}
                isMobileOpen={isMobileOpen}
              />
            </div>

            <div className="">
              <h2
                className={`mb-4 text-xs font-semibold uppercase flex leading-[20px] text-text-color-muted tracking-wider ${
                  !isExpanded && !isHovered
                    ? "lg:justify-center"
                    : "justify-start"
                }`}
              >
                {isExpanded || isHovered || isMobileOpen ? (
                  "Others"
                ) : (
                  <MoreHorizontal className="w-4 h-4" />
                )}
              </h2>
              <SidebarMenu
                items={filteredOthersMenu}
                menuType="others"
                isExpanded={isExpanded}
                isHovered={isHovered}
                isMobileOpen={isMobileOpen}
              />
            </div>
          </div>
        </nav>
              </div>
    </aside>
  );
};

export default AppSidebar;