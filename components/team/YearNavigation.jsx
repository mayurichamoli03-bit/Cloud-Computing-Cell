"use client";

import { getYearMemberCount } from "./data/teamData";
import styles from "./Team.module.css";

export default function YearNavigation({ years, activeYearId, onSelectYear }) {
  return (
    <nav className={styles.yearNav} aria-label="Team batch year">
      <div className={styles.yearTabs} role="tablist" aria-label="Select year">
        {years.map((year) => {
          const isActive = year.id === activeYearId;
          const count = getYearMemberCount(year);

          return (
            <button
              key={year.id}
              id={`tab-${year.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${year.id}`}
              className={`${styles.yearTab}${isActive ? ` ${styles.yearTabActive}` : ""}`}
              onClick={() => onSelectYear(year.id)}
            >
              <span className={styles.yearTabLabel}>{year.label}</span>
              {count > 0 && (
                <span
                  className={styles.yearTabCount}
                  aria-label={`${count} members`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
