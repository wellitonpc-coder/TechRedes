import React from 'react';
import { 
  Award, 
  Clock, 
  Users, 
  Laptop, 
  MessageCircle, 
  RefreshCw 
} from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    icon: Award,
    title: 'Certificado Reconhecido',
    description: 'Certificado válido em todo território nacional para comprovar suas habilidades.',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Clock,
    title: 'Acesso Vitalício',
    description: 'Estude no seu ritmo. Uma vez matriculado, acesso para sempre ao conteúdo.',
    color: 'from-cyan-500 to-cyan-600'
  },
  {
    icon: Laptop,
    title: 'Aulas Práticas',
    description: 'Laboratórios virtuais e exercícios práticos para fixar o conhecimento.',
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    icon: Users,
    title: 'Comunidade Ativa',
    description: 'Participe de grupos exclusivos com outros alunos e profissionais da área.',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: MessageCircle,
    title: 'Suporte Dedicado',
    description: 'Tire suas dúvidas diretamente com os instrutores e equipe de suporte.',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: RefreshCw,
    title: 'Conteúdo Atualizado',
    description: 'Material sempre atualizado com as últimas tendências do mercado.',
    color: 'from-pink-500 to-pink-600'
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Por que estudar conosco?
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Oferecemos a melhor experiência de aprendizado para você se destacar no mercado de TI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-100"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-slate-500">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}