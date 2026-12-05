import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, RefreshCw, Sparkles, User } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { KikiMascot } from './KikiMascot';
import { TactileButton } from './TactileButton';

export const Navbar: React.FC = () => {
  const { userName, userRole, isIdentified } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const isLanding = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b-2 border-[#EDE9FE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-11 h-11 rounded-2xl bg-[#F3E8FF] border-2 border-[#DDD6FE] flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
            <KikiMascot expression="happy" size="sm" animate={false} className="!w-10 !h-10" />
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-xl sm:text-2xl text-[#7C3AED] block">
              Kelas Kita
            </span>
            <span className="hidden sm:block text-[11px] font-bold text-[#6B21A8]/70 tracking-wide">
              Belajar Bukan Sekadar Mendengarkan
            </span>
          </div>
        </Link>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {isIdentified ? (
            <>
              <Link
                to="/katalog"
                className={`hidden md:inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-xl border-2 font-bold text-sm transition-colors ${
                  location.pathname.startsWith('/katalog')
                    ? 'bg-[#F3E8FF] border-[#DDD6FE] text-[#7C3AED]'
                    : 'bg-transparent border-transparent text-[#2E1065]/75 hover:bg-[#FAF5FF] hover:border-[#EDE9FE]'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                Katalog Materi
              </Link>

              <div
                className={`h-11 flex items-center gap-2 px-3.5 rounded-xl border-2 ${
                  userRole === 'teacher'
                    ? 'bg-[#F3E8FF] border-[#DDD6FE] text-[#6D28D9]'
                    : 'bg-[#E0F2FE] border-[#BAE6FD] text-[#0369A1]'
                }`}
              >
                {userRole === 'teacher' ? (
                  <GraduationCap className="w-4 h-4 shrink-0" />
                ) : (
                  <User className="w-4 h-4 shrink-0" />
                )}
                <div className="flex flex-col justify-center leading-none gap-0.5">
                  <span className="font-extrabold text-xs sm:text-sm max-w-[110px] sm:max-w-[160px] truncate">
                    {userName}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                    {userRole === 'teacher' ? 'Mode Guru' : 'Mode Siswa'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/identitas')}
                title="Ganti Nama atau Peran"
                className="h-11 px-3 sm:px-3.5 rounded-xl bg-[#FAF5FF] hover:bg-[#F3E8FF] text-[#7C3AED] border-2 border-[#EDE9FE] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Ganti</span>
              </button>
            </>
          ) : (
            <TactileButton
              size="sm"
              variant="primary"
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={() => navigate('/identitas')}
            >
              {isLanding ? 'Mulai Sekarang' : 'Kenalan Dulu'}
            </TactileButton>
          )}
        </div>
      </div>
    </header>
  );
};
