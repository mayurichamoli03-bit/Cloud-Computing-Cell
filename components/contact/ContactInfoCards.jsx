"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO } from "./contactConfig";
import styles from "./Contact.module.css";

const CONTACT_CARDS = [
  {
    id: "phone",
    title: "Phone",
    value: CONTACT_INFO.phone,
    subtext: "Direct society helpline",
    href: CONTACT_INFO.phoneHref,
    copyValue: CONTACT_INFO.phone,
    Icon: Phone,
    external: false,
  },
  {
    id: "address",
    title: "Address",
    value: CONTACT_INFO.address,
    subtext: CONTACT_INFO.addressSubtext,
    href: CONTACT_INFO.mapHref,
    copyValue: `${CONTACT_INFO.address}, ${CONTACT_INFO.addressSubtext}`,
    Icon: MapPin,
    external: true,
  },
  {
    id: "email",
    title: "E-mail",
    value: CONTACT_INFO.email,
    subtext: "Official college inbox",
    href: CONTACT_INFO.emailHref,
    copyValue: CONTACT_INFO.email,
    Icon: Mail,
    external: false,
  },
];

export default function ContactInfoCards() {
  const [copiedId, setCopiedId] = useState(null);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  async function handleCopy(id, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <section className={styles.infoGrid} aria-label="Contact details">
      {CONTACT_CARDS.map(
        ({ id, title, value, subtext, href, copyValue, Icon, external }) => {
          const isCopied = copiedId === id;

          return (
            <article key={id} className={styles.infoCard}>
              <div className={styles.infoCardTop}>
                <span className={styles.infoIconWrap} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>

                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={() => handleCopy(id, copyValue)}
                  aria-label={`Copy ${title}: ${copyValue}`}
                  title={isCopied ? "Copied" : `Copy ${title}`}
                >
                  {isCopied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <h2 className={styles.infoTitle}>{title}</h2>

              <a
                className={styles.infoValueLink}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {value}
              </a>

              <p className={styles.infoSubtext}>{subtext}</p>
            </article>
          );
        },
      )}
    </section>
  );
}
