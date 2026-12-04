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
    <div className="bg-storybook-dots min-h-[calc(100vh-5rem)] py-10 px-4 sm:px-6 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-3xl bg-white rounded-[2.25rem] border-2 border-b-[8px] border-[#DDD6FE] shadow-pop-soft p-6 sm:p-10"
      >
        {/* Header with Bubu */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-8 text-center sm:text-left">
          <KikiMascot
            expression={role ? 'celebrate' : 'curious'}
            size="md"
            className="shrink-0"
          />
          <div>
            <Badge color="purple" icon={<Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />} className="mb-2">
              Tanpa Password, Langsung Masuk!
            </Badge>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#2E1065]">
              Kenalan Dulu Yuk!
            </h1>
            <p className="text-[#2E1065]/70 font-semibold mt-1">
              Tulis nama panggilanmu dan pilih peran untuk membuka ruang belajar.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Name Input */}
          <div>
            <label
              htmlFor="user-name-input"
              className="block font-display font-bold text-lg text-[#2E1065] mb-2"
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
              className="w-full px-5 py-4 rounded-2xl bg-[#FAF5FF] border-2 border-[#DDD6FE] focus:border-[#7C3AED] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C3AED]/15 font-bold text-lg text-[#2E1065] placeholder:text-[#2E1065]/35 transition-all"
            />
          </div>

          {/* Role Selection Cards */}
          <div>
            <p className="font-display font-bold text-lg text-[#2E1065] mb-3">
              2. Kamu masuk sebagai siapa?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Teacher Card */}
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setRole('teacher');
                  if (error) setError('');
                }}
                className={`relative text-left p-5 sm:p-6 rounded-3xl border-2 border-b-[6px] transition-all cursor-pointer ${
                  role === 'teacher'
                    ? 'bg-[#F3E8FF] border-[#7C3AED] ring-4 ring-[#7C3AED]/20'
                    : 'bg-white border-[#DDD6FE] hover:border-[#7C3AED]/60 hover:bg-[#FAF5FF]'
                }`}
              >
                {role === 'teacher' && (
                  <CheckCircle2 className="w-7 h-7 text-[#7C3AED] absolute top-4 right-4" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-[#7C3AED] border-b-4 border-[#5B21B6] text-white flex items-center justify-center mb-4 shadow-sm">
                  <GraduationCap className="w-9 h-9" />
                </div>
                <Badge color="purple" className="mb-1.5">
                  Classroom Mode
                </Badge>
                <h2 className="font-display font-bold text-2xl text-[#2E1065]">
                  Saya Guru
                </h2>
                <p className="text-sm font-semibold text-[#2E1065]/70 mt-1.5 leading-snug">
                  Presentasi interaktif untuk layar proyektor kelas, dilengkapi tips mengajar & panduan diskusi.
                </p>
              </motion.button>

              {/* Student Card */}
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setRole('student');
                  if (error) setError('');
                }}
                className={`relative text-left p-5 sm:p-6 rounded-3xl border-2 border-b-[6px] transition-all cursor-pointer ${
                  role === 'student'
                    ? 'bg-[#E0F2FE] border-[#0284C7] ring-4 ring-[#38BDF8]/25'
                    : 'bg-white border-[#DDD6FE] hover:border-[#38BDF8] hover:bg-[#F0F9FF]'
                }`}
              >
                {role === 'student' && (
                  <CheckCircle2 className="w-7 h-7 text-[#0284C7] absolute top-4 right-4" />
                )}
                <div className="w-16 h-16 rounded-2xl bg-[#38BDF8] border-b-4 border-[#0284C7] text-[#082F49] flex items-center justify-center mb-4 shadow-sm">
                  <UserRound className="w-9 h-9" />
                </div>
                <Badge color="cyan" className="mb-1.5">
                  Self-Learning Mode
                </Badge>
                <h2 className="font-display font-bold text-2xl text-[#2E1065]">
                  Saya Siswa
                </h2>
                <p className="text-sm font-semibold text-[#2E1065]/70 mt-1.5 leading-snug">
                  Belajar mandiri seru ditemani Bubu, lengkap dengan kuis interaktif dan lencana prestasi!
                </p>
              </motion.button>
            </div>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-[#FFE4E6] border-2 border-[#FB7185] text-[#9F1239] text-sm font-extrabold text-center">
              {error}
            </div>
          )}

          <div className="pt-1">
            <TactileButton
              type="submit"
              size="lg"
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
