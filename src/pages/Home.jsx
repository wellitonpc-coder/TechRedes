import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { supabase } from "@/api/supabaseClient";
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

import HeroSection from '@/components/HeroSection';
import CourseCard from '@/components/CourseCard';
import BenefitsSection from '@/components/BenefitsSection';

export default function Home() {
  const { data: featuredCourses = [], isLoading } = useQuery({
    queryKey: ['featured-courses'],
    // ALTERAÇÃO 1: Trocando a busca de Cursos em Destaque para o Supabase
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('featured', true) // Equivalente ao { featured: true } do Base44
        .order('created_at', { ascending: false }) // Equivalente ao '-created_date'
        .limit(6); // Puxa no máximo 6 cursos
      
      if (error) throw error;
      return data || [];
    },
  });

  const { data: freeCourses = [] } = useQuery({
    queryKey: ['free-courses'],
    // ALTERAÇÃO 2: Trocando a busca de Cursos Gratuitos para o Supabase
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('price', 0) // Equivalente ao { price: 0 } do Base44
        .order('created_at', { ascending: false })
        .limit(3); // Puxa no máximo 3 cursos
        
      if (error) throw error;
      return data || [];
    },
  });

  return (
    <div>
      <HeroSection />

      {/* Featured Courses */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 text-blue-600 font-medium mb-2">
                <Sparkles className="w-5 h-5" />
                <span>Cursos em Destaque</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Comece sua jornada
              </h2>
            </div>
            <Link to={createPageUrl('Courses')}>
              <Button variant="ghost" className="text-blue-600 hover:text-blue-700 mt-4 md:mt-0">
                Ver todos os cursos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="bg-slate-100 rounded-2xl h-96 animate-pulse" />
              ))}
            </div>
          ) : featuredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500">
              Nenhum curso em destaque ainda.
            </div>
          )}
        </div>
      </section>

      {/* Free Courses */}
      {freeCourses.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 text-emerald-400 font-medium mb-2">
                  <Sparkles className="w-5 h-5" />
                  <span>100% Gratuitos</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Comece sem pagar nada
                </h2>
              </div>
              <Link to={createPageUrl('Courses') + '?filter=free'}>
                <Button variant="ghost" className="text-emerald-400 hover:text-emerald-300 mt-4 md:mt-0">
                  Ver todos gratuitos
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {freeCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <CourseCard course={course} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <BenefitsSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para começar sua carreira em TI?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Junte-se a mais de 500 alunos que já transformaram suas carreiras com nossos cursos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Courses')}>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl shadow-lg">
                Explorar Cursos
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to={createPageUrl('Courses') + '?filter=free'}>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl">
                Cursos Gratuitos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}