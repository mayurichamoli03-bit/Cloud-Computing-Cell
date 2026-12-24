"use client";

import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { socialLinks } from "../config/siteLinks";
import "./SocialSidebar.css";

const socialIcons = {
  facebook: FaFacebookF,
  github: FaGithub,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  x: FaXTwitter,
};

export default function SocialSidebar() {
  return (
    <aside className="social-sidebar" aria-label="Social media">
      <nav className="social-sidebar-nav" aria-label="Social media links">
        <ul className="social-sidebar-list">
          {socialLinks.map(({ id, name, href }) => {
            const Icon = socialIcons[id];

            return (
              <li key={id}>
                {href ? (
                  <a
                    className="social-sidebar-link"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${name} in a new tab`}
                    title={name}
                  >
                    <Icon aria-hidden="true" focusable="false" />
                  </a>
                ) : (
                  <span
                    className="social-sidebar-link social-sidebar-link-disabled"
                    role="img"
                    aria-label="X / Twitter, link not provided"
                    title="X / Twitter link not provided"
                  >
                    <Icon aria-hidden="true" focusable="false" />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
