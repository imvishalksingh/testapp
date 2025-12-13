// sections/Header/components/MobileMenuButton.tsx
type MobileMenuButtonProps = {
  onClick: () => void;
};

export const MobileMenuButton = ({ onClick }: MobileMenuButtonProps) => {
  return (
    <div className="block md:hidden">
      <button
        onClick={onClick}
        aria-label="Open menu"
        className="text-sm items-center bg-white/10 hover:bg-white/20 transition-colors inline-flex leading-5 text-center px-3 py-2 rounded-md"
      >
        Menu
      </button>
    </div>
  );
};