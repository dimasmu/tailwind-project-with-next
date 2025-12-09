'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { CgGames } from "react-icons/cg";
import { PiMathOperations } from "react-icons/pi";

interface SidebarItem {
  id: string;
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: SidebarItem[];
  isActive?: boolean;
  isDisabled?: boolean;
}

interface SiderbarProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
}

const sidebarItems: SidebarItem[] = [
  {
    id: 'games',
    label: 'Games',
    href: '/games',
    icon: CgGames
  },
  {
    id: 'lessons',
    label: 'Lessons',
    badge: 'new',
    children: [
      { id: 'math', label: 'Math', href: '/lessons/math', icon: PiMathOperations },
    ]
  }
]

export default function Home() {
  return (
    <div></div>
  );
}
