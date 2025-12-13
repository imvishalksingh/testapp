export const DesktopActions = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-3 hidden min-h-0 min-w-0 gap-y-3 md:flex md:min-h-[auto] md:min-w-[auto]">
      <a
        href="/login"
        className="text-xs box-border caret-transparent inline leading-5 min-h-0 min-w-0 md:block md:min-h-[auto] md:min-w-[auto]"
      >
        Login/
        <span className="box-border caret-transparent block -mt-1">
          Register
        </span>
      </a>
      <a
        href="/contact-us"
        className="text-sm font-medium items-center bg-blue-500 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border caret-transparent inline-flex leading-5 min-h-0 min-w-0 px-4 py-2 rounded-md md:flex md:min-h-[auto] md:min-w-[auto]"
      >
        Get Consultation
      </a>
    </div>
  );
};
