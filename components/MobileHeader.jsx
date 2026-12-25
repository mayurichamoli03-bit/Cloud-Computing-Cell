"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Share2, X } from "lucide-react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { navigationLinks, socialLinks } from "../config/siteLinks";
import "./MobileHeader.css";

const socialIcons = {
  facebook: FaFacebookF,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
};

function isRouteActive(pathname, href) {
  return href === pathname || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function MobileHeader() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ menu: null, path: pathname });
  const headerRef = useRef(null);
  const navButtonRef = useRef(null);
  const socialButtonRef = useRef(null);
  const navPanelRef = useRef(null);
  const socialPanelRef = useRef(null);
  const openedByKeyboardRef = useRef(false);

  const openMenu = menuState.path === pathname ? menuState.menu : null;
  const isNavOpen = openMenu === "nav";
  const isSocialOpen = openMenu === "social";

  function closeMenu({ restoreFocus = false, trigger = openMenu } = {}) {
    setMenuState({ menu: null, path: pathname });
    if (restoreFocus) {
      if (trigger === "nav") navButtonRef.current?.focus();
      if (trigger === "social") socialButtonRef.current?.focus();
    }
  }

  function toggleMenu(menu, event) {
    openedByKeyboardRef.current = event?.detail === 0;
    setMenuState((current) => {
      const currentOpen = current.path === pathname ? current.menu : null;
      return {
        menu: currentOpen === menu ? null : menu,
        path: pathname,
      };
    });
  }

  useEffect(() => {
    if (!openMenu) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (openedByKeyboardRef.current) {
      const targetPanel =
        openMenu === "nav" ? navPanelRef.current : socialPanelRef.current;
      const firstFocusable = targetPanel?.querySelector(
        "a[href], button:not([disabled])",
      );
      firstFocusable?.focus();
      openedByKeyboardRef.current = false;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuState({ menu: null, path: pathname });
        if (openMenu === "nav") navButtonRef.current?.focus();
        if (openMenu === "social") socialButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuState({ menu: null, path: pathname });
      }
    }

    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    function handleMediaChange(event) {
      if (event.matches) {
        setMenuState({ menu: null, path: pathname });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopMedia.addEventListener("change", handleMediaChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopMedia.removeEventListener("change", handleMediaChange);
    };
  }, [openMenu, pathname]);

  const activeLink =
    navigationLinks.find((link) => isRouteActive(pathname, link.href)) ||
    navigationLinks[0];

  return (
    <header className="mobile-header" ref={headerRef}>
      <div className="mobile-header-bar">
        <Link
          className="mobile-brand"
          href="/"
          aria-label="Cloud Computing Cell home"
          onClick={() => closeMenu()}
        >
          <Image
            className="mobile-brand-logo"
            src="/cloud-computing-cell-logo.png"
            alt="Cloud Computing Cell logo"
            width={868}
            height={768}
            priority
          />
          <span className="mobile-brand-copy">
            <span className="mobile-brand-name">Cloud Computing Cell</span>
            <span className="mobile-brand-tagline">Think Develop Deploy</span>
          </span>
        </Link>

        <div className="mobile-header-actions">
          <button
            ref={socialButtonRef}
            type="button"
            className={`mobile-icon-btn mobile-social-btn${isSocialOpen ? " is-open" : ""}`}
            aria-label={
              isSocialOpen ? "Close social media links" : "Open social media links"
            }
            aria-expanded={isSocialOpen}
            aria-controls="mobile-social-menu"
            onClick={(event) => toggleMenu("social", event)}
          >
            {isSocialOpen ? (
              <X size={20} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Share2 size={19} strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>

          <button
            ref={navButtonRef}
            type="button"
            className={`mobile-icon-btn mobile-menu-btn${isNavOpen ? " is-open" : ""}`}
            aria-label={
              isNavOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isNavOpen}
            aria-controls="mobile-nav-menu"
            onClick={(event) => toggleMenu("nav", event)}
          >
            {isNavOpen ? (
              <X size={22} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {openMenu && (
        <div
          className="mobile-menu-backdrop"
          aria-hidden="true"
          onClick={() => closeMenu()}
        />
      )}

      <nav
        ref={navPanelRef}
        id="mobile-nav-menu"
        className={`mobile-drawer mobile-nav-drawer${isNavOpen ? " is-open" : ""}`}
        aria-label="Mobile site navigation"
        hidden={!isNavOpen}
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-eyebrow">
            FLOOR {activeLink.floor} · {activeLink.label.toUpperCase()}
          </span>
          <span className="mobile-status-dot" aria-hidden="true" />
        </div>

        <ol className="mobile-nav-list">
          {navigationLinks.map(({ id, floor, label, href }) => {
            const isActive = isRouteActive(pathname, href);

            return (
              <li key={id} className="mobile-nav-item">
                <Link
                  href={href}
                  className={`mobile-nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => closeMenu()}
                >
                  <span className="mobile-floor-badge" aria-hidden="true">
                    {floor}
                  </span>
                  <span className="mobile-nav-label">{label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <nav
        ref={socialPanelRef}
        id="mobile-social-menu"
        className={`mobile-drawer mobile-social-drawer${isSocialOpen ? " is-open" : ""}`}
        aria-label="Mobile social media links"
        hidden={!isSocialOpen}
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-eyebrow">CONNECT WITH CCC</span>
          <span className="mobile-social-dot" aria-hidden="true" />
        </div>

        <ul className="mobile-social-list">
          {socialLinks.map(({ id, name, href }) => {
            const Icon = socialIcons[id];

            return (
              <li key={id} className="mobile-social-item">
                {href ? (
                  <a
                    className="mobile-social-link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${name} in a new tab`}
                    onClick={() => closeMenu()}
                  >
                    <span className="mobile-social-icon-wrap" aria-hidden="true">
                      <Icon focusable="false" />
                    </span>
                    <span className="mobile-social-name">{name}</span>
                  </a>
                ) : (
                  <span
                    className="mobile-social-link mobile-social-link-disabled"
                    role="img"
                    aria-label={`${name}, link not provided`}
                    title={`${name} link not provided`}
                  >
                    <span className="mobile-social-icon-wrap" aria-hidden="true">
                      <Icon focusable="false" />
                    </span>
                    <span className="mobile-social-name">
                      {name}
                      <span className="mobile-social-note">Link unavailable</span>
                    </span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
