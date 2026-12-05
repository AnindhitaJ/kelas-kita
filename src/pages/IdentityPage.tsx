import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, GraduationCap, Sparkles, UserRound } from 'lucide-react';
import type { UserRole } from '../types/user';
import { useUser } from '../context/UserContext';
import { Badge } from '../components/ui/Badge';
import { KikiMascot } from '../components/ui/KikiMascot';
import { TactileButton } from '../components/ui/TactileButton';
import {
  TeacherSetupModal,
  type TeacherCatalogPreset,
} from '../components/ui/TeacherSetupModal';

export function IdentityPage() {
  const { userName, userRole, setIdentity } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo =
    (location.state as { redirectTo?: string } | null)?.redirectTo ?? '/katalog';

  const [name, setName] = useState(userName);
  const [role, setRole] = useState<UserRole | null>(userRole);
  const [error, setError] = useState('');
  const [showTeacherSetup, setShowTeacherSetup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Yuk tulis namamu dulu supaya Bubu bisa menyapamu!');
      return;
    }
    if (!role) {
      setError('Pilih dulu ya, apakah kamu Guru atau Siswa?');
      return;
    }
    setIdentity(name.trim(), role);

    // For Teacher Mode going to catalog, open the 3-step teaching setup pop-up
    if (role === 'teacher' && redirectTo === '/katalog') {
      setShowTeacherSetup(true);
      return;
    }

    navigate(redirectTo);
  };

  const handleTeacherPresetComplete = (preset: TeacherCatalogPreset) => {
    setShowTeacherSetup(false);
    navigate('/katalog', { state: { teacherPreset: preset } });
  };

  const handleTeacherViewAll = () => {
    setShowTeacherSetup(false);
    navigate('/katalog', { state: { viewAllLevels: true } });
  };

  return (
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] py-4 px-4 sm:px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-3xl bg-white rounded-[2rem] border-2 border-b-[7px] border-[#DDD6FE] shadow-pop-soft p-5 sm:p-6"
      >
        {/* Header with Bubu */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 mb-4 text-center sm:text-left">
          <KikiMascot
            expression={role ? 'celebrate' : 'curious'}
            size="sm"
            className="shrink-0"
          />
          <div>
            <Badge color="purple" icon={<Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />} className="mb-1">
              Tanpa Password, Langsung Masuk!
            </Badge>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#2E1065] leading-tight">
              Kenalan Dulu Yuk!
            </h1>
            <p className="text-xs sm:text-sm text-[#2E1065]/70 font-semibold mt-0.5">
              Tulis nama panggilanmu dan pilih peran untuk membuka ruang belajar.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Input */}
          <div>
            <label
              htmlFor="user-name-input"
              className="block font-display font-bold text-base text-[#2E1065] mb-1.5"
            >
              1. Siapa namamu?
            </label>
            <input
              id="user-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Ibu Sari, Pak Budi, atau Dinda..."
              maxLength={40}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF5FF] border-2 border-[#DDD6FE] focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/15 font-bold text-base text-[#2E1065] placeholder:text-[#2E1065]/35 transition-all"
            />
          </div>

          {/* Role Selection Cards */}
          <div>
            <p className="font-display font-bold text-base text-[#2E1065] mb-2">
              2. Kamu masuk sebagai siapa?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Teacher Card */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setRole('teacher');
                  if (error) setError('');
                }}
                className={`relative text-left p-4 rounded-2xl border-2 border-b-[5px] transition-all cursor-pointer ${
                  role === 'teacher'
                    ? 'bg-[#F3E8FF] border-[#7C3AED] ring-4 ring-[#7C3AED]/20'
                    : 'bg-white border-[#DDD6FE] hover:border-[#7C3AED]/60 hover:bg-[#FAF5FF]'
                }`}
              >
                {role === 'teacher' && (
                  <CheckCircle2 className="w-6 h-6 text-[#7C3AED] absolute top-3.5 right-3.5" />
                )}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-xl bg-[#7C3AED] border-b-3 border-[#5B21B6] text-white flex items-center justify-center shrink-0 shadow-sm">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <Badge color="purple" className="mb-0.5">
                      Classroom Mode
                    </Badge>
                    <h2 className="font-display font-bold text-xl text-[#2E1065] leading-tight">
                      Saya Guru
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#2E1065]/70 leading-snug">
                  Presentasi interaktif untuk layar proyektor kelas, dilengkapi tips mengajar &amp; panduan diskusi.
                </p>
              </motion.button>

              {/* Student Card */}
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setRole('student');
                  if (error) setError('');
                }}
                className={`relative text-left p-4 rounded-2xl border-2 border-b-[5px] transition-all cursor-pointer ${
                  role === 'student'
                    ? 'bg-[#E0F2FE] border-[#0284C7] ring-4 ring-[#38BDF8]/25'
                    : 'bg-white border-[#DDD6FE] hover:border-[#38BDF8] hover:bg-[#F0F9FF]'
                }`}
              >
                {role === 'student' && (
                  <CheckCircle2 className="w-6 h-6 text-[#0284C7] absolute top-3.5 right-3.5" />
                )}
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-11 h-11 rounded-xl bg-[#38BDF8] border-b-3 border-[#0284C7] text-[#082F49] flex items-center justify-center shrink-0 shadow-sm">
                    <UserRound className="w-6 h-6" />
                  </div>
                  <div>
                    <Badge color="cyan" className="mb-0.5">
                      Self-Learning Mode
                    </Badge>
                    <h2 className="font-display font-bold text-xl text-[#2E1065] leading-tight">
                      Saya Siswa
                    </h2>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#2E1065]/70 leading-snug">
                  Belajar mandiri seru ditemani Bubu, lengkap dengan kuis interaktif dan lencana prestasi!
                </p>
              </motion.button>
            </div>
          </div>

          {error && (
            <div className="p-2.5 rounded-xl bg-[#FFE4E6] border-2 border-[#FB7185] text-[#9F1239] text-xs sm:text-sm font-extrabold text-center">
              {error}
            </div>
          )}

          <div>
            <TactileButton
              type="submit"
              size="md"
              variant={role === 'student' ? 'cyan' : 'primary'}
              fullWidth
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              {role === 'teacher'
                ? 'Masuk ke Ruang Mengajar'
                : role === 'student'
                  ? 'Mulai Petualangan Belajar!'
                  : 'Lanjut ke Katalog Materi'}
            </TactileButton>
          </div>
        </form>
      </motion.div>

      <TeacherSetupModal
        isOpen={showTeacherSetup}
        teacherName={name.trim() || 'Guru Hebat'}
        onComplete={handleTeacherPresetComplete}
        onViewAll={handleTeacherViewAll}
        onClose={() => setShowTeacherSetup(false)}
      />
    </div>
  );
}
