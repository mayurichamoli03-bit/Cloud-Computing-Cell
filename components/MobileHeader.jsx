"use client";

import Image from "next/image";
import Link from "next/link";
import FooterBackdrop from "./FooterBackdrop";
import "./MobileHeader.css";

export default function MobileHeader({
  isOpen = false,
  onToggle,
  onClose,
  buttonRef,
}) {
  return (
    <header className="mobile-header">
      <div className="mobile-header-bar">
        <FooterBackdrop className="mobile-header-backdrop" />
        <Link
          className="mobile-brand"
          href="/"
          aria-label="Cloud Computing Cell home"
          onClick={() => onClose?.()}
        >
          <Image
            className="mobile-brand-logo"
            src="/cloud-computing-cell-logo.webp"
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

        <button
          ref={buttonRef}
          type="button"
          className={`mobile-menu-btn${isOpen ? " is-open" : ""}`}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="elevator-sidebar"
          onClick={(event) => onToggle?.(event)}
        >
          <span className="mobile-hamburger-box" aria-hidden="true">
            <span className="mobile-hamburger-line" />
            <span className="mobile-hamburger-line" />
            <span className="mobile-hamburger-line" />
          </span>
        </button>
      </div>
    </header>
  );
}
