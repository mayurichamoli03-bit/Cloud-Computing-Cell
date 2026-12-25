"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { DEFAULT_YEAR_ID, TEAM_YEARS } from "./data/teamData";
import TeamHeader from "./TeamHeader";
import YearNavigation from "./YearNavigation";
import HangingMemberCard from "./HangingMemberCard";
import PhotoLightbox from "./PhotoLightbox";
import styles from "./Team.module.css";

export default function TeamShowcase() {
  const [activeYearId, setActiveYearId] = useState(DEFAULT_YEAR_ID);
  const [preview, setPreview] = useState(null);

  const activeYear =
    TEAM_YEARS.find((group) => group.id === activeYearId) || TEAM_YEARS[0];

  function handlePreviewPhoto(member, batchLabel) {
    setPreview({ member, batchLabel });
  }

  function handleClosePreview() {
    setPreview(null);
  }

  const hasBatches =
    Array.isArray(activeYear.batches) && activeYear.batches.length > 0;
  const hasMembers = activeYear.members.length > 0;
  const batchShort =
    activeYear.showBatchPill === false
      ? ""
      : activeYear.batch.replace("Batch ", "");

  return (
    <div className={styles.wrapper}>
      <div className={styles.networkBackdrop} aria-hidden="true" />
      <div className={styles.ambientWash} aria-hidden="true" />

      <main className={styles.main}>
        <TeamHeader />

        <YearNavigation
          years={TEAM_YEARS}
          activeYearId={activeYear.id}
          onSelectYear={setActiveYearId}
        />

        <section
          key={activeYear.id}
          id={`panel-${activeYear.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeYear.id}`}
          className={styles.panel}
        >
          <div className={styles.batchHeader}>
            {activeYear.showBatchPill !== false && (
              <span className={styles.batchPill}>{activeYear.batch}</span>
            )}
            <h2 className={styles.batchTitle}>{activeYear.heading}</h2>
            <p className={styles.batchDescription}>{activeYear.description}</p>
          </div>

          {hasBatches ? (
            <div className={styles.alumniGroups}>
              {activeYear.batches.map((group) => (
                <section
                  key={group.batch}
                  className={styles.alumniBatchSection}
                  aria-label={group.batch}
                >
                  <div className={styles.subBatchHeader}>
                    <span className={styles.subBatchLine} aria-hidden="true" />
                    <h3 className={styles.subBatchTitle}>{group.batch}</h3>
                    <span className={styles.subBatchCount}>
                      {group.members.length}
                    </span>
                    <span className={styles.subBatchLine} aria-hidden="true" />
                  </div>

                  <div className={styles.galleryStage}>
                    <div className={styles.suspensionRail} aria-hidden="true" />
                    <div className={styles.teamGrid}>
                      {group.members.map((member, index) => (
                        <HangingMemberCard
                          key={`${group.batch}-${member.name}`}
                          member={member}
                          index={index}
                          batchLabel={group.batch}
                          onPreviewPhoto={handlePreviewPhoto}
                        />
                      ))}
                    </div>
                  </div>
                </section>
              ))}
            </div>
          ) : hasMembers ? (
            <div className={styles.galleryStage}>
              <div className={styles.suspensionRail} aria-hidden="true" />
              <div className={styles.teamGrid}>
                {activeYear.members.map((member, index) => (
                  <HangingMemberCard
                    key={`${activeYear.id}-${member.name}`}
                    member={member}
                    index={index}
                    batchLabel={batchShort}
                    onPreviewPhoto={handlePreviewPhoto}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyCard}>
                <div className={styles.emptyIconWrap} aria-hidden="true">
                  <Users size={26} strokeWidth={1.6} />
                </div>
                <h3 className={styles.emptyTitle}>
                  {activeYear.label} Roster Coming Soon
                </h3>
                <p className={styles.emptyText}>
                  Profiles for this batch are being curated and will be added
                  shortly.
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      <PhotoLightbox
        member={preview?.member || null}
        batchLabel={preview?.batchLabel || ""}
        onClose={handleClosePreview}
      />
    </div>
  );
}
