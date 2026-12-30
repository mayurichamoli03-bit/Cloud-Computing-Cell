"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { DEFAULT_YEAR_ID, TEAM_YEARS } from "./data/teamData";
import TeamHeader from "./TeamHeader";
import YearNavigation from "./YearNavigation";
import TeamGrid from "./TeamGrid";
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
    <div className={styles.wrapper} data-team-wrapper="">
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
          data-year-theme={activeYear.id}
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
              {activeYear.batches.map((group, batchIndex) => (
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

                  <TeamGrid
                    members={group.members}
                    keyPrefix={group.batch}
                    batchLabel={group.batch}
                    onPreviewPhoto={handlePreviewPhoto}
                    autoRevealFirstRow={batchIndex === 0}
                  />
                </section>
              ))}
            </div>
          ) : hasMembers ? (
            <TeamGrid
              members={activeYear.members}
              keyPrefix={activeYear.id}
              batchLabel={batchShort}
              onPreviewPhoto={handlePreviewPhoto}
            />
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
        yearId={activeYear.id}
        onClose={handleClosePreview}
      />
    </div>
  );
}
