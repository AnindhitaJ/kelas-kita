import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type {
  DragDropInteraction,
  FillBlankInteraction,
  MultipleChoiceInteraction,
  SceneInteraction,
  TrueFalseInteraction,
} from '../../types/lesson';
import { TactileButton } from '../ui/TactileButton';

interface InteractiveActivityProps {
  interaction: SceneInteraction;
  onSolved?: () => void;
}

export const InteractiveActivity: React.FC<InteractiveActivityProps> = ({
  interaction,
  onSolved,
}) => {
  switch (interaction.type) {
    case 'multiple-choice':
      return <MultipleChoiceView data={interaction} onSolved={onSolved} />;
    case 'true-false':
      return <TrueFalseView data={interaction} onSolved={onSolved} />;
    case 'drag-drop':
      return <DragDropView data={interaction} onSolved={onSolved} />;
    case 'fill-blank':
      return <FillBlankView data={interaction} onSolved={onSolved} />;
  }
};

/* ---------- Multiple Choice ---------- */
const MultipleChoiceView: React.FC<{
  data: MultipleChoiceInteraction;
  onSolved?: () => void;
}> = ({ data, onSolved }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const isCorrect = selectedId === data.correctOptionId;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (id === data.correctOptionId) {
      onSolved?.();
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-base sm:text-lg font-extrabold text-[#2E1065]">{data.prompt}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {data.options.map((opt) => {
          const picked = selectedId === opt.id;
          const correctPicked = picked && isCorrect;
          const wrongPicked = picked && !isCorrect;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={[
                'flex items-center gap-3 p-4 rounded-2xl border-2 border-b-4 text-left font-bold text-base sm:text-lg transition-all cursor-pointer',
                correctPicked
                  ? 'bg-[#D1FAE5] border-[#10B981] text-[#064E3B]'
                  : wrongPicked
                    ? 'bg-[#FFE4E6] border-[#F43F5E] text-[#881337]'
                    : 'bg-white hover:bg-[#FAF5FF] border-[#DDD6FE] border-b-[#A78BFA] text-[#2E1065]',
              ].join(' ')}
            >
              {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
              <span className="flex-1">{opt.label}</span>
              {correctPicked && <CheckCircle2 className="w-6 h-6 text-[#059669] shrink-0" />}
              {wrongPicked && <XCircle className="w-6 h-6 text-[#E11D48] shrink-0" />}
            </button>
          );
        })}
      </div>

      {selectedId && (
        <FeedbackBanner
          isCorrect={isCorrect}
          message={isCorrect ? data.feedbackCorrect : data.feedbackIncorrect}
        />
      )}
    </div>
  );
};

/* ---------- True / False ---------- */
const TrueFalseView: React.FC<{
  data: TrueFalseInteraction;
  onSolved?: () => void;
}> = ({ data, onSolved }) => {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const isCorrect = answer === data.correctAnswer;

  const choose = (val: boolean) => {
    setAnswer(val);
    if (val === data.correctAnswer) {
      onSolved?.();
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-[#FAF5FF] border-2 border-[#DDD6FE] rounded-2xl p-4 sm:p-5">
        <p className="text-base sm:text-lg font-extrabold text-[#2E1065]">“{data.statement}”</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <TactileButton
          variant="mint"
          size="lg"
          fullWidth
          onClick={() => choose(true)}
          leftIcon={<CheckCircle2 className="w-5 h-5" />}
        >
          Benar
        </TactileButton>
        <TactileButton
          variant="coral"
          size="lg"
          fullWidth
          onClick={() => choose(false)}
          leftIcon={<XCircle className="w-5 h-5" />}
        >
          Salah
        </TactileButton>
      </div>
      {answer !== null && (
        <FeedbackBanner
          isCorrect={isCorrect}
          message={isCorrect ? data.feedbackCorrect : data.feedbackIncorrect}
        />
      )}
    </div>
  );
};

/* ---------- Drag & Drop (Supports Click-to-Place & Drag-and-Drop) ---------- */
const DragDropView: React.FC<{
  data: DragDropInteraction;
  onSolved?: () => void;
}> = ({ data, onSolved }) => {
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const unplacedItems = data.items.filter((item) => !placements[item.id]);
  const allPlaced = unplacedItems.length === 0;
  const allCorrect =
    allPlaced && data.items.every((item) => placements[item.id] === item.targetZoneId);

  const assignItemToZone = (itemId: string, zoneId: string) => {
    setPlacements((prev) => ({ ...prev, [itemId]: zoneId }));
    setActiveItemId(null);
    setChecked(false);
  };

  const removePlacement = (itemId: string) => {
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
    setChecked(false);
  };

  const handleCheck = () => {
    setChecked(true);
    if (allCorrect) {
      onSolved?.();
    }
  };

  const handleReset = () => {
    setPlacements({});
    setActiveItemId(null);
    setChecked(false);
  };

  return (
    <div className="space-y-4">
      <p className="text-base sm:text-lg font-extrabold text-[#2E1065]">{data.prompt}</p>

      {/* Draggable / Clickable Item Pool */}
      <div className="bg-[#FAF5FF] border-2 border-dashed border-[#C4B5FD] rounded-2xl p-3.5">
        <p className="text-xs font-bold text-[#6D28D9] mb-2">
          {unplacedItems.length > 0
            ? 'Klik item lalu klik kotak tujuan (atau seret langsung ke kotak):'
            : 'Semua planet sudah ditempatkan! Klik "Periksa Jawaban" di bawah.'}
        </p>
        <div className="flex flex-wrap gap-2.5">
          {unplacedItems.map((item) => {
            const isActive = activeItemId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', item.id);
                  setActiveItemId(item.id);
                }}
                onClick={() => setActiveItemId(isActive ? null : item.id)}
                className={[
                  'inline-flex items-center gap-2 px-4 py-2 rounded-2xl font-extrabold text-sm sm:text-base border-2 border-b-4 cursor-pointer transition-all',
                  isActive
                    ? 'bg-[#FACC15] border-[#CA8A04] text-[#2E1065] scale-105'
                    : 'bg-white border-[#DDD6FE] border-b-[#A78BFA] text-[#2E1065] hover:bg-[#F3E8FF]',
                ].join(' ')}
              >
                {item.emoji && <span>{item.emoji}</span>}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Drop Zones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {data.zones.map((zone) => {
          const zoneItems = data.items.filter((item) => placements[item.id] === zone.id);
          return (
            <div
              key={zone.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const droppedId = e.dataTransfer.getData('text/plain');
                if (droppedId) assignItemToZone(droppedId, zone.id);
              }}
              onClick={() => {
                if (activeItemId) assignItemToZone(activeItemId, zone.id);
              }}
              className={[
                'min-h-[120px] rounded-2xl border-2 p-4 transition-colors',
                activeItemId
                  ? 'bg-[#F3E8FF] border-[#7C3AED] border-dashed cursor-pointer'
                  : 'bg-white border-[#DDD6FE]',
              ].join(' ')}
            >
              <h4 className="font-display font-bold text-base text-[#7C3AED]">{zone.title}</h4>
              {zone.hint && <p className="text-xs font-semibold text-[#6B21A8]/70 mb-3">{zone.hint}</p>}
              <div className="flex flex-wrap gap-2">
                {zoneItems.map((item) => {
                  const isRight = item.targetZoneId === zone.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removePlacement(item.id);
                      }}
                      title="Klik untuk kembalikan"
                      className={[
                        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-sm border-2 cursor-pointer',
                        checked
                          ? isRight
                            ? 'bg-[#D1FAE5] border-[#10B981] text-[#064E3B]'
                            : 'bg-[#FFE4E6] border-[#F43F5E] text-[#881337]'
                          : 'bg-[#FEF9C3] border-[#FACC15] text-[#2E1065]',
                      ].join(' ')}
                    >
                      {item.emoji && <span>{item.emoji}</span>}
                      <span>{item.label}</span>
                      <span className="text-xs opacity-60">×</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <TactileButton
          variant="primary"
          size="md"
          disabled={!allPlaced}
          onClick={handleCheck}
          leftIcon={<Sparkles className="w-4 h-4" />}
        >
          Periksa Jawaban
        </TactileButton>
        {Object.keys(placements).length > 0 && (
          <TactileButton
            variant="white"
            size="md"
            onClick={handleReset}
            leftIcon={<RotateCcw className="w-4 h-4" />}
          >
            Ulangi
          </TactileButton>
        )}
      </div>

      {checked && (
        <FeedbackBanner
          isCorrect={allCorrect}
          message={allCorrect ? data.feedbackCorrect : data.feedbackIncorrect}
        />
      )}
    </div>
  );
};

/* ---------- Fill in the Blank ---------- */
const FillBlankView: React.FC<{
  data: FillBlankInteraction;
  onSolved?: () => void;
}> = ({ data, onSolved }) => {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const normalized = value.trim().toLowerCase();
  const isCorrect = data.acceptedAnswers.some((ans) => ans.toLowerCase() === normalized);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    setSubmitted(true);
    if (isCorrect) {
      onSolved?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-[#FAF5FF] border-2 border-[#DDD6FE] rounded-2xl p-4 sm:p-5 text-base sm:text-lg font-bold text-[#2E1065] leading-relaxed">
        <span>{data.sentenceBefore}</span>
        <input
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setSubmitted(false);
          }}
          placeholder={data.placeholder ?? 'Ketik jawaban...'}
          className="inline-block w-40 mx-1.5 px-3 py-1 rounded-xl bg-white border-2 border-[#7C3AED] text-[#7C3AED] font-extrabold text-center focus:outline-none focus:ring-4 focus:ring-[#FACC15]"
        />
        <span>{data.sentenceAfter}</span>
      </div>

      {data.wordBank && data.wordBank.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-[#6D28D9] mr-1">Pilihan kata:</span>
          {data.wordBank.map((word) => (
            <button
              key={word}
              type="button"
              onClick={() => {
                setValue(word);
                setSubmitted(false);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#FEF9C3] border-2 border-[#DDD6FE] font-bold text-sm text-[#2E1065] cursor-pointer transition-colors"
            >
              {word}
            </button>
          ))}
        </div>
      )}

      <TactileButton
        type="submit"
        variant="yellow"
        size="md"
        disabled={!value.trim()}
        leftIcon={<Sparkles className="w-4 h-4" />}
      >
        Cek Jawaban
      </TactileButton>

      {submitted && (
        <FeedbackBanner
          isCorrect={isCorrect}
          message={isCorrect ? data.feedbackCorrect : data.feedbackIncorrect}
        />
      )}
    </form>
  );
};

/* ---------- Shared Feedback Banner ---------- */
const FeedbackBanner: React.FC<{ isCorrect: boolean; message: string }> = ({
  isCorrect,
  message,
}) => (
  <div
    className={[
      'flex items-start gap-3 p-4 rounded-2xl border-2 font-bold text-sm sm:text-base',
      isCorrect
        ? 'bg-[#D1FAE5] border-[#34D399] text-[#065F46]'
        : 'bg-[#FFE4E6] border-[#FB7185] text-[#9F1239]',
    ].join(' ')}
  >
    {isCorrect ? (
      <CheckCircle2 className="w-6 h-6 shrink-0 text-[#059669]" />
    ) : (
      <XCircle className="w-6 h-6 shrink-0 text-[#E11D48]" />
    )}
    <p>{message}</p>
  </div>
);
