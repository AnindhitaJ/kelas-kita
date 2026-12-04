import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getLessonById } from '../data/lessons';
import { useUser } from '../context/UserContext';
import { ClassroomPlayer } from '../components/lesson/ClassroomPlayer';
import { StoryCard } from '../components/ui/StoryCard';
import { KikiMascot } from '../components/ui/KikiMascot';
import { TactileButton } from '../components/ui/TactileButton';

export const ClassroomPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const { userName } = useUser();
  const navigate = useNavigate();

  const lesson = lessonId ? getLessonById(lessonId) : undefined;

  if (!lesson) {
    return (
      <div className="min-h-screen bg-[#FAF5FF] bg-storybook-dots flex items-center justify-center p-6">
        <StoryCard accentColor="coral" className="p-8 max-w-md w-full text-center flex flex-col items-center gap-4">
          <KikiMascot expression="thinking" size="md" />
          <h1 className="font-display font-bold text-2xl text-[#2E1065]">
            Materi Kelas Tidak Ditemukan
          </h1>
          <p className="text-sm font-semibold text-[#2E1065]/70">
            Sepertinya materi yang ingin dipresentasikan tidak tersedia. Yuk kembali ke katalog!
          </p>
          <Link to="/katalog">
            <TactileButton variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Kembali ke Katalog
            </TactileButton>
          </Link>
        </StoryCard>
      </div>
    );
  }

  return (
    <ClassroomPlayer
      lesson={lesson}
      teacherName={userName || undefined}
      onExitToCatalog={() => navigate('/katalog')}
    />
  );
};
