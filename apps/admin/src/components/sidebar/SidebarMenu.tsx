"use client";

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import type { MenuItem } from '@/config/menu';

interface SidebarMenuProps {
  items: MenuItem[];
  menuType: 'main' | 'others';
  isExpanded: boolean;
  isHovered: boolean;
  isMobileOpen: boolean;
}

// Category color mapping for menu items
const getCategoryColor = (name: string): string => {
  const colorMap: Record<string, string> = {
    'Dashboard': 'from-purple-500/20 to-pink-500/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30',
    'Users': 'from-blue-500/20 to-cyan-500/20 group-hover:from-blue-500/30 group-hover:to-cyan-500/30',
    'Affiliates': 'from-indigo-500/20 to-purple-500/20 group-hover:from-indigo-500/30 group-hover:to-purple-500/30',
    'Wallets': 'from-green-500/20 to-emerald-500/20 group-hover:from-green-500/30 group-hover:to-emerald-500/30',
    'Transactions': 'from-green-500/20 to-emerald-500/20 group-hover:from-green-500/30 group-hover:to-emerald-500/30',
    'KYC Verification': 'from-teal-500/20 to-cyan-500/20 group-hover:from-teal-500/30 group-hover:to-cyan-500/30',
    'Matches': 'from-orange-500/20 to-red-500/20 group-hover:from-orange-500/30 group-hover:to-red-500/30',
    'Disputes': 'from-orange-500/20 to-amber-500/20 group-hover:from-orange-500/30 group-hover:to-amber-500/30',
    'Shop': 'from-pink-500/20 to-rose-500/20 group-hover:from-pink-500/30 group-hover:to-rose-500/30',
    'Profits': 'from-green-500/20 to-teal-500/20 group-hover:from-green-500/30 group-hover:to-teal-500/30',
    'Blog': 'from-purple-500/20 to-fuchsia-500/20 group-hover:from-purple-500/30 group-hover:to-fuchsia-500/30',
    'Admin Audit': 'from-gray-500/20 to-slate-500/20 group-hover:from-gray-500/30 group-hover:to-slate-500/30',
    'Staff Team': 'from-blue-500/20 to-indigo-500/20 group-hover:from-blue-500/30 group-hover:to-indigo-500/30',
    'Support': 'from-brand-500/20 to-purple-500/20 group-hover:from-brand-500/30 group-hover:to-purple-500/30',
    'Settings': 'from-gray-500/20 to-zinc-500/20 group-hover:from-gray-500/30 group-hover:to-zinc-500/30',
  };
  return colorMap[name] || 'from-gray-500/20 to-slate-500/20 group-hover:from-gray-500/30 group-hover:to-slate-500/30';
};

export function SidebarMenu({
  items,
  menuType,
  isExpanded,
  isHovered,
  isMobileOpen,
}: SidebarMenuProps) {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState<{ type: string; index: number } | null>(null);
  const [subMenuHeight, setSubMenuHeight] = useState<Record<string, number>>({});
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback(
    (path: string) => {
      if (path === '/') return pathname === '/';
      return pathname.startsWith(path);
    },
    [pathname]
  );

  const handleSubmenuToggle = (index: number, type: string) => {
    if (openSubmenu?.type === type && openSubmenu?.index === index) {
      setOpenSubmenu(null);
    } else {
      setOpenSubmenu({ type, index });
    }
  };

  // Calculate submenu heights
  useEffect(() => {
    const heights: Record<string, number> = {};
    Object.entries(subMenuRefs.current).forEach(([key, ref]) => {
      if (ref) {
        heights[key] = ref.scrollHeight;
      }
    });
    setSubMenuHeight(heights);
  }, [items, isExpanded, isHovered, isMobileOpen]);

  return (
    <ul className="flex flex-col gap-4">
      {items.map((nav, index) => {
        const IconComponent = nav.icon;
        
        return (
          <li key={nav.name}>
            {nav.subItems ? (
              <button
                onClick={() => handleSubmenuToggle(index, menuType)}
                className={`menu-item group ${
                  openSubmenu?.type === menuType && openSubmenu?.index === index
                    ? 'menu-item-active'
                    : 'menu-item-inactive'
                } cursor-pointer ${
                  !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start'
                } transition-all duration-200 hover:scale-[1.02]`}
              >
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br ${getCategoryColor(nav.name)} transition-all duration-200 ${
                    openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? 'shadow-lg'
                      : ''
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                </span>
                {(isExpanded || isHovered || isMobileOpen) && (
                  <span className="menu-item-text">{nav.name}</span>
                )}
                {(isExpanded || isHovered || isMobileOpen) && (
                  <ChevronDown
                    className={`ml-auto w-5 h-5 transition-transform duration-200 ${
                      openSubmenu?.type === menuType && openSubmenu?.index === index
                        ? 'rotate-180 text-brand-500'
                        : ''
                    }`}
                  />
                )}
              </button>
            ) : (
              nav.path && (
                <Link
                  href={nav.path}
                  className={`menu-item group ${
                    isActive(nav.path) ? 'menu-item-active' : 'menu-item-inactive'
                  } transition-all duration-200 hover:scale-[1.02]`}
                >
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br ${getCategoryColor(nav.name)} transition-all duration-200 ${
                      isActive(nav.path) ? 'shadow-lg' : ''
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </span>
                  {(isExpanded || isHovered || isMobileOpen) && (
                    <span className="menu-item-text">{nav.name}</span>
                  )}
                </Link>
              )
            )}
            {nav.subItems && (isExpanded || isHovered || isMobileOpen) && (
              <div
                ref={(el) => {
                  subMenuRefs.current[`${menuType}-${index}`] = el;
                }}
                className="overflow-hidden transition-all duration-300"
                style={{
                  height:
                    openSubmenu?.type === menuType && openSubmenu?.index === index
                      ? `${subMenuHeight[`${menuType}-${index}`]}px`
                      : '0px',
                }}
              >
                <ul className="mt-2 space-y-1 ml-9">
                  {nav.subItems.map((subItem) => (
                    <li key={subItem.name}>
                      <Link
                        href={subItem.path}
                        className={`menu-dropdown-item ${
                          pathname === subItem.path
                            ? 'menu-dropdown-item-active'
                            : 'menu-dropdown-item-inactive'
                        }`}
                      >
                        {subItem.name}
                        <span className="flex items-center gap-1 ml-auto">
                          {subItem.new && (
                            <span
                              className={`ml-auto ${
                                pathname === subItem.path
                                  ? 'menu-dropdown-badge-active'
                                  : 'menu-dropdown-badge-inactive'
                              } menu-dropdown-badge`}
                            >
                              New
                            </span>
                          )}
                          {subItem.pro && (
                            <span
                              className={`ml-auto ${
                                pathname === subItem.path
                                  ? 'menu-dropdown-badge-active'
                                  : 'menu-dropdown-badge-inactive'
                              } menu-dropdown-badge`}
                            >
                              Pro
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
