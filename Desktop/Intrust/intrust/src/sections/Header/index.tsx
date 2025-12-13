"use client";

import { useState } from "react";
import { Navbar } from "@/sections/Header/components/Navbar";
import { SidebarDrawer } from "@/sections/Header/components/MobileMenu"; // Renamed for clarity if you prefer, or keep MobileMenu

export const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="bg-white box-border">
      <div className="shadow-sm m-4 rounded-xl overflow-hidden">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
        
        {/* The Sidebar Drawer Component */}
        <SidebarDrawer 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />
      </div>
    </div>
  );
};