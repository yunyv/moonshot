import { useState } from "react";

import { iconData, logoDataUri, navItems } from "../data/site";

type SiteHeaderProps = {
  onScrollToDownload: () => void;
};

export function SiteHeader({ onScrollToDownload }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  const handleNavClick = (action?: "download") => {
    if (action === "download") {
      onScrollToDownload();
    }
    setOpen(false);
  };

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <a className="site-logo" href="https://www.moonshot.cn/" target="_blank" rel="noreferrer">
          <img src={logoDataUri} alt="Moonshot AI" />
        </a>

        <div className="site-nav-menu">
          {navItems.map((item) =>
            item.action ? (
              <button
                key={item.label}
                className="site-nav-item"
                type="button"
                onClick={() => handleNavClick(item.action)}
              >
                {item.label}
              </button>
            ) : (
              <a
                key={item.label}
                className="site-nav-item"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            ),
          )}
        </div>

        <button
          className="site-nav-burger"
          type="button"
          aria-label="打开菜单"
          onClick={() => setOpen((current) => !current)}
        >
          <img src={iconData.menu} alt="" />
        </button>
      </div>

      <div className={`site-nav-drawer ${open ? "is-open" : ""}`}>
        {navItems.map((item) =>
          item.action ? (
            <button
              key={item.label}
              className="site-nav-drawer-item"
              type="button"
              onClick={() => handleNavClick(item.action)}
            >
              {item.label}
            </button>
          ) : (
            <a
              key={item.label}
              className="site-nav-drawer-item"
              href={item.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ),
        )}
      </div>
    </nav>
  );
}
