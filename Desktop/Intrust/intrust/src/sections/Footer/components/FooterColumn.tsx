export type FooterColumnProps = {
  ariaLabel: string;
  title: string;
  links: Array<{
    text: string;
    href: string;
    isLast?: boolean;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <nav
      aria-label={props.ariaLabel}
      className="box-border caret-transparent min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]"
    >
      <h4 className="text-[oklch(0.208_0.042_265.755)] text-sm font-semibold box-border caret-transparent leading-5">
        {props.title}
      </h4>
      <ul className="box-border caret-transparent list-none mt-3 pl-0">
        {props.links.map((link, index) => (
          <li
            key={index}
            className={
              link.isLast
                ? "box-border caret-transparent"
                : "box-border caret-transparent mb-2"
            }
          >
            <a
              href={link.href}
              className="text-[oklch(0.446_0.043_257.281)] text-sm box-border caret-transparent leading-5"
            >
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
