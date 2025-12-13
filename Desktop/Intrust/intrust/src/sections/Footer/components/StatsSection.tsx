export const StatsSection = () => {
  return (
    <section className="text-white bg-indigo-600 box-border caret-transparent">
      <div className="box-border caret-transparent max-w-screen-xl mx-auto px-4 py-8 md:px-8 md:py-12">
        <div className="box-border caret-transparent gap-x-6 grid grid-cols-none gap-y-6 md:grid-cols-[repeat(3,minmax(0px,1fr))]">
          <div className="box-border caret-transparent text-center md:text-left">
            <p className="text-[oklab(0.999994_0.0000455678_0.0000200868_/_0.85)] text-xs box-border caret-transparent leading-4 text-center md:text-left">
              Trusted by over
            </p>
            <p className="text-3xl font-semibold box-border caret-transparent leading-[37.5px] text-center md:text-4xl md:leading-[45px] md:text-left">
              5,00,000
            </p>
            <p className="text-[oklab(0.999994_0.0000455678_0.0000200868_/_0.85)] text-xs box-border caret-transparent leading-4 text-center md:text-left">
              Registered Users
            </p>
          </div>
          <div className="box-border caret-transparent text-center md:text-left">
            <p className="text-[oklab(0.999994_0.0000455678_0.0000200868_/_0.85)] text-xs box-border caret-transparent leading-4 text-center md:text-left">
              Accepted all over
            </p>
            <p className="text-3xl font-semibold box-border caret-transparent leading-[37.5px] text-center md:text-4xl md:leading-[45px] md:text-left">
              India
            </p>
            <p className="text-[oklab(0.999994_0.0000455678_0.0000200868_/_0.85)] text-xs box-border caret-transparent leading-4 text-center md:text-left">
              Nationwide
            </p>
          </div>
          <div className="box-border caret-transparent text-center md:text-left">
            <p className="text-[oklab(0.999994_0.0000455678_0.0000200868_/_0.85)] text-xs box-border caret-transparent leading-4 text-center md:text-left">
              Accepted at
            </p>
            <p className="text-3xl font-semibold box-border caret-transparent leading-[37.5px] text-center md:text-4xl md:leading-[45px] md:text-left">
              2,00,000
            </p>
            <p className="text-[oklab(0.999994_0.0000455678_0.0000200868_/_0.85)] text-xs box-border caret-transparent leading-4 text-center md:text-left">
              Stores
            </p>
          </div>
        </div>
        <div className="[align-items:normal] box-border caret-transparent gap-x-1 flex flex-col justify-normal gap-y-1 mt-8 md:items-center md:flex-row md:justify-evenly">
          <h3 className="text-base font-medium box-border caret-transparent leading-6 md:text-lg md:leading-7">
            Get the latest data trends and insights on Intrust Financial
          </h3>
          <a
            href="/contact-us"
            className="text-indigo-600 text-sm font-medium items-center bg-white box-border caret-transparent flex leading-5 px-5 py-2 rounded-[3.35544e+07px]"
          >
            Explore Now
          </a>
        </div>
      </div>
      <div className="bg-indigo-600 box-border caret-transparent h-16 overflow-hidden border-t border-solid border-[oklab(0.999994_0.0000455678_0.0000200868_/_0.2)] md:h-40">
        <img
          alt="City skyline"
          src="https://c.animaapp.com/mj31dimu5mHIBq/assets/skyline1.png"
          className="box-border caret-transparent h-full max-w-full w-full"
        />
      </div>
    </section>
  );
};
