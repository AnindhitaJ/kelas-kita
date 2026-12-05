import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { LessonScene } from '../../types/lesson';

export interface ChapterGroup {
  title: string;
  startIndex: number;
  endIndex: number;
  scenes: Array<{ scene: LessonScene; globalIndex: number }>;
}

/**
 * Groups lesson scenes into sequential Chapters/Acts based on `chapterTitle`.
 * Falls back cleanly to 1-chapter-per-scene segments or default acts when `chapterTitle` is omitted.
 */
export function groupScenesIntoChapters(scenes: LessonScene[]): ChapterGroup[] {
  const hasExplicitChapters = scenes.some((s) => Boolean(s.chapterTitle));

  if (!hasExplicitChapters) {
    // Graceful fallback: each scene gets its own story segment (Instagram Stories style)
    return scenes.map((scene, idx) => ({
      title: `Halaman ${idx + 1}`,
      startIndex: idx,
      endIndex: idx,
      scenes: [{ scene, globalIndex: idx }],
    }));
  }

  const groups: ChapterGroup[] = [];
  let currentTitle = scenes[0]?.chapterTitle ?? 'Babak 1: Pengantar';

  scenes.forEach((scene, idx) => {
    const title = scene.chapterTitle ?? currentTitle;
    currentTitle = title;

    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.title === title) {
      lastGroup.endIndex = idx;
      lastGroup.scenes.push({ scene, globalIndex: idx });
    } else {
      groups.push({
        title,
        startIndex: idx,
        endIndex: idx,
        scenes: [{ scene, globalIndex: idx }],
      });
    }
  });

  return groups;
}

interface SegmentedProgressBarProps {
  scenes: LessonScene[];
  currentIndex: number;
  variant?: 'classroom' | 'learning';
  onSelectScene?: (index: number) => void;
}

export const SegmentedProgressBar: React.FC<SegmentedProgressBarProps> = ({
  scenes,
  currentIndex,
  variant = 'learning',
  onSelectScene,
}) => {
  const chapters = useMemo(() => groupScenesIntoChapters(scenes), [scenes]);
  const hasExplicitChapters = useMemo(
    () => scenes.some((s) => Boolean(s.chapterTitle)),
    [scenes]
  );

  const activeChapter = chapters.find(
    (ch) => currentIndex >= ch.startIndex && currentIndex <= ch.endIndex
  );
  const indexInChapter = activeChapter ? currentIndex - activeChapter.startIndex + 1 : 1;
  const chapterLength = activeChapter ? activeChapter.scenes.length : 1;

  const progressRaw = ((currentIndex + 1) / Math.max(1, scenes.length)) * 100;
  const progressFormatted = Number.isInteger(progressRaw)
    ? `${progressRaw}%`
    : `${progressRaw.toFixed(1)}%`;

  return (
    <div className="w-full space-y-1.5">
      {/* Chapter label & progress metadata */}
      {hasExplicitChapters && activeChapter && (
        <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-extrabold">
          <span className="text-[#7C3AED] truncate">
            📖 {activeChapter.title}
            <span className="text-[#6B21A8]/65 ml-1.5">
              ({indexInChapter}/{chapterLength})
            </span>
          </span>
          {variant === 'learning' && (
            <span className="text-[#5B21B6] shrink-0 tabular-nums">
              {currentIndex + 1} / {scenes.length} Halaman · {progressFormatted}
            </span>
          )}
        </div>
      )}

      {/* Segmented Track (Instagram Stories / Duolingo Chapters style) */}
      <div className="flex items-center gap-1.5 w-full">
        {chapters.map((chapter) => {
          let fillPercent = 0;
          if (currentIndex > chapter.endIndex) {
            fillPercent = 100;
          } else if (currentIndex >= chapter.startIndex) {
            const doneInChapter = currentIndex - chapter.startIndex + 1;
            fillPercent = Math.round((doneInChapter / chapter.scenes.length) * 100);
          }

          const isCurrent =
            currentIndex >= chapter.startIndex && currentIndex <= chapter.endIndex;

          return (
            <button
              key={`${chapter.title}-${chapter.startIndex}`}
              type="button"
              disabled={!onSelectScene}
              onClick={() => onSelectScene?.(chapter.startIndex)}
              title={
                hasExplicitChapters
                  ? `${chapter.title} (${chapter.scenes.length} halaman)`
                  : `Halaman ${chapter.startIndex + 1}: ${chapter.scenes[0]?.scene.title}`
              }
              className={`relative flex-1 ${
                variant === 'classroom' ? 'h-2.5' : 'h-3'
              } rounded-full bg-[#EDE9FE] overflow-hidden border border-[#DDD6FE]/80 transition-transform ${
                onSelectScene ? 'cursor-pointer hover:scale-y-125' : 'cursor-default'
              } ${isCurrent ? 'ring-2 ring-[#7C3AED]/25' : ''}`}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#38BDF8] to-[#34D399]"
                initial={false}
                animate={{ width: `${fillPercent}%` }}
                transition={{ type: 'spring', stiffness: 240, damping: 26 }}
              />
            </button>
          );
        })}

        {!hasExplicitChapters && variant === 'learning' && (
          <span className="text-xs font-extrabold text-[#5B21B6] shrink-0 tabular-nums ml-1.5">
            {currentIndex + 1} / {scenes.length} Scene · {progressFormatted}
          </span>
        )}
      </div>
    </div>
  );
};
