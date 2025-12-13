import { Link, useLocation } from "react-router-dom";

export const DesktopNav = () => {
  const location = useLocation();

  return (
    <div className="items-center box-border caret-transparent hidden basis-[0%] grow justify-center min-h-0 min-w-0 md:flex md:min-h-[auto] md:min-w-[auto]">
      <nav className="items-center box-border caret-transparent gap-x-3 flex min-h-0 min-w-0 gap-y-3 md:min-h-[auto] md:min-w-[auto]">
        <NavLink to="/" currentPath={location.pathname}>
          Home
        </NavLink>
        <NavLink to="/about" currentPath={location.pathname}>
          About
        </NavLink>
        <NavLink to="/services" currentPath={location.pathname}>
          Services
        </NavLink>
        <NavLink to="/contact-us" currentPath={location.pathname}>
          Contact
        </NavLink>
        <NavLink to="/nfc" currentPath={location.pathname}>
          NFC
        </NavLink>
      </nav>
    </div>
  );
};

// Helper Component to handle active state styling
const NavLink = ({ 
  to, 
  children, 
  currentPath 
}: { 
  to: string; 
  children: React.ReactNode; 
  currentPath: string; 
}) => {
  // Check if this link is the current active one
  const isActive = currentPath === to;

  // The long style string for the "Active" state (from your original code)
  const activeStyles = 
    "bg-[oklab(0.999994_0.0000455678_0.0000200868_/_0.2)] shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(255,255,255,0.15)_0px_0px_0px_1px_inset]";
  
  // Styles for inactive links (hover effect only)
  const inactiveStyles = "hover:bg-white/10";

  return (
    <Link
      to={to}
      className={`text-sm box-border caret-transparent block leading-5 min-h-0 min-w-0 px-5 py-2.5 rounded-md md:min-h-[auto] md:min-w-[auto] transition-colors ${
        isActive ? activeStyles : inactiveStyles
      }`}
    >
      {children}
    </Link>
  );
};