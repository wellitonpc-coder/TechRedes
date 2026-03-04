import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { supabase } from "@/api/supabaseClient";
// ALTERAÇÃO 1: Importando o nosso novo contexto de autenticação
import { useAuth } from '@/lib/AuthContext'; 
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from 'sonner';
import { 
  Star, 
  Clock, 
  Users, 
  BookOpen, 
  Award,
  Play,
  CheckCircle,
  ArrowLeft,
  Loader2,
  ShoppingCart,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const categoryLabels = {
  redes: 'Redes',
  seguranca: 'Segurança',
  cloud: 'Cloud',
  devops: 'DevOps',
  programacao: 'Programação',
  suporte: 'Suporte'
};

const levelLabels = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado'
};

export default function CourseDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get('id');
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // ALTERAÇÃO 2: Substituindo o useEffect manual pelo nosso hook useAuth
  const { user, isAuthenticated, navigateToLogin } = useAuth();
  const [isEnrolled, setIsEnrolled] = useState(false);

  // ALTERAÇÃO 3: Buscando os detalhes do curso no Supabase
  const { data: course, isLoading } = useQuery({
    queryKey: ['course', courseId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single(); // Garante que retorna apenas um objeto, não um array
      
      if (error) throw error;
      return data;
    },
    enabled: !!courseId,
  });

  // ALTERAÇÃO 4: Verificando a matrícula no Supabase
  const { data: enrollment } = useQuery({
    queryKey: ['enrollment', courseId, user?.email],
    queryFn: async () => {
      if (!user?.email) return null;
      
      const { data, error } = await supabase
        .from('enrollments')
        .select('*')
        .eq('course_id', courseId)
        .eq('user_email', user.email)
        .maybeSingle(); // Retorna o dado se achar, ou null se não existir (evita erro 406)
      
      if (error) {
        console.error("Erro ao verificar matrícula:", error);
        return null;
      }
      return data;
    },
    enabled: !!courseId && !!user?.email,
  });

  useEffect(() => {
    setIsEnrolled(!!enrollment);
  }, [enrollment]);

  // ALTERAÇÃO 5: Adaptando a função de matricular para o Supabase
  const enrollMutation = useMutation({
    mutationFn: async () => {
      if (!isAuthenticated) {
        navigateToLogin();
        throw new Error("Usuário não autenticado");
      }
      
      const isFree = Number(course.price) === 0;
      
      // Insere na tabela de matrículas
      const { error: insertError } = await supabase
        .from('enrollments')
        .insert([{
          course_id: courseId,
          user_email: user.email,
          status: 'active',
          progress: 0,
          payment_status: isFree ? 'free' : 'pending',
          payment_amount: isFree ? 0 : Number(course.price)
        }]);

      if (insertError) throw insertError;

      // Atualiza o contador de alunos no curso
      const newStudentsCount = (course.students_count || 0) + 1;
      const { error: updateError } = await supabase
        .from('courses')
        .update({ students_count: newStudentsCount })
        .eq('id', courseId);
        
      if (updateError) throw updateError;
      
      return true;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['enrollment']);
      queryClient.invalidateQueries(['course']);
      setIsEnrolled(true);
      toast.success(Number(course.price) === 0 ? 'Matrícula realizada com sucesso!' : 'Matrícula iniciada! Aguardando pagamento.');
    },
    onError: (error) => {
      if (error.message !== "Usuário não autenticado") {
        toast.error('Erro ao realizar matrícula. Tente novamente.');
      }
    }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Curso não encontrado</h1>
        <Link to={createPageUrl('Courses')}>
          <Button>Ver todos os cursos</Button>
        </Link>
      </div>
    );
  }

  const isFree = Number(course.price) === 0;
  const hasDiscount = course.original_price && Number(course.original_price) > Number(course.price);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <Link 
            to={createPageUrl('Courses')} 
            className="inline-flex items-center text-slate-300 hover:text-white mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para cursos
          </Link>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge className="bg-blue-600 hover:bg-blue-600">
                  {categoryLabels[course.category] || course.category}
                </Badge>
                <Badge variant="outline" className="border-slate-600 text-slate-300">
                  {levelLabels[course.level] || 'Iniciante'}
                </Badge>
                {isFree && (
                  <Badge className="bg-emerald-500 hover:bg-emerald-500">
                    GRATUITO
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {course.title}
              </h1>

              <p className="text-slate-300 text-lg mb-6">
                {course.short_description || course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                {course.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">{Number(course.rating).toFixed(1)}</span>
                    <span className="text-slate-400">({course.students_count || 0} alunos)</span>
                  </div>
                )}
                {course.duration_hours && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{course.duration_hours} horas</span>
                  </div>
                )}
                {course.lessons_count && (
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span>{course.lessons_count} aulas</span>
                  </div>
                )}
              </div>

              {course.instructor_name && (
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                    {course.instructor_name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{course.instructor_name}</p>
                    {course.instructor_title && (
                      <p className="text-slate-400 text-sm">{course.instructor_title}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Price Card */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="sticky top-24 overflow-hidden shadow-2xl">
                  <div className="aspect-video relative">
                    <img
                      src={course.image_url || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600'}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="mb-6">
                      {isFree ? (
                        <div className="text-3xl font-bold text-emerald-600">Gratuito</div>
                      ) : (
                        <div className="flex items-center gap-3">
                          {hasDiscount && (
                            <span className="text-slate-400 text-xl line-through">
                              R$ {Number(course.original_price)?.toFixed(2)}
                            </span>
                          )}
                          <span className="text-3xl font-bold text-slate-900">
                            R$ {Number(course.price)?.toFixed(2)}
                          </span>
                        </div>
                      )}
                      {hasDiscount && (
                        <Badge className="mt-2 bg-red-100 text-red-700 hover:bg-red-100">
                          {Math.round((1 - Number(course.price) / Number(course.original_price)) * 100)}% de desconto
                        </Badge>
                      )}
                    </div>

                    {isEnrolled ? (
                      <Link to={createPageUrl('MyCourses')}>
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700 py-6 text-lg">
                          <CheckCircle className="w-5 h-5 mr-2" />
                          Acessar Curso
                        </Button>
                      </Link>
                    ) : (
                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg"
                        onClick={() => enrollMutation.mutate()}
                        disabled={enrollMutation.isPending}
                      >
                        {enrollMutation.isPending ? (
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        ) : isFree ? (
                          <Sparkles className="w-5 h-5 mr-2" />
                        ) : (
                          <ShoppingCart className="w-5 h-5 mr-2" />
                        )}
                        {isFree ? 'Matricular Grátis' : 'Comprar Agora'}
                      </Button>
                    )}

                    <div className="mt-6 space-y-3 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-blue-500" />
                        <span>Certificado de conclusão</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <span>Acesso vitalício</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span>Suporte com o instrutor</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Description */}
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Sobre o curso</h2>
              <p className="text-slate-600 whitespace-pre-line leading-relaxed">
                {course.description}
              </p>
            </section>

            {/* Syllabus */}
            {course.syllabus && course.syllabus.length > 0 && (
              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Conteúdo do curso</h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {course.syllabus.map((module, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`module-${index}`}
                      className="bg-white rounded-xl border border-slate-200 px-4"
                    >
                      <AccordionTrigger className="hover:no-underline py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-semibold text-sm">
                            {index + 1}
                          </div>
                          <span className="font-semibold text-slate-900">
                            {module.module_title}
                          </span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-4">
                        <ul className="space-y-2 ml-11">
                          {module.lessons?.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-center gap-2 text-slate-600">
                              <Play className="w-4 h-4 text-slate-400" />
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}