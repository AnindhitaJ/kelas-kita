import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookMarked,
  Calendar,
  Clock,
  Filter,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import type { EducationLevel, GradeLevel, Semester, Subject } from '../types/lesson';
import { LESSONS, SUBJECTS } from '../data/lessons';
import { EDUCATION_LEVELS, SUBJECTS_BY_LEVEL } from '../data/curriculumMap';
import { useUser } from '../context/UserContext';
import { Badge } from '../components/ui/Badge';
import { KikiMascot } from '../components/ui/KikiMascot';
import { StoryCard } from '../components/ui/StoryCard';
import { TactileButton } from '../components/ui/TactileButton';
import { LessonIllustration } from '../components/lesson/LessonIllustration';
import type { TeacherCatalogPreset } from '../components/ui/TeacherSetupModal';
import { playPop } from '../utils/soundManager';

const LEVEL_STYLES: Record<
  EducationLevel,
  {
    tabActive: string;
    tabInactive: string;
    bannerGradient: string;
    gradeActive: string;
    subjectActive: string;
    semesterActive: string;
    badgeEmoji: string;
  }
> = {
  SD: {
    tabActive:
      'bg-[#FACC15] text-[#2E1065] border-[#CA8A04] ring-4 ring-[#38BDF8]/40 shadow-md',
    tabInactive:
      'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#FEF9C3]/60',
    bannerGradient:
      'from-[#38BDF8] via-[#0EA5E9] to-[#7C3AED] border-[#0284C7]',
    gradeActive: 'bg-[#FACC15] text-[#2E1065] border-[#CA8A04]',
    subjectActive: 'bg-[#38BDF8] text-[#082F49] border-[#0284C7]',
    semesterActive: 'bg-[#7C3AED] text-white border-[#5B21B6]',
    badgeEmoji: '🎒',
  },
  SMP: {
    tabActive:
      'bg-[#7C3AED] text-white border-[#5B21B6] ring-4 ring-[#34D399]/45 shadow-md',
    tabInactive:
      'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#F3E8FF]',
    bannerGradient:
      'from-[#7C3AED] via-[#6D28D9] to-[#10B981] border-[#5B21B6]',
    gradeActive: 'bg-[#34D399] text-[#064E3B] border-[#059669]',
    subjectActive: 'bg-[#7C3AED] text-white border-[#5B21B6]',
    semesterActive: 'bg-[#7C3AED] text-white border-[#5B21B6]',
    badgeEmoji: '🧪',
  },
  SMA: {
    tabActive:
      'bg-[#4F46E5] text-white border-[#312E81] ring-4 ring-[#FB7185]/45 shadow-md',
    tabInactive:
      'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#EEF2FF]',
    bannerGradient:
      'from-[#4F46E5] via-[#4338CA] to-[#FB7185] border-[#312E81]',
    gradeActive: 'bg-[#FB7185] text-white border-[#BE123C]',
    subjectActive: 'bg-[#4F46E5] text-white border-[#312E81]',
    semesterActive: 'bg-[#4F46E5] text-white border-[#312E81]',
    badgeEmoji: '🚀',
  },
};

export function CatalogPage() {
  const { userName, userRole, isIdentified } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const routeState = location.state as {
    teacherPreset?: TeacherCatalogPreset;
    viewAllLevels?: boolean;
  } | null;
  const teacherPreset = routeState?.teacherPreset;

  const [selectedLevel, setSelectedLevel] = useState<EducationLevel | 'Semua'>(
    routeState?.viewAllLevels ? 'Semua' : (teacherPreset?.level ?? 'SD')
  );
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'Semua'>(
    teacherPreset?.grade ?? 'Semua'
  );
  const [selectedSemester, setSelectedSemester] = useState<Semester | 'Semua'>('Semua');
  const [selectedSubject, setSelectedSubject] = useState<Subject | 'Semua'>(
    teacherPreset?.subject ?? 'Semua'
  );
  const [query, setQuery] = useState('');

  const activeLevelConfig =
    selectedLevel === 'Semua'
      ? null
      : EDUCATION_LEVELS.find((l) => l.level === selectedLevel)!;
  const availableSubjects =
    selectedLevel === 'Semua' ? SUBJECTS : SUBJECTS_BY_LEVEL[selectedLevel];
  const theme = selectedLevel === 'Semua' ? LEVEL_STYLES.SMP : LEVEL_STYLES[selectedLevel];

  const handleSelectLevel = (level: EducationLevel | 'Semua') => {
    playPop();
    setSelectedLevel(level);
    setSelectedGrade('Semua');
    setSelectedSubject('Semua');
  };

  const filteredLessons = useMemo(() => {
    return LESSONS.filter((lesson) => {
      if (selectedLevel !== 'Semua' && lesson.level !== selectedLevel) return false;
      if (selectedGrade !== 'Semua' && lesson.grade !== selectedGrade) return false;
      if (selectedSemester !== 'Semua' && lesson.semester !== selectedSemester) return false;
      if (selectedSubject !== 'Semua' && lesson.subject !== selectedSubject) return false;

      const q = query.trim().toLowerCase().replace(/^#+/, '').trim();
      if (q) {
        const match =
          lesson.title.toLowerCase().includes(q) ||
          lesson.subtitle.toLowerCase().includes(q) ||
          lesson.subject.toLowerCase().includes(q) ||
          lesson.topics.some((t) => t.toLowerCase().replace(/^#+/, '').includes(q)) ||
          lesson.tags.some((t) => t.toLowerCase().replace(/^#+/, '').includes(q));
        if (!match) return false;
      }
      return true;
    }).sort((a, b) => {
      // Full 8-scene interactive lessons appear first, then by grade & semester
      const aFull = a.isPreviewOnly ? 1 : 0;
      const bFull = b.isPreviewOnly ? 1 : 0;
      if (aFull !== bFull) return aFull - bFull;
      if (a.grade !== b.grade) return a.grade - b.grade;
      return a.semester - b.semester;
    });
  }, [selectedLevel, selectedGrade, selectedSemester, selectedSubject, query]);

  // Adaptive Bubu Greeting (Playful for SD, Smart-Casual Peer Mentor for SMP & SMA)
  const displayName = userName.trim() || (selectedLevel === 'SD' ? 'Penjelajah Cilik' : 'Sobat Belajar');
  const greetingTitle =
    userRole === 'teacher'
      ? selectedLevel === 'Semua'
        ? `Halo, ${displayName}! Semua materi SD, SMP, & SMA siap dipilih.`
        : `Halo, ${displayName}! Siap mengajar kelas ${selectedLevel} hari ini?`
      : selectedLevel === 'SD'
        ? `Yuk ${displayName}, mau belajar apa hari ini?`
        : selectedLevel === 'SMP'
          ? `Yuk ${displayName}, mau eksplorasi materi SMP apa hari ini?`
          : selectedLevel === 'SMA'
            ? `Yuk ${displayName}, mau taklukkan materi SMA apa hari ini?`
            : `Yuk ${displayName}, jelajahi semua materi belajar hari ini!`;

  const greetingSub =
    userRole === 'teacher'
      ? selectedLevel === 'Semua'
        ? 'Menampilkan seluruh katalog Kurikulum Merdeka dari Kelas 1 SD hingga Kelas 12 SMA (Semester 1 & 2).'
        : `Menampilkan silabus Kurikulum Merdeka jenjang ${selectedLevel} (${activeLevelConfig?.phasesLabel}) lengkap dengan Semester 1 & 2.`
      : selectedLevel === 'SD'
        ? 'Pilih kelas, semester, dan mata pelajaran favoritmu, lalu mainkan misinya!'
        : 'Gunakan filter Kelas, Semester, dan Mapel di bawah untuk langsung masuk ke materi interaktif atau preview silabus.';

  const resetFilters = () => {
    playPop();
    setSelectedGrade('Semua');
    setSelectedSemester('Semua');
    setSelectedSubject('Semua');
    setQuery('');
  };

  return (
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-7">
        {/* Adaptive Personal Greeting Banner */}
        <motion.section
          key={selectedLevel}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`rounded-[2rem] border-2 border-b-[6px] p-6 sm:p-8 shadow-md flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r text-white ${theme.bannerGradient}`}
        >
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <KikiMascot
              expression={selectedLevel === 'SD' ? 'happy' : 'curious'}
              size="md"
              className="shrink-0"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                {userRole === 'teacher'
                  ? `Mode Guru • Kurikulum Merdeka ${selectedLevel}`
                  : `Mode Siswa • Kurikulum Merdeka ${selectedLevel}`}
              </span>
              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight">
                {greetingTitle}
              </h1>
              <p className="text-white/90 font-semibold mt-1.5 text-sm sm:text-base">
                {greetingSub}
              </p>
            </div>
          </div>

          {!isIdentified && (
            <TactileButton
              variant="yellow"
              size="md"
              onClick={() => navigate('/identitas')}
              className="shrink-0"
            >
              Atur Nama & Peran
            </TactileButton>
          )}
        </motion.section>

        {/* Big Tactile Education Level Tabs (Semua | SD | SMP | SMA) */}
        <section aria-label="Pilih Jenjang Pendidikan">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97, y: 2 }}
              onClick={() => handleSelectLevel('Semua')}
              className={`p-3.5 sm:p-5 rounded-3xl border-2 border-b-[6px] text-center transition-all cursor-pointer touch-manipulation ${
                selectedLevel === 'Semua'
                  ? 'bg-[#34D399] text-[#064E3B] border-[#059669] ring-4 ring-[#7C3AED]/30 shadow-md'
                  : 'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#ECFDF5]'
              }`}
            >
              <div className="font-display font-bold text-lg sm:text-2xl flex items-center justify-center gap-1.5">
                <span>🌐</span>
                <span>Semua</span>
              </div>
              <p className="text-[11px] sm:text-sm font-extrabold opacity-85 mt-0.5">
                SD · SMP · SMA
              </p>
            </motion.button>

            {EDUCATION_LEVELS.map((item) => {
              const isActive = selectedLevel === item.level;
              const style = LEVEL_STYLES[item.level];
              return (
                <motion.button
                  key={item.level}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97, y: 2 }}
                  onClick={() => handleSelectLevel(item.level)}
                  className={`p-3.5 sm:p-5 rounded-3xl border-2 border-b-[6px] text-center transition-all cursor-pointer touch-manipulation ${
                    isActive ? style.tabActive : style.tabInactive
                  }`}
                >
                  <div className="font-display font-bold text-lg sm:text-2xl flex items-center justify-center gap-1.5 sm:gap-2">
                    <span>{style.badgeEmoji}</span>
                    <span>{item.label}</span>
                  </div>
                  <p className="text-[11px] sm:text-sm font-extrabold opacity-85 mt-0.5">
                    {item.rangeLabel} · {item.phasesLabel}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Multi-Level Filter Card: Grade + Semester + Subject + Search */}
        <section className="bg-white rounded-3xl border-2 border-[#EDE9FE] p-5 sm:p-6 shadow-pop-soft space-y-5">
          {/* Top Row: Title + Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-display font-bold text-lg text-[#2E1065]">
              <Filter className="w-5 h-5 text-[#7C3AED]" />
              {selectedLevel === 'Semua'
                ? 'Filter Semua Materi (Kelas 1–12)'
                : `Filter Materi ${selectedLevel} (${activeLevelConfig?.rangeLabel})`}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#6B21A8]/50 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul, bab, atau topik..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#FAF5FF] border-2 border-[#DDD6FE] focus:border-[#7C3AED] focus:bg-white focus:outline-none text-sm font-bold text-[#2E1065]"
              />
            </div>
          </div>

          {/* Grade Pill Selector (Dynamic per Level) + Semester Toggle */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B21A8]/65">
                Pilih Kelas ({selectedLevel})
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    setSelectedGrade('Semua');
                  }}
                  className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer touch-manipulation ${
                    selectedGrade === 'Semua'
                      ? theme.gradeActive
                      : 'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#FAF5FF]'
                  }`}
                >
                  Semua Kelas
                </button>
                {(activeLevelConfig?.grades ?? ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as GradeLevel[])).map((grade) => (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => {
                      playPop();
                      setSelectedGrade(grade);
                    }}
                    className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer touch-manipulation ${
                      selectedGrade === grade
                        ? theme.gradeActive
                        : 'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#FAF5FF]'
                    }`}
                  >
                    Kelas {grade}
                  </button>
                ))}
              </div>
            </div>

            {/* Semester Toggle */}
            <div className="lg:col-span-5 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B21A8]/65 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" /> Semester
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { value: 'Semua', label: 'Semua' },
                    { value: 1, label: 'Sem 1 (Ganjil)' },
                    { value: 2, label: 'Sem 2 (Genap)' },
                  ] as const
                ).map((sem) => (
                  <button
                    key={String(sem.value)}
                    type="button"
                    onClick={() => {
                      playPop();
                      setSelectedSemester(sem.value);
                    }}
                    className={`px-2.5 py-2 rounded-2xl text-xs font-extrabold border-2 border-b-4 transition-all cursor-pointer touch-manipulation ${
                      selectedSemester === sem.value
                        ? theme.semesterActive
                        : 'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#FAF5FF]'
                    }`}
                  >
                    {sem.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic Subject Pills (Horizontal scrollable on mobile) */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B21A8]/65">
              Mata Pelajaran {selectedLevel}
            </p>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              <button
                type="button"
                onClick={() => {
                  playPop();
                  setSelectedSubject('Semua');
                }}
                className={`shrink-0 px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer touch-manipulation ${
                  selectedSubject === 'Semua'
                    ? theme.subjectActive
                    : 'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#FAF5FF]'
                }`}
              >
                Semua Mapel
              </button>
              {availableSubjects.map((subj) => (
                <button
                  key={subj}
                  type="button"
                  onClick={() => {
                    playPop();
                    setSelectedSubject(subj);
                  }}
                  className={`shrink-0 px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 border-b-4 transition-all cursor-pointer touch-manipulation ${
                    selectedSubject === subj
                      ? theme.subjectActive
                      : 'bg-white text-[#2E1065]/80 border-[#DDD6FE] hover:bg-[#FAF5FF]'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Lesson Cards Grid */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="text-sm font-extrabold text-[#2E1065]/75">
              Menampilkan <span className="text-[#7C3AED]">{filteredLessons.length}</span> materi{' '}
              <strong>{selectedLevel}</strong>
              {selectedGrade !== 'Semua' ? ` · Kelas ${selectedGrade}` : ''}
              {selectedSemester !== 'Semua' ? ` · Semester ${selectedSemester}` : ''}
            </p>
            {(selectedGrade !== 'Semua' ||
              selectedSemester !== 'Semua' ||
              selectedSubject !== 'Semua' ||
              query) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#FB7185] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Filter
              </button>
            )}
          </div>

          {filteredLessons.length === 0 ? (
            <StoryCard className="p-10 text-center flex flex-col items-center gap-4">
              <KikiMascot expression="thinking" size="md" />
              <h3 className="font-display font-bold text-2xl text-[#2E1065]">
                Belum ada materi di kombinasi filter ini!
              </h3>
              <p className="text-[#2E1065]/70 font-semibold max-w-md">
                Coba pilih "Semua Semester" atau "Semua Mapel" untuk melihat seluruh silabus{' '}
                {selectedLevel} yang tersedia.
              </p>
              <TactileButton variant="primary" size="sm" onClick={resetFilters}>
                Tampilkan Semua Materi {selectedLevel}
              </TactileButton>
            </StoryCard>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLessons.map((lesson) => (
                <StoryCard
                  key={lesson.id}
                  hoverable
                  accentColor={lesson.coverTheme}
                  onClick={() => navigate(`/materi/${lesson.id}`)}
                  className="overflow-hidden flex flex-col"
                >
                  <div className="p-3 pb-0 relative">
                    <div className="rounded-2xl overflow-hidden border-2 border-[#EDE9FE]">
                      <LessonIllustration illustration={lesson.coverIllustration} />
                    </div>
                    {!lesson.isPreviewOnly ? (
                      <span className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-[#FACC15] text-[#2E1065] font-display font-bold text-[11px] border-2 border-[#CA8A04] shadow-sm">
                        ⭐ Siap Dimainkan (Interaktif Penuh)
                      </span>
                    ) : (
                      <span className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-white/95 text-[#6D28D9] font-display font-bold text-[11px] border-2 border-[#DDD6FE] shadow-sm inline-flex items-center gap-1">
                        <BookMarked className="w-3 h-3" />
                        Preview Silabus
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      <Badge color={lesson.coverTheme}>{lesson.subject}</Badge>
                      <Badge color="slate">
                        {lesson.level} Kls {lesson.grade}
                      </Badge>
                      <Badge color="purple">Sem {lesson.semester}</Badge>
                    </div>

                    <h2 className="font-display font-bold text-xl text-[#2E1065] leading-snug">
                      {lesson.title}
                    </h2>
                    <p className="text-sm font-semibold text-[#2E1065]/70 mt-1.5 flex-1">
                      {lesson.subtitle}
                    </p>

                    {/* Sub-bab Topics Chips */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {lesson.topics.slice(0, 2).map((topic) => (
                        <span
                          key={topic}
                          className="px-2.5 py-0.5 rounded-lg bg-[#FAF5FF] border border-[#EDE9FE] text-[11px] font-bold text-[#5B21B6]"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t-2 border-[#FAF5FF] flex items-center justify-between text-xs font-extrabold text-[#6B21A8]/75">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-4 h-4 text-[#7C3AED]" />
                        {lesson.estimatedMinutes} mnt · {lesson.phase}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="w-4 h-4 text-[#FB7185]" />
                        {lesson.scenes.length} Halaman
                      </span>
                    </div>
                  </div>
                </StoryCard>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
