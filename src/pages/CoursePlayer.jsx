import React, { useState, useEffect } from 'react';
import { supabase } from "@/api/supabaseClient";
import { useAuth } from '@/lib/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft, PlayCircle, CheckCircle } from 'lucide-react';

export default function CoursePlayer() {
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('id');

  const [currentLesson, setCurrentLesson] = useState(null);

  // Proteção de rota
  useEffect(() => {
    if (!isLoadingAuth && !isAuthenticated) navigateToLogin();
  }, [isAuthenticated, isLoadingAuth, navigateToLogin]);

  // Busca o curso no banco
  const { data: course, isLoading } = useQuery({
    queryKey: ['course-player', courseId],
    queryFn: async () => {
      const { data, error } = await supabase.from('courses').select('*').eq('id', courseId).single();
      if (error) throw error;
      return data;
    },
    enabled: !!courseId,
  });

  // Define a primeira aula como ativa assim que o curso carregar
  useEffect(() => {
    if (course?.syllabus?.length > 0 && course.syllabus[0].lessons?.length > 0 && !currentLesson) {
      setCurrentLesson(course.syllabus[0].lessons[0]);
    }
  }, [course, currentLesson]);

  if (isLoadingAuth || isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-blue-600" /></div>;
  }

  if (!course) return <div className="p-10 text-center">Curso não encontrado.</div>;

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col pt-16 md:pt-20">
      
      {/* Barra superior fina */}
      <div className="bg-slate-950 border-b border-slate-800 p-4 text-white flex items-center justify-between">
        <Link to={createPageUrl('MyCourses')} className="flex items-center text-slate-400 hover:text-white transition">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Voltar para Meus Cursos
        </Link>
        <h2 className="font-semibold hidden md:block">{course.title}</h2>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row">
        
        {/* Área do Vídeo (Esquerda) */}
        <div className="flex-1 flex flex-col bg-black">
          <div className="w-full aspect-video bg-black relative">
            {currentLesson?.video_url ? (
              <iframe 
                src={currentLesson.video_url} 
                className="absolute top-0 left-0 w-full h-full"
                allowFullScreen
                title={currentLesson.title}
              ></iframe>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-500">
                Selecione uma aula para assistir
              </div>
            )}
          </div>
          <div className="p-6 md:p-10 text-white">
            <h1 className="text-2xl font-bold mb-2">{currentLesson?.title || 'Carregando aula...'}</h1>
            <p className="text-slate-400">{course.title}</p>
          </div>
        </div>

        {/* Lista de Aulas (Sidebar Direita) */}
        <div className="w-full lg:w-96 bg-slate-900 border-l border-slate-800 overflow-y-auto h-auto lg:h-[calc(100vh-80px)]">
          <div className="p-4 border-b border-slate-800">
            <h3 className="text-white font-bold text-lg">Conteúdo do Curso</h3>
          </div>
          
          <div className="p-2 space-y-4">
            {course.syllabus?.map((module, mIndex) => (
              <div key={mIndex} className="mb-4">
                <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2 px-2">
                  {module.module_title}
                </h4>
                <div className="space-y-1">
                  {module.lessons?.map((lesson, lIndex) => {
                    // Verifica se é a aula atual selecionada
                    const isActive = currentLesson?.title === lesson.title;
                    return (
                      <button
                        key={lIndex}
                        onClick={() => setCurrentLesson(lesson)}
                        className={`w-full text-left p-3 rounded-lg flex items-start gap-3 transition ${
                          isActive ? 'bg-blue-600/20 text-blue-400 border border-blue-600/30' : 'text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        {isActive ? (
                          <PlayCircle className="w-5 h-5 mt-0.5 shrink-0 text-blue-500" />
                        ) : (
                          <CheckCircle className="w-5 h-5 mt-0.5 shrink-0 text-slate-600" />
                        )}
                        <span className="text-sm">{lesson.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}