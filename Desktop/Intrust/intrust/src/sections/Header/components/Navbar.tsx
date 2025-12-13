// sections/Header/components/Navbar.tsx
import { NavbarBrand } from "@/sections/Header/components/NavbarBrand";
import { DesktopNav } from "@/sections/Header/components/DesktopNav";
import { DesktopActions } from "@/sections/Header/components/DesktopActions";
import { MobileMenuButton } from "@/sections/Header/components/MobileMenuButton";

type NavbarProps = {
  onMenuClick: () => void;
};

export const Navbar = ({ onMenuClick }: NavbarProps) => {
  return (
    <header className="text-white bg-indigo-600 box-border">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto px-4 py-3 md:px-8">
        <NavbarBrand />
        <DesktopNav />
        <DesktopActions />
        <MobileMenuButton onClick={onMenuClick} />
      </div>
    </header>
  );
};