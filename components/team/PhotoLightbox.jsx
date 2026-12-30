"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { getMemberInitials } from "./data/teamData";
import styles from "./Team.module.css";

export default function PhotoLightbox({
  member,
  batchLabel,
  yearId,
  onClose,
}) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!member) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [member, onClose]);

  if (!member) return null;

  const hasPhoto = Boolean(member.profile) && !member.imageFailed;
  const initials = getMemberInitials(member.name);

  return (
    <div
      className={styles.lightboxBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`${member.name} photograph preview`}
      onClick={onClose}
    >
      <div
        className={styles.lightboxDialog}
        data-year-theme={yearId}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.lightboxClose}
          aria-label="Close photograph preview"
          onClick={onClose}
        >
          <X size={18} strokeWidth={2.2} aria-hidden="true" />
        </button>

        <div className={styles.lightboxMedia}>
          {hasPhoto ? (
            <Image
              src={member.profile}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 92vw, 520px"
              unoptimized
              className={styles.lightboxImg}
              style={{
                objectPosition: member.imagePosition || "50% 20%",
              }}
            />
          ) : (
            <div className={styles.lightboxFallback} aria-hidden="true">
              <span>{initials}</span>
              <small>Photo pending upload</small>
            </div>
          )}
        </div>

        <div className={styles.lightboxCaption}>
          <h3 className={styles.lightboxName}>{member.name}</h3>
          <p className={styles.lightboxMeta}>
            <span>{member.domain}</span>
            {batchLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{batchLabel}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
