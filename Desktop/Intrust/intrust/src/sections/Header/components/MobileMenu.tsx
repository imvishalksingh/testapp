import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { NavbarBrand } from "./NavbarBrand"; 

type SidebarDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const SidebarDrawer = ({ isOpen, onClose }: SidebarDrawerProps) => {
  const location = useLocation(); // Gets the current URL path

  // Prevent background scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 transform transition-all duration-300 ease-in-out ${
        isOpen ? "visible" : "invisible"
      }`}
    >
      {/* Dark Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Sliding Drawer Panel */}
      <div
        className={`absolute top-0 left-0 h-full w-[280px] bg-white shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b bg-indigo-600 text-white">
          <div className="scale-90 origin-left">
            <NavbarBrand />
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex flex-col h-full overflow-y-auto pb-20">
          <nav className="flex flex-col p-4 space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Menu
            </p>
            {/* Navigation Links with auto-closing */}
            <MobileLink 
              to="/" 
              isActive={location.pathname === "/"} 
              onClick={onClose}
            >
              Home
            </MobileLink>
            <MobileLink 
              to="/about" 
              isActive={location.pathname === "/about"} 
              onClick={onClose}
            >
              About
            </MobileLink>
            <MobileLink 
              to="/services" 
              isActive={location.pathname === "/services"} 
              onClick={onClose}
            >
              Services
            </MobileLink>
            <MobileLink 
              to="/nfc" 
              isActive={location.pathname === "/nfc"} 
              onClick={onClose}
            >
              NFC Cards
            </MobileLink>
            <MobileLink 
              to="/contact-us" 
              isActive={location.pathname === "/contact-us"} 
              onClick={onClose}
            >
              Contact
            </MobileLink>
          </nav>

          {/* Divider */}
          <div className="h-px bg-gray-100 mx-4 my-2" />

          {/* Action Buttons */}
          <div className="p-4 flex flex-col gap-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Account
            </p>
            <Link
              to="/login"
              onClick={onClose}
              className="w-full text-center py-2.5 rounded-lg border border-indigo-100 text-indigo-600 font-medium hover:bg-indigo-50"
            >
              Login / Register
            </Link>
            <Link
              to="/consultation"
              onClick={onClose}
              className="w-full text-center py-2.5 rounded-lg bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-700"
            >
              Get Consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Component: Handles styling and click events
const MobileLink = ({
  to,
  children,
  isActive,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  isActive?: boolean;
  onClick: () => void;
}) => (
  <Link
    to={to}
    onClick={onClick}
    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-indigo-50 text-indigo-700"
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
    }`}
  >
    {children}
  </Link>
);