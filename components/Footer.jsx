import Image from "next/image";
import Link from "next/link";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  footerNavigationIds,
  footerSocialIds,
  navigationLinks,
  socialLinks,
} from "../config/siteLinks";
import FooterBackdrop from "./FooterBackdrop";
import MovingFooterTitle from "./MovingFooterTitle";
import "./Footer.css";

const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  x: FaXTwitter,
};

const footerNavigation = footerNavigationIds.map((id) =>
  navigationLinks.find((link) => link.id === id),
);
const footerSocial = footerSocialIds.map((id) =>
  socialLinks.find((link) => link.id === id),
);

export default function Footer() {
  return (
    <footer className="site-footer">
      <FooterBackdrop />
      <div className="footer-content">
        <div className="footer-columns">
          <section className="footer-about" aria-labelledby="footer-brand">
            <div className="footer-brand-lockup">
              <Image
                className="footer-logo"
                src="/cloud-computing-cell-logo.webp"
                alt="Cloud Computing Cell logo"
                width={868}
                height={768}
              />
              <h2 id="footer-brand">Cloud Computing Cell</h2>
            </div>
            <p>
              A student-led society at AKGEC exploring cloud computing,
              technology and collaboration.
            </p>
          </section>

          <nav className="footer-navigation" aria-label="Quick links">
            <h2>Quick Links</h2>
            <ul>
              {footerNavigation.map(({ id, label, href }) => (
                <li key={id}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-social" aria-label="Follow us">
            <h2>Follow Us</h2>
            <ul>
              {footerSocial.map(({ id, name, href }) => {
                const Icon = socialIcons[id];

                return (
                  <li key={id}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow Cloud Computing Cell on ${name} (opens in a new tab)`}
                      >
                        <Icon aria-hidden="true" focusable="false" />
                        <span>
                          {name === "X / Twitter" ? "Twitter/X" : name}
                        </span>
                      </a>
                    ) : (
                      <span
                        className="footer-social-unavailable"
                        role="img"
                        aria-label={`${name} link not provided`}
                        title={`${name} link not provided`}
                      >
                        <Icon aria-hidden="true" focusable="false" />
                        <span>Twitter/X</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="footer-title-wrap">
          <MovingFooterTitle />
        </div>

        <div className="footer-bottom">
          <span>Since 2019</span>
          <span>© Cloud Computing Cell, AKGEC</span>
        </div>
      </div>
    </footer>
  );
}
