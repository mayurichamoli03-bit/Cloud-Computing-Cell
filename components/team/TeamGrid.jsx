"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HangingMemberCard from "./HangingMemberCard";
import styles from "./Team.module.css";

function getColumnCountFromWidth(width) {
  if (!width || width <= 0) return 4;
  if (width <= 440) return 1;
  if (width <= 720) return 2;
  if (width <= 980) return 3;
  return 4;
}

function getContainerElement(node) {
  if (!node) return null;
  return node.closest("[data-team-wrapper]") || node;
}

export default function TeamGrid({
  members,
  keyPrefix,
  batchLabel,
  onPreviewPhoto,
  autoRevealFirstRow = true,
}) {
  const stageRef = useRef(null);
  const rowElementsRef = useRef(new Map());
  const scrollGateOpenRef = useRef(false);
  const didInitMountRef = useRef(false);
  const mountScrollYRef = useRef(0);
  const didAutoRevealRef = useRef(false);
  const [cols, setCols] = useState(4);
  const [revealedIndices, setRevealedIndices] = useState(() => new Set());
  const revealedIndicesRef = useRef(revealedIndices);

  useEffect(() => {
    revealedIndicesRef.current = revealedIndices;
  }, [revealedIndices]);

  // Group members into actual visual rows matching the responsive CSS container queries.
  const rows = useMemo(() => {
    const grouped = [];
    for (let i = 0; i < members.length; i += cols) {
      const items = [];
      for (let j = i; j < Math.min(i + cols, members.length); j += 1) {
        items.push({ member: members[j], memberIndex: j });
      }
      grouped.push(items);
    }
    return grouped;
  }, [members, cols]);

  const rowsRef = useRef(rows);
  useEffect(() => {
    rowsRef.current = rows;
  }, [rows]);

  const markMembersRevealed = useCallback((indices) => {
    if (!indices || indices.length === 0) return;

    setRevealedIndices((prev) => {
      let changed = false;
      for (const idx of indices) {
        if (!prev.has(idx)) {
          changed = true;
          break;
        }
      }
      if (!changed) return prev;

      const next = new Set(prev);
      for (const idx of indices) {
        next.add(idx);
      }
      return next;
    });
  }, []);

  const revealRowIndices = useCallback(
    (rowNumbers) => {
      if (!rowNumbers || rowNumbers.length === 0) return;
      const toReveal = [];
      const currentRows = rowsRef.current;

      for (const rowNum of rowNumbers) {
        const items = currentRows[rowNum];
        if (!items) continue;
        for (const item of items) {
          if (!revealedIndicesRef.current.has(item.memberIndex)) {
            toReveal.push(item.memberIndex);
          }
        }
      }

      if (toReveal.length > 0) {
        markMembersRevealed(toReveal);
      }
    },
    [markMembersRevealed],
  );

  // Sync column count with the exact `@container` width of the Team wrapper.
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const containerEl = getContainerElement(stageEl);

    function syncColumns() {
      const width = containerEl?.clientWidth || window.innerWidth;
      const nextCols = getColumnCountFromWidth(width);
      setCols((prev) => (prev === nextCols ? prev : nextCols));
      return nextCols;
    }

    if (typeof ResizeObserver === "undefined") {
      const rafId = window.requestAnimationFrame(syncColumns);
      window.addEventListener("resize", syncColumns);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", syncColumns);
      };
    }

    const resizeObserver = new ResizeObserver(() => {
      syncColumns();
    });
    resizeObserver.observe(containerEl);

    return () => resizeObserver.disconnect();
  }, [members.length]);

  // Progressive, alternating row-by-row scroll reveal.
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl || members.length === 0) return undefined;

    const containerEl = getContainerElement(stageEl);
    const effectiveCols = getColumnCountFromWidth(
      containerEl?.clientWidth || window.innerWidth,
    );

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => {
        markMembersRevealed(members.map((_, idx) => idx));
      }, 0);
      return () => window.clearTimeout(timer);
    }

    // Track scroll start once per mount so only Row 0 slides in initially when at top.
    if (!didInitMountRef.current) {
      didInitMountRef.current = true;
      mountScrollYRef.current = window.scrollY;
      const stageTop = stageEl.getBoundingClientRect().top;
      if (stageTop < -60) {
        scrollGateOpenRef.current = true;
      }
    }

    let rafOuter = 0;
    let rafInner = 0;

    // Reveal Row 0 cleanly after the initial off-left frame paints.
    if (autoRevealFirstRow && !didAutoRevealRef.current) {
      rafOuter = window.requestAnimationFrame(() => {
        rafInner = window.requestAnimationFrame(() => {
          didAutoRevealRef.current = true;
          const firstRowCount = Math.min(effectiveCols, members.length);
          const firstRowIndices = [];
          for (let i = 0; i < firstRowCount; i += 1) {
            firstRowIndices.push(i);
          }
          markMembersRevealed(firstRowIndices);

          // If the page opened already scrolled deep into the grid, reveal visible/above rows too.
          if (scrollGateOpenRef.current) {
            revealVisibleOrPassedRows();
          }
        });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!scrollGateOpenRef.current) return;

        const newlyVisibleRows = [];
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const rowNum = Number(entry.target.getAttribute("data-row"));
          if (!Number.isNaN(rowNum)) {
            newlyVisibleRows.push(rowNum);
            observer.unobserve(entry.target);
          }
        }

        if (newlyVisibleRows.length > 0) {
          revealRowIndices(newlyVisibleRows);
        }
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    function revealVisibleOrPassedRows() {
      const viewportHeight = window.innerHeight || 0;
      const enterMargin = Math.max(56, viewportHeight * 0.1);
      const docBottomReached =
        window.scrollY + viewportHeight >=
        document.documentElement.scrollHeight - 48;
      const scrolledPastStart = window.scrollY - mountScrollYRef.current > 24;
      const rowsToReveal = [];

      rowElementsRef.current.forEach((rowEl, rowNum) => {
        if (!rowEl) return;
        const rect = rowEl.getBoundingClientRect();
        const isPassedAbove = rect.bottom < 0;
        const isBottomFallback = docBottomReached && rect.top < viewportHeight;
        const isEnteringView =
          scrollGateOpenRef.current &&
          scrolledPastStart &&
          rect.top < viewportHeight - enterMargin &&
          rect.bottom > 0;

        if (isPassedAbove || isBottomFallback || isEnteringView) {
          rowsToReveal.push(rowNum);
          observer.unobserve(rowEl);
        }
      });

      if (rowsToReveal.length > 0) {
        revealRowIndices(rowsToReveal);
      }
    }

    function observeUnrevealedRows() {
      const currentRows = rowsRef.current;
      currentRows.forEach((items, rowNum) => {
        const rowEl = rowElementsRef.current.get(rowNum);
        if (!rowEl) return;
        const alreadyShown = items.some((item) =>
          revealedIndicesRef.current.has(item.memberIndex),
        );
        if (!alreadyShown) {
          observer.observe(rowEl);
        }
      });
    }

    function handleScroll() {
      if (!scrollGateOpenRef.current) {
        if (window.scrollY > mountScrollYRef.current + 8) {
          scrollGateOpenRef.current = true;
          // Re-observe unrevealed rows so rows already in view trigger right away on scroll.
          observer.disconnect();
          observeUnrevealedRows();
        } else {
          return;
        }
      }

      revealVisibleOrPassedRows();
    }

    observeUnrevealedRows();

    // If scroll gate is already open (e.g., user already scrolled or resized after scrolling), check now.
    if (scrollGateOpenRef.current) {
      revealVisibleOrPassedRows();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafOuter) window.cancelAnimationFrame(rafOuter);
      if (rafInner) window.cancelAnimationFrame(rafInner);
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [autoRevealFirstRow, cols, markMembersRevealed, members, revealRowIndices]);

  function setRowRef(rowIndex, el) {
    if (el) {
      rowElementsRef.current.set(rowIndex, el);
    } else {
      rowElementsRef.current.delete(rowIndex);
    }
  }

  return (
    <div ref={stageRef} className={styles.galleryStage}>
      <div className={styles.rowsContainer}>
        {rows.map((rowItems, rowIndex) => {
          const entersFromLeft = rowIndex % 2 === 0;
          // Once any member in this visual row has been revealed, keep the row permanently visible.
          const isRevealed = rowItems.some((item) =>
            revealedIndices.has(item.memberIndex),
          );

          return (
            <div
              key={`${keyPrefix}-row-${cols}-${rowIndex}`}
              ref={(el) => setRowRef(rowIndex, el)}
              className={styles.teamRow}
              data-row={rowIndex}
              data-reveal-dir={entersFromLeft ? "left" : "right"}
              data-revealed={isRevealed ? "true" : "false"}
            >
              <div className={styles.rowRail} aria-hidden="true" />
              <div className={styles.teamGrid}>
                {rowItems.map(({ member, memberIndex }, colIndex) => (
                  <HangingMemberCard
                    key={`${keyPrefix}-${member.name}`}
                    member={member}
                    index={memberIndex}
                    batchLabel={batchLabel}
                    onPreviewPhoto={onPreviewPhoto}
                    rowIndex={rowIndex}
                    colIndex={colIndex}
                    colsCount={cols}
                    isRevealed={isRevealed}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
