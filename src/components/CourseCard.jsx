import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Clock, Users, BookOpen } from 'lucide-react';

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

export default function CourseCard({ course }) {
  const isFree = course.price === 0;
  const hasDiscount = course.original_price && course.original_price > course.price;

  return (
    <Link to={createPageUrl('CourseDetails') + `?id=${course.id}`}>
      <Card className="group h-full overflow-hidden border-0 bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className="relative aspect-video overflow-hidden">
          <img
            src={course.image_url || 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600'}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge className="bg-blue-600 hover:bg-blue-600 text-white text-xs">
              {categoryLabels[course.category] || course.category}
            </Badge>
            {isFree && (
              <Badge className="bg-emerald-500 hover:bg-emerald-500 text-white text-xs">
                GRÁTIS
              </Badge>
            )}
          </div>

          {course.rating && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span className="text-white text-xs font-medium">{course.rating.toFixed(1)}</span>
            </div>
          )}
        </div>

        <CardContent className="p-5">
          <h3 className="font-bold text-slate-900 text-lg line-clamp-2 group-hover:text-blue-600 transition-colors mb-2">
            {course.title}
          </h3>
          
          <p className="text-slate-500 text-sm line-clamp-2 mb-4">
            {course.short_description || course.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
            {course.duration_hours && (
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{course.duration_hours}h</span>
              </div>
            )}
            {course.lessons_count && (
              <div className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{course.lessons_count} aulas</span>
              </div>
            )}
            {course.students_count && (
              <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>{course.students_count.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs border-slate-200">
                {levelLabels[course.level] || 'Iniciante'}
              </Badge>
            </div>
            
            <div className="text-right">
              {isFree ? (
                <span className="text-emerald-600 font-bold text-lg">Gratuito</span>
              ) : (
                <div className="flex items-center gap-2">
                  {hasDiscount && (
                    <span className="text-slate-400 text-sm line-through">
                      R$ {course.original_price?.toFixed(2)}
                    </span>
                  )}
                  <span className="text-blue-600 font-bold text-lg">
                    R$ {course.price?.toFixed(2)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}