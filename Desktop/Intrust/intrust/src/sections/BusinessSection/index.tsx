export const BusinessSection = () => {
  return (
    <div className="box-border caret-transparent gap-x-10 grid grid-cols-none gap-y-10 mt-10 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
      <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.05)_0px_0px_0px_1px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border caret-transparent overflow-hidden rounded-2xl">
        <div className="box-border caret-transparent p-5 md:p-6">
          <img
            alt="For Business"
            src="https://c.animaapp.com/mj31dimu5mHIBq/assets/trustimg.png"
            className="box-border caret-transparent max-w-full object-contain w-full"
          />
        </div>
      </div>
      <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,oklab(0_0_0_/_0.05)_0px_0px_0px_1px,rgba(0,0,0,0.1)_0px_1px_3px_0px,rgba(0,0,0,0.1)_0px_1px_2px_-1px] box-border caret-transparent overflow-hidden rounded-2xl">
        <div className="box-border caret-transparent p-5 md:p-6">
          <p className="text-indigo-900 text-base font-semibold box-border caret-transparent leading-6 md:text-lg md:leading-7">
            For Business
          </p>
          <ul className="box-border caret-transparent list-none mt-4 pl-0">
            <li className="box-border caret-transparent border-b border-solid border-[oklch(0.929_0.013_255.508)]">
              <a
                href="/cashier"
                className="text-[oklch(0.372_0.044_257.287)] text-sm items-center box-border caret-transparent flex justify-between leading-5 py-3 md:text-base md:leading-6"
              >
                <span className="text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  Pay in One (Cashier)
                </span>
                <span className="text-[oklch(0.704_0.04_256.788)] text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  →
                </span>
              </a>
            </li>
            <li className="box-border caret-transparent border-b border-solid border-[oklch(0.929_0.013_255.508)]">
              <a
                href="/pg"
                className="text-[oklch(0.372_0.044_257.287)] text-sm items-center box-border caret-transparent flex justify-between leading-5 py-3 md:text-base md:leading-6"
              >
                <span className="text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  PG for E‑commerce
                </span>
                <span className="text-[oklch(0.704_0.04_256.788)] text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  →
                </span>
              </a>
            </li>
            <li className="box-border caret-transparent border-b border-solid border-[oklch(0.929_0.013_255.508)]">
              <a
                href="/upi-gateway"
                className="text-[oklch(0.372_0.044_257.287)] text-sm items-center box-border caret-transparent flex justify-between leading-5 py-3 md:text-base md:leading-6"
              >
                <span className="text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  UPI Payment Gateway
                </span>
                <span className="text-[oklch(0.704_0.04_256.788)] text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  →
                </span>
              </a>
            </li>
            <li className="box-border caret-transparent border-b border-solid border-[oklch(0.929_0.013_255.508)]">
              <a
                href="/payouts"
                className="text-[oklch(0.372_0.044_257.287)] text-sm items-center box-border caret-transparent flex justify-between leading-5 py-3 md:text-base md:leading-6"
              >
                <span className="text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  Payouts &amp; Reconcile
                </span>
                <span className="text-[oklch(0.704_0.04_256.788)] text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  →
                </span>
              </a>
            </li>
            <li className="box-border caret-transparent border-b border-solid border-[oklch(0.929_0.013_255.508)]">
              <a
                href="/paylinks"
                className="text-[oklch(0.372_0.044_257.287)] text-sm items-center box-border caret-transparent flex justify-between leading-5 py-3 md:text-base md:leading-6"
              >
                <span className="text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  Invoice Payment Links
                </span>
                <span className="text-[oklch(0.704_0.04_256.788)] text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  →
                </span>
              </a>
            </li>
            <li className="box-border caret-transparent">
              <a
                href="/business"
                className="text-[oklch(0.372_0.044_257.287)] text-sm items-center box-border caret-transparent flex justify-between leading-5 py-3 md:text-base md:leading-6"
              >
                <span className="text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  More for business →
                </span>
                <span className="text-[oklch(0.704_0.04_256.788)] text-sm box-border caret-transparent block leading-5 md:text-base md:leading-6">
                  →
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
