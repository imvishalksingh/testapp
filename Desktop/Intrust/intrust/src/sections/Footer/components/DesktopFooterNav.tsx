import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const DesktopFooterNav = () => {
  return (
    <div className="box-border caret-transparent gap-x-6 hidden grid-cols-none min-h-0 min-w-0 gap-y-6 md:grid md:grid-cols-[repeat(6,minmax(0px,1fr))] md:min-h-[auto] md:min-w-[auto]">
      <FooterColumn
        ariaLabel="Business Solutions"
        title="Business Solutions"
        links={[
          { text: "Payment Gateway", href: "#" },
          { text: "E‑commerce PG", href: "#" },
          { text: "UPI Payment Gateway", href: "#" },
          { text: "Cashier (Pay in One)", href: "#" },
          { text: "Expense Checkout", href: "#" },
          { text: "Paylink / SMS", href: "#" },
          { text: "Offline Retailer", href: "#" },
          { text: "Advertise on Platform", href: "#" },
          { text: "Smart Speaker", href: "#" },
          { text: "POS Machine", href: "#" },
          { text: "Payment Links", href: "#", isLast: true },
        ]}
      />
      <FooterColumn
        ariaLabel="Insurance"
        title="Insurance"
        links={[
          { text: "Motor Insurance", href: "#" },
          { text: "Car Insurance", href: "#" },
          { text: "Bike Insurance", href: "#" },
          { text: "Accident Insurance", href: "#" },
          { text: "Group/Employee Policy", href: "#" },
          { text: "Health Insurance", href: "#" },
          { text: "Term Life Insurance", href: "#" },
          { text: "Device/Accidental", href: "#" },
          { text: "Travel Insurance", href: "#" },
          { text: "International Travel", href: "#", isLast: true },
        ]}
      />
      <FooterColumn
        ariaLabel="Investments"
        title="Investments"
        links={[
          { text: "24K Gold", href: "#" },
          { text: "Liquid Funds", href: "#" },
          { text: "Tax Saving Funds", href: "#" },
          { text: "Debt Funds", href: "#" },
          { text: "Equity Funds", href: "#" },
          { text: "Hybrid Funds", href: "#", isLast: true },
        ]}
      />
      <FooterColumn
        ariaLabel="General"
        title="General"
        links={[
          { text: "About Us", href: "#" },
          { text: "Careers", href: "#" },
          { text: "Contact Us", href: "#" },
          { text: "Press", href: "#" },
          { text: "Pricing", href: "#" },
          { text: "Merchant Partners", href: "#" },
          { text: "Tech Blog", href: "#" },
          { text: "PayPulse", href: "#", isLast: true },
        ]}
      />
      <FooterColumn
        ariaLabel="Legal"
        title="Legal"
        links={[
          { text: "Terms & Conditions", href: "#" },
          { text: "Privacy Policy", href: "#" },
          { text: "Grievance Policy", href: "#" },
          { text: "How to Pay", href: "#" },
          { text: "E‑Waste Policy", href: "#" },
          { text: "Trust & Safety", href: "#" },
          { text: "Global Anti‑Corruption", href: "#", isLast: true },
        ]}
      />
      <FooterColumn
        ariaLabel="Intrust Group"
        title="Intrust Group"
        links={[
          { text: "India App Store", href: "#" },
          { text: "Share Market", href: "#" },
          { text: "Invest", href: "#" },
          { text: "Loans", href: "#" },
          { text: "Credit Score", href: "#", isLast: true },
        ]}
      />
    </div>
  );
};
