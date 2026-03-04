import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { supabase } from "@/api/supabaseClient";
// ALTERAÇÃO 1: Importando nosso contexto de autenticação
import { useAuth } from '@/lib/AuthContext'; 
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  Clock, 
  Play, 
  CheckCircle, 
  ArrowRight,
  GraduationCap,
  Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';

const statusLabels = {
  active: 'Em andamento',
  completed: 'Concluído',
  pending_payment: 'Pagamento pendente'
};

const statusColors = {
  active: 'bg-blue-100 text-blue-700',
  completed: 'bg-emerald-100 text-emerald-700',
  pending_payment: 'bg-yellow-100 text-yellow-700'
};

export default function MyCourses() {
  // ALTERAÇÃO 2: Usando o useAuth em vez de gerenciar o usuário manualmente
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  // Proteção de rota: Se não estiver logado, manda pro login
  useEffect(() => {
    if (!isLoadingAuth && !isAuthenticated) {
      navigateToLogin();
    }
  }, [isAuthenticated, isLoadingAuth, navigateToLogin]);

  // ALTERAÇÃO 3: Buscando matrículas (Enrollments) no Supabase
  const { data: enrollments = [], isLoading: loadingEnrollments } = useQuery({
    queryKey: ['my-enrollments', user?.email],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_email', user.email);
        
      if (error) throw error;
      return data || [];
    },
    enabled: !!user?.email,
  });

  // ALTERAÇÃO 4: Buscando os cursos no Supabase
  const { data: courses = [], isLoading: loadingCourses } = useQuery({
    queryKey: ['all-courses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*');
        
      if (error) throw error;
      return data || [];
    },
    enabled: enrollments.length > 0,
  });

  const enrolledCourses = enrollments.map(enrollment => {
    const course = courses.find(c => c.id === enrollment.course_id);
    return { ...enrollment, course };
  }).filter(e => e.course);

  const filteredCourses = activeTab === 'all' 
    ? enrolledCourses 
    : enrolledCourses.filter(e => e.status === activeTab);

  const isLoading = loadingEnrollments || loadingCourses;

  // Mostra o spinner enquanto verifica o login ou carrega o usuário
  if (isLoadingAuth || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  // Pegando o nome do usuário de forma segura no Supabase
  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Aluno';

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Meus Cursos
          </h1>
          <p className="text-slate-600">
            Olá, {userName}! Continue sua jornada de aprendizado.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-5">
              <BookOpen className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">{enrolledCourses.length}</p>
              <p className="text-blue-100 text-sm">Cursos matriculados</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0">
            <CardContent className="p-5">
              <CheckCircle className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">
                {enrolledCourses.filter(e => e.status === 'completed').length}
              </p>
              <p className="text-emerald-100 text-sm">Concluídos</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white border-0">
            <CardContent className="p-5">
              <Play className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">
                {enrolledCourses.filter(e => e.status === 'active').length}
              </p>
              <p className="text-cyan-100 text-sm">Em andamento</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-5">
              <GraduationCap className="w-8 h-8 mb-2 opacity-80" />
              <p className="text-2xl font-bold">
                {enrolledCourses.filter(e => e.status === 'completed').length}
              </p>
              <p className="text-purple-100 text-sm">Certificados</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" onValueChange={setActiveTab}>
          <TabsList className="bg-white border mb-6">
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="active">Em andamento</TabsTrigger>
            <TabsTrigger value="completed">Concluídos</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab}>
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3].map(i => (
                  <div key={i} className="bg-white rounded-2xl h-72 animate-pulse" />
                ))}
              </div>
            ) : filteredCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((enrollment, index) => (
                  <motion.div
                    key={enrollment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="aspect-video relative">
                        <img
                          src={enrollment.course.image_url || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600'}
                          alt={enrollment.course.title}
                          className="w-full h-full object-cover"
                        />
                        <Badge className={`absolute top-3 left-3 ${statusColors[enrollment.status]}`}>
                          {statusLabels[enrollment.status]}
                        </Badge>
                      </div>
                      <CardContent className="p-5">
                        <h3 className="font-bold text-slate-900 text-lg mb-2 line-clamp-2">
                          {enrollment.course.title}
                        </h3>
                        
                        <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                          {enrollment.course.duration_hours && (
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {enrollment.course.duration_hours}h
                            </span>
                          )}
                          {enrollment.course.lessons_count && (
                            <span className="flex items-center gap-1">
                              <BookOpen className="w-4 h-4" />
                              {enrollment.course.lessons_count} aulas
                            </span>
                          )}
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-500">Progresso</span>
                            <span className="font-medium text-slate-700">{enrollment.progress || 0}%</span>
                          </div>
                          <Progress value={enrollment.progress || 0} className="h-2" />
                        </div>

                        <Link to={createPageUrl('CourseDetails') + `?id=${enrollment.course_id}`}>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            {enrollment.status === 'completed' ? 'Revisar Curso' : 'Continuar'}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-10 h-10 text-slate-400" />
                </div>
                <h3 className="text-xl font-semibold text-slate-700 mb-2">
                  Nenhum curso encontrado
                </h3>
                <p className="text-slate-500 mb-6">
                  Você ainda não está matriculado em nenhum curso.
                </p>
                <Link to={createPageUrl('Courses')}>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Explorar Cursos
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to={createPageUrl('CoursePlayer') + '?id=' + enrollment.course_id}></Link>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}