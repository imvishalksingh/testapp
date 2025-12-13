export type ServiceCardProps = {
  title: string;
  imageUrl: string;
  imageAlt: string;
  onButtonClick?: () => void;
};

export const ServiceCard = (props: ServiceCardProps) => {
  return (
    <div className="box-border caret-transparent">
      <div className="items-center backdrop-blur-[1px] bg-[oklab(0.999994_0.0000455678_0.0000200868_/_0.75)] shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.05)_0px_0px_0px_1px,rgba(0,0,0,0.03)_0px_1px_0px_0px] box-border caret-transparent flex flex-col justify-between text-center px-4 py-5 rounded-xl md:px-6 md:py-7">
        <div className="items-center bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.1)_0px_0px_0px_1px,rgba(0,0,0,0)_0px_0px_0px_0px] box-border caret-transparent flex h-14 justify-center w-14 rounded-[3.35544e+07px] md:h-16 md:w-16">
          <img
            alt={props.imageAlt}
            src={props.imageUrl}
            className="box-border caret-transparent h-7 max-w-full object-contain w-7 md:h-9 md:w-9"
          />
        </div>
        <p className="text-[oklch(0.208_0.042_265.755)] text-sm font-medium box-border caret-transparent leading-5 mt-2.5 md:text-base md:leading-6 md:mt-4">
          {props.title}
        </p>
        <button
          type="button"
          aria-label={`Open ${props.title}`}
          className="text-[oklch(0.446_0.043_257.281)] items-center bg-transparent caret-transparent flex h-9 justify-center w-9 border mt-3 p-0 rounded-[3.35544e+07px] border-solid border-[oklch(0.929_0.013_255.508)] md:mt-4"
          onClick={props.onButtonClick}
        >
          →
        </button>
      </div>
    </div>
  );
};
