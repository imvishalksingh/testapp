export const FeatureImage = () => {
  return (
    <div className="relative box-border caret-transparent">
      <div className="absolute bg-teal-100 box-border caret-transparent h-64 w-64 -z-10 rounded-[3.35544e+07px] left-2/4 top-2/4 md:h-72 md:w-72"></div>
      <div className="absolute bg-violet-200 box-border caret-transparent h-6 w-6 -z-10 rounded-[3.35544e+07px] right-6 top-6"></div>
      <div className="absolute bg-purple-200 box-border caret-transparent h-8 w-8 -z-10 rounded-[3.35544e+07px] left-4 bottom-6"></div>
      <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.05)_0px_0px_0px_1px,rgba(0,0,0,0.1)_0px_20px_25px_-5px,rgba(0,0,0,0.1)_0px_8px_10px_-6px] box-border caret-transparent w-[230px] overflow-hidden mx-auto rounded-[22px] md:w-[300px]">
        <div className="bg-indigo-600 box-border caret-transparent h-10 w-full"></div>
        <img
          alt="Intrust app"
          src="https://c.animaapp.com/mj31dimu5mHIBq/assets/mobile.jpg"
          className="aspect-[auto_600_/_1200] box-border caret-transparent h-[420px] max-w-full object-cover w-full md:h-[480px]"
        />
      </div>
    </div>
  );
};
