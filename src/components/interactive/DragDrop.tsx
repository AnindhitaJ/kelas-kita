import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, GripHorizontal, RotateCcw } from 'lucide-react';
import type { DragDropInteraction } from '../../types/lesson';
import { TactileButton } from '../ui/TactileButton';
import { playPop } from '../../utils/soundManager';

interface DragDropProps {
  interaction: DragDropInteraction;
  isSolved: boolean;
  onAttempt: (isCorrect: boolean) => void;
}

export const DragDrop: React.FC<DragDropProps> = ({
  interaction,
  isSolved,
  onAttempt,
}) => {
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [checkedWrong, setCheckedWrong] = useState(false);

  const unplacedItems = interaction.items.filter((item) => !placements[item.id]);
  const allPlaced = unplacedItems.length === 0;

  const placeItemInZone = (itemId: string, zoneId: string) => {
    if (isSolved) return;
    playPop();
    setPlacements((prev) => ({ ...prev, [itemId]: zoneId }));
    setActiveItemId(null);
    setDraggedItemId(null);
    setCheckedWrong(false);
  };

  const removeItemFromZone = (itemId: string) => {
    if (isSolved) return;
    playPop();
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
    setCheckedWrong(false);
  };

  const handleCheck = () => {
    if (!allPlaced || isSolved) return;
    const isAllCorrect = interaction.items.every(
      (item) => placements[item.id] === item.targetZoneId
    );
    setCheckedWrong(!isAllCorrect);
    onAttempt(isAllCorrect);
  };

  const handleReset = () => {
    if (isSolved) return;
    setPlacements({});
    setActiveItemId(null);
    setCheckedWrong(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="font-display font-bold text-lg sm:text-xl text-[#2E1065]">
          {interaction.prompt}
        </p>
        <p className="text-xs sm:text-sm font-bold text-[#6D28D9]/80 mt-0.5">
          💡 Ketuk item lalu ketuk kotak kategori, atau seret langsung ke kotaknya!
        </p>
      </div>

      {/* Item Pool */}
      {!isSolved && (
        <div className="min-h-[68px] p-3.5 rounded-2xl bg-[#FAF5FF] border-2 border-[#DDD6FE] flex flex-wrap gap-2.5 items-center">
          {unplacedItems.length === 0 ? (
            <span className="text-sm font-bold text-[#7C3AED] px-2">
              ✨ Semua kartu sudah diletakkan! Sekarang klik “Cek Jawaban”.
            </span>
          ) : (
            unplacedItems.map((item) => {
              const isActive = activeItemId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  draggable
                  onDragStart={() => setDraggedItemId(item.id)}
                  onDragEnd={() => setDraggedItemId(null)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    playPop();
                    setActiveItemId((prev) => (prev === item.id ? null : item.id));
                  }}
                  className={[
                    'min-h-[48px] inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-b-4 font-extrabold text-sm sm:text-base cursor-grab active:cursor-grabbing transition-all select-none touch-manipulation',
                    isActive
                      ? 'bg-[#FACC15] border-[#CA8A04] text-[#2E1065] ring-4 ring-[#7C3AED]/25 -translate-y-0.5'
                      : 'bg-white border-[#DDD6FE] border-b-[#C4B5FD] text-[#2E1065] hover:bg-[#F3E8FF]',
                  ].join(' ')}
                >
                  <GripHorizontal className="w-4 h-4 opacity-50" />
                  <span>
                    {item.emoji ? `${item.emoji} ` : ''}
                    {item.label}
                  </span>
                </motion.button>
              );
            })
          )}
        </div>
      )}

      {/* Drop / Click Zones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {interaction.zones.map((zone) => {
          const itemsInZone = interaction.items.filter(
            (i) => placements[i.id] === zone.id
          );
          const isReadyTarget = Boolean(activeItemId || draggedItemId) && !isSolved;

          return (
            <div
              key={zone.id}
              onDragOver={(e) => {
                e.preventDefault();
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (draggedItemId) {
                  placeItemInZone(draggedItemId, zone.id);
                }
              }}
              onClick={() => {
                if (activeItemId) {
                  placeItemInZone(activeItemId, zone.id);
                }
              }}
              className={[
                'min-h-[132px] p-4 rounded-3xl border-2 border-b-[5px] transition-all touch-manipulation',
                isSolved
                  ? 'bg-[#D1FAE5] border-[#34D399] border-b-[#059669]'
                  : isReadyTarget
                    ? 'bg-[#F3E8FF] border-dashed border-[#7C3AED] border-b-[#5B21B6] cursor-pointer scale-[1.01]'
                    : 'bg-white border-dashed border-[#C4B5FD] border-b-[#A78BFA]',
              ].join(' ')}
            >
              <div className="mb-2.5">
                <p className="font-display font-bold text-base sm:text-lg text-[#2E1065]">
                  {zone.title}
                </p>
                {zone.hint && (
                  <p className="text-xs font-bold text-[#6D28D9]/75">{zone.hint}</p>
                )}
              </div>

              {itemsInZone.length === 0 ? (
                <p className="text-xs sm:text-sm font-bold text-[#7C3AED]/55 italic py-2">
                  {isReadyTarget
                    ? 'Ketuk kotak ini untuk menaruh kartu!'
                    : 'Taruh kartu yang cocok di sini...'}
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {itemsInZone.map((item) => {
                    const isItemCorrect = item.targetZoneId === zone.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isSolved}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeItemFromZone(item.id);
                        }}
                        title={isSolved ? undefined : 'Ketuk untuk mengembalikan kartu'}
                        className={[
                          'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 font-extrabold text-sm transition-colors',
                          isSolved
                            ? 'bg-[#34D399] border-[#059669] text-[#064E3B] cursor-default'
                            : checkedWrong && !isItemCorrect
                              ? 'bg-[#FFE4E6] border-[#FB7185] text-[#9F1239] cursor-pointer'
                              : 'bg-[#FAF5FF] border-[#7C3AED] text-[#2E1065] hover:bg-[#FFE4E6] cursor-pointer',
                        ].join(' ')}
                      >
                        {isSolved && <CheckCircle2 className="w-4 h-4" />}
                        <span>
                          {item.emoji ? `${item.emoji} ` : ''}
                          {item.label}
                        </span>
                        {!isSolved && <span className="text-xs opacity-60 ml-0.5">✕</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      {!isSolved && (
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <TactileButton
            variant="primary"
            size="md"
            disabled={!allPlaced}
            onClick={handleCheck}
          >
            Cek Jawaban
          </TactileButton>
          {Object.keys(placements).length > 0 && (
            <TactileButton
              variant="white"
              size="md"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={handleReset}
            >
              Ulangi
            </TactileButton>
          )}
        </div>
      )}
    </div>
  );
};
