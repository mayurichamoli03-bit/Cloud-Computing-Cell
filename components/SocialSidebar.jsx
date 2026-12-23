"use client";

import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./SocialSidebar.css";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/ccc.akgec",
    Icon: FaFacebookF,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/cloud-computing-cell-akgec/",
    Icon: FaLinkedinIn,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ccc_akgec?igsh=YzljYTk1ODg3Zg%3D%3D",
    Icon: FaInstagram,
  },
  { name: "X / Twitter", Icon: FaXTwitter },
  {
    name: "GitHub",
    href: "https://github.com/cccAKGEC/CCC-Website",
    Icon: FaGithub,
  },
];

export default function SocialSidebar() {
  return (
    <aside className="social-sidebar" aria-label="Social media">
      <nav className="social-sidebar-nav" aria-label="Social media links">
        <ul className="social-sidebar-list">
          {socialLinks.map(({ name, href, Icon }) => (
            <li key={name}>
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
          ))}
        </ul>
      </nav>
    </aside>
  );
}
